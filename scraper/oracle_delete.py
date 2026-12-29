"""Delete a catalog scholar using exact Google Scholar identity, in one Oracle transaction."""
from oracle_schema import google_id

class RolledBack(ValueError):
    """An operation failed before commit and was rolled back."""

SCHOLAR_REFS = {
    ('SCHOLAR_PUBLICATIONS','SCHOLAR_ID'), ('SCHOLAR_RESEARCH_AREAS','SCHOLAR_ID'),
    ('RESEARCH_INTERESTS','SCHOLAR_ID'), ('FAVOURITE_SCHOLARS','SCHOLAR_ID'),
    ('FAVOURITE_SCHOLARS','FAVOURITE_SCHOLAR_ID'), ('FAVOURITE_PUBLICATIONS','SCHOLAR_ID'),
    ('RECOMMENDED_SCHOLARS','SCHOLAR_ID'), ('RECOMMENDED_SCHOLARS','RECOMMENDED_SCHOLAR_ID'),
    ('RECOMMENDED_PUBLICATIONS','SCHOLAR_ID'), ('RECOMMENDED_HEIS','SCHOLAR_ID'),
    ('MODEL_SUGGESTED_AREAS','SCHOLAR_ID'), ('SCHOLARS_EXT','SCHOLAR_ID'),
}
PUBLICATION_REFS = {
    ('SCHOLAR_PUBLICATIONS','PUBLICATION_ID'), ('FAVOURITE_PUBLICATIONS','PUBLICATION_ID'),
    ('RECOMMENDED_PUBLICATIONS','RECOMMENDED_PUBLICATION_ID'),
    ('PUBLICATION_DETAILS','PUBLICATION_ID'), ('PUBLICATION_YEARLY_CITATIONS','PUBLICATION_ID'),
    ('PUBLICATIONS_EXT','PUBLICATION_ID'), ('PUBLICATION_RESEARCH_AREAS','PUBLICATION_ID'),
}

def columns(cur):
    cur.execute("SELECT table_name,column_name FROM user_tab_columns")
    return set(cur.fetchall())

def check_fks(cur, target, allowed):
    cur.execute("""SELECT c.table_name, cc.column_name
      FROM user_constraints c JOIN user_cons_columns cc ON cc.constraint_name=c.constraint_name
      JOIN user_constraints p ON p.constraint_name=c.r_constraint_name AND c.r_owner=USER
      WHERE c.constraint_type='R' AND p.table_name=:target AND c.status='ENABLED'""", target=target)
    unknown=set(cur.fetchall())-allowed
    if unknown:
        raise ValueError('Deletion blocked: unreviewed database relationships: '+', '.join('.'.join(x) for x in sorted(unknown)))

def find_scholar(cur, gid, cols):
    has_gid=('SCHOLARS','GOOGLE_SCHOLAR_ID') in cols
    ext={}
    if {('SCHOLARS_EXT','SCHOLAR_ID'),('SCHOLARS_EXT','GOOGLE_SCHOLAR_ID')} <= cols:
        cur.execute("SELECT scholar_id, google_scholar_id FROM scholars_ext WHERE google_scholar_id IS NOT NULL")
        for sid, value in cur:
            ext.setdefault(sid,set()).add(str(value))
    cur.execute("SELECT scholar_id, scholar_name, scholar_profile_url, "+("google_scholar_id" if has_gid else "NULL")+", password_hash FROM scholars")
    matches=[]
    for row in cur:
        ids=ext.get(row[0],set()) | {v for v in (str(row[3]) if row[3] else None,google_id(row[2])) if v}
        if gid in ids:
            if len(ids)!=1: raise ValueError('Conflicting scholar identity in Oracle; deletion stopped.')
            matches.append(row)
    if len(matches)>1: raise ValueError('Duplicate scholar identity in Oracle; deletion stopped.')
    if not matches: return None
    if matches[0][4]: raise ValueError('This scholar is also a registered website account. Account deletion needs a separate reviewed operation.')
    return matches[0]

def connect(settings):
    import oracledb
    if not all(settings or []): raise ValueError('Oracle connection is not configured.')
    return oracledb.connect(user=settings[0],password=settings[1],dsn=settings[2])

def preview(settings,gid):
    with connect(settings) as conn, conn.cursor() as cur:
        cols=columns(cur); row=find_scholar(cur,gid,cols)
        if not row: return None
        cur.execute("SELECT COUNT(*) FROM scholar_publications WHERE scholar_id=:id",id=row[0]); linked=cur.fetchone()[0]
        cur.execute("SELECT COUNT(*) FROM scholar_publications x WHERE x.scholar_id=:id AND NOT EXISTS(SELECT 1 FROM scholar_publications y WHERE y.publication_id=x.publication_id AND y.scholar_id<>x.scholar_id)",id=row[0]); orphan=cur.fetchone()[0]
        return {'scholar_name':row[1],'linked_publications':linked,'exclusive_publications':orphan}

def delete(settings,gid,cleanup):
    """Commit Oracle then clean staging, with caller's durable retry marker."""
    with connect(settings) as conn, conn.cursor() as cur:
        committing=False
        try:
            cols=columns(cur)
            check_fks(cur,'SCHOLARS',SCHOLAR_REFS)
            check_fks(cur,'PUBLICATIONS',PUBLICATION_REFS)
            # Same core lock order as import; no concurrent authorship changes during orphan selection.
            for table in sorted(('SCHOLARS','PUBLICATIONS','SCHOLAR_RESEARCH_AREAS','SCHOLAR_PUBLICATIONS')):
                cur.execute('LOCK TABLE '+table+' IN EXCLUSIVE MODE NOWAIT')
            row=find_scholar(cur,gid,cols)
            removed=0
            if row:
                sid=row[0]
                cur.execute("SELECT DISTINCT publication_id FROM scholar_publications x WHERE scholar_id=:id AND NOT EXISTS(SELECT 1 FROM scholar_publications y WHERE y.publication_id=x.publication_id AND y.scholar_id<>x.scholar_id)",id=sid)
                exclusive=[x[0] for x in cur.fetchall()]
                for table,col in sorted(SCHOLAR_REFS & cols):
                    cur.execute(f'DELETE FROM {table} WHERE {col}=:id',id=sid)
                for pid in exclusive:
                    for table,col in sorted(PUBLICATION_REFS & cols):
                        cur.execute(f'DELETE FROM {table} WHERE {col}=:id',id=pid)
                    cur.execute('DELETE FROM publications WHERE publication_id=:id',id=pid)
                    removed+=cur.rowcount
                cur.execute('DELETE FROM scholars WHERE scholar_id=:id',id=sid)
                if cur.rowcount!=1: raise ValueError('Scholar changed during deletion.')
                # Keep derived taxonomy counts in sync without removing universities or areas.
                for col,expr in {
                    'TOTAL_SCHOLARS':'(SELECT COUNT(DISTINCT s.scholar_id) FROM scholar_research_areas s WHERE s.research_area_id=a.research_area_id)',
                    'TOTAL_PUBLICATIONS':'(SELECT COUNT(*) FROM publications p WHERE p.research_area_id=a.research_area_id)',
                    'TOTAL_HEIS':'(SELECT COUNT(DISTINCT s.hei_id) FROM scholar_research_areas l JOIN scholars s ON s.scholar_id=l.scholar_id WHERE l.research_area_id=a.research_area_id)'
                }.items():
                    if ('RESEARCH_AREAS',col) in cols: cur.execute(f'UPDATE research_areas a SET {col}={expr}')
            committing=True
            conn.commit()
        except Exception as exc:
            conn.rollback()
            if not committing:
                raise RolledBack(str(exc) if isinstance(exc,ValueError) else 'Database deletion rolled back. Check database constraints and retry.') from exc
            raise
    cleanup()
    return {'database_scholars_deleted':int(bool(row)), 'database_publications_deleted':removed}
