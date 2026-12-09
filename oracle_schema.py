"""Import to the actual Research Companion Oracle core tables, atomically.
CSV IDs are local references, not database identities. No DDL or deletes.
"""
import csv, os, re
from decimal import Decimal
from urllib.parse import urlparse, parse_qs
from pathlib import Path

TABLES = {
 'HEIS': ('hei_id','hei_name','short_name','city'),
 'RESEARCH_AREAS': ('research_area_id','area_name'),
 'SCHOLARS': ('scholar_id','hei_id','scholar_name','email','scholar_profile_url','h_index','publication_count','citation_count'),
 'PUBLICATIONS': ('publication_id','title','publication_year','citation_count','venue'),
 'SCHOLAR_RESEARCH_AREAS': ('scholar_id','research_area_id','area_name'),
 'SCHOLAR_PUBLICATIONS': ('scholar_id','publication_id'),
}
FILES = dict(zip(TABLES, ['heis.csv','research_areas.csv','scholars.csv','publications.csv','scholar_research_areas.csv','authors_publications.csv']))
NUM = {'hei_id','research_area_id','scholar_id','publication_id','h_index','publication_count','citation_count','publication_year'}

def read(root, filename):
    p = root/'csv'/filename
    with p.open(encoding='utf-8-sig', newline='') as f:
        reader=csv.DictReader(f)
        if not reader.fieldnames: raise ValueError('Missing headers: '+filename)
        return [{k.lower(): (v.strip() or None) if v is not None else None for k,v in row.items()} for row in reader]

def number(v):
    if v is None: return None
    x=Decimal(str(v))
    if not x.is_finite() or x != x.to_integral_value() or x<0: raise ValueError('Invalid integer: '+str(v))
    return int(x)

def norm(v): return ' '.join(str(v or '').split()).casefold()

def google_id(url):
    if not url: return None
    p=urlparse(url)
    if p.hostname and (p.hostname=='scholar.google.com' or p.hostname.startswith('scholar.google.')):
        return parse_qs(p.query).get('user',[None])[0]
    return None

def identity(table,row):
    if table=='HEIS': return (norm(row.get('hei_name')),)
    if table=='RESEARCH_AREAS': return (norm(row.get('area_name')),)
    if table=='SCHOLARS': return (google_id(row.get('scholar_profile_url')),)
    if table=='PUBLICATIONS': return (norm(row.get('title')),number(row.get('publication_year')))
    return tuple(number(row.get(c)) for c in TABLES[table][:2])

def mapped(table,row,ids):
    aliases={'scholar_profile_url':'google_scholar_profile_url','publication_count':'total_publications','citation_count':'total_citations'} if table=='SCHOLARS' else {}
    result={c:row.get(aliases.get(c,c)) for c in TABLES[table]}
    for c in result:
        if c in NUM: result[c]=number(result[c])
    refs={'SCHOLARS':{'hei_id':'HEIS'},'SCHOLAR_RESEARCH_AREAS':{'scholar_id':'SCHOLARS','research_area_id':'RESEARCH_AREAS'},'SCHOLAR_PUBLICATIONS':{'scholar_id':'SCHOLARS','publication_id':'PUBLICATIONS'}}
    for c,target in refs.get(table,{}).items():
        old=result[c]
        if old is None and c=='hei_id': continue
        if old not in ids[target]: raise ValueError(f'Unresolved CSV reference: {table}.{c}={old}')
        result[c]=ids[target][old]
    if table=='SCHOLARS':
        gid=row.get('google_scholar_id'); url=result['scholar_profile_url']
        if gid and not re.fullmatch(r'[A-Za-z0-9_-]{1,100}',gid): raise ValueError('Invalid Google Scholar ID')
        if gid and url and google_id(url)!=gid: raise ValueError('Scholar URL and ID disagree')
        if gid and not url: result['scholar_profile_url']='https://scholar.google.com/citations?user='+gid
    return result

def insert_single(cur, driver, table, key, row, generated, next_id, pk_names, event):
    # The table is already locked against concurrent writers by import_csv.
    # Explicit IDs bypass stale defaults where permitted. ALWAYS identities
    # and unconditional triggers may still allocate their own IDs.
    for attempt in range(10000):
        candidate=dict(row)
        if generated: candidate.pop(key, None)
        else: candidate[key]=next_id; next_id+=1
        insert={c:v for c,v in candidate.items() if v is not None}
        binds={f'v{j}':v for j,v in enumerate(insert.values())}
        sql='INSERT INTO '+table+' ('+','.join(insert)+') VALUES ('+','.join(':'+k for k in binds)+')'
        out=cur.var(driver.DB_TYPE_NUMBER); binds['new_id']=out
        try:
            cur.execute(sql+' RETURNING '+key+' INTO :new_id',binds)
        except driver.IntegrityError as exc:
            err=exc.args[0]
            # Retry only the verified single-column primary key, never another unique constraint.
            if getattr(err,'code',None)!=1 or not any(re.search(r'\.'+re.escape(n)+r'\)',str(err),re.I) for n in pk_names):
                raise
            if attempt==0 or (attempt+1)%250==0:
                event({'message':f'{table}: existing primary key collision; trying next ID (attempt {attempt+1}).'})
            continue
        actual=number(out.getvalue()[0])
        if actual is None: raise ValueError('Oracle did not return generated ID for '+table)
        row[key]=actual
        return actual,max(next_id,actual+1)
    raise ValueError(table+': ID generator still collides after 10000 attempts; transaction rolled back. DBA sequence review required.')

def import_csv(root,event,settings=None):
    event({"message":"SCHEMA V4 ACTIVE: primary-key collision protection and database ID remapping."})
    import oracledb
    settings=settings or [os.environ.get(k) for k in ('RC_DB_USER','RC_DB_PASSWORD','RC_DB_DSN')]
    if not all(settings): raise ValueError('Oracle connection not configured.')
    root=Path(root).resolve(); data={t:read(root,f) for t,f in FILES.items()}
    if not data['SCHOLARS']: raise ValueError('No scholar records to import.')
    counts={'inserted':0,'updated':0,'skipped':0}; ids={t:{} for t in TABLES}
    area_names={}
    with oracledb.connect(user=settings[0],password=settings[1],dsn=settings[2]) as conn:
        cur=conn.cursor()
        try:
            cur.execute('SELECT table_name,column_name,data_type,data_default,nullable FROM user_tab_columns'); meta={}
            for t,c,typ,default,nullable in cur: meta.setdefault(t,{})[c.lower()]=(typ,default,nullable)
            for t,cols in TABLES.items():
                if not set(cols)<=meta.get(t,{}).keys(): raise ValueError('Actual Oracle schema changed: '+t)
            for t in sorted(TABLES): cur.execute('LOCK TABLE '+t+' IN SHARE ROW EXCLUSIVE MODE NOWAIT')
            for i,(t,cols) in enumerate(TABLES.items()):
                single=i<4; key=cols[0]; keys=(key,) if single else cols[:2]
                cur.execute('SELECT '+','.join(cols)+' FROM '+t)
                existing=[dict(zip(cols,r)) for r in cur.fetchall()]; index={}
                for row in existing:
                    ident=identity(t,row); index.setdefault(ident,[]).append(row)
                next_id=max((number(r[key]) for r in existing),default=0)+1 if single else None
                generated=False; pk_names=[]
                if single:
                    cur.execute('SELECT generation_type FROM user_tab_identity_cols WHERE table_name=:t AND column_name=:c',t=t,c=key.upper())
                    identity_row=cur.fetchone()
                    generated=bool(identity_row and identity_row[0]=='ALWAYS')
                    cur.execute("SELECT c.constraint_name FROM user_constraints c JOIN user_cons_columns cc ON c.constraint_name=cc.constraint_name AND c.table_name=cc.table_name WHERE c.table_name=:t AND c.constraint_type='P' GROUP BY c.constraint_name HAVING COUNT(*)=1 AND MAX(cc.column_name)=:k",t=t,k=key.upper())
                    pk_names=[r[0] for r in cur.fetchall()]
                    if not pk_names: raise ValueError('Expected single-column primary key not found: '+t)
                for src in data[t]:
                    row=mapped(t,src,ids); local=row[key] if single else None
                    ident=identity(t,row)
                    if not ident[0] or (single and local is None): raise ValueError('Missing identity in '+t)
                    if single and local in ids[t]: raise ValueError('Duplicate CSV ID in '+t)
                    matches=index.get(ident,[])
                    if len(matches)>1: raise ValueError('Ambiguous existing identity in '+t+': '+str(ident))
                    if t=='SCHOLARS' and not matches:
                        # Never silently merge scholars by name, or create a duplicate when an older record lacks a profile URL.
                        suspects=[r for r in existing if norm(r['scholar_name'])==norm(row['scholar_name']) and not google_id(r['scholar_profile_url'])]
                        if suspects: raise ValueError('Existing scholar with same name but missing Google Scholar ID; verify profile URL first: '+row['scholar_name'])
                    if t=='SCHOLAR_RESEARCH_AREAS': row['area_name']=area_names[row['research_area_id']]
                    if matches:
                        old=matches[0]; actual=old[key]
                        # Preserve existing non-empty descriptive data, update current counts when provided.
                        metrics={'h_index','publication_count','citation_count'}
                        updates={c:row[c] for c in cols if c not in keys and row[c] is not None and (old[c] is None or c in metrics) and row[c]!=old[c]}
                        if updates:
                            binds={f'v{j}':v for j,v in enumerate(updates.values())}; binds.update({f'k{j}':old[c] for j,c in enumerate(keys)})
                            cur.execute('UPDATE '+t+' SET '+','.join(f'{c}=:v{j}' for j,c in enumerate(updates))+' WHERE '+' AND '.join(f'{c}=:k{j}' for j,c in enumerate(keys)),binds)
                            old.update(updates); counts['updated']+=1
                        else: counts['skipped']+=1
                    else:
                        if single:
                            actual,next_id=insert_single(cur,oracledb,t,key,row,generated,next_id,pk_names,event)
                        else:
                            insert={c:v for c,v in row.items() if v is not None}
                            binds={f'v{j}':v for j,v in enumerate(insert.values())}
                            sql='INSERT INTO '+t+' ('+','.join(insert)+') VALUES ('+','.join(':'+k for k in binds)+')'
                            cur.execute(sql,binds); actual=row[key]
                        index.setdefault(ident,[]).append(row); existing.append(row); counts['inserted']+=1
                    if single: ids[t][local]=number(actual)
                    if t=='RESEARCH_AREAS': area_names[number(actual)]=(matches[0] if matches else row)['area_name']
                event({'status':'Importing '+t,'message':f'{t}: {len(data[t])} rows checked (not committed yet)','progress_pct':int(90*(i+1)/len(TABLES))})
            conn.commit()
            event({'message':'Core tables committed. Extra CSV fields, images and supplementary citation/detail files remain in local exports; analytics and EXT tables not changed.'})
            return counts
        except Exception:
            conn.rollback(); raise
