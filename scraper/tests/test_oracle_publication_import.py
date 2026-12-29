"""Regression tests for the Oracle importer, using a transactional SQL double.
No live Oracle credentials or production data are required.
"""
import csv
import json
import sqlite3
import sys
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from oracle_schema import TABLES, FILES, NUM, import_csv, publication_resolution

class Out:
    value = None
    def getvalue(self):
        return [self.value]

class Cursor:
    def __init__(self, db):
        self.db = db
        self.rows = []
    def var(self, _):
        return Out()
    def execute(self, sql, binds=None, **kwargs):
        binds = binds if binds is not None else kwargs
        if sql.startswith('SELECT table_name,column_name'):
            self.rows = [(t,c.upper(),'NUMBER' if c in NUM else 'VARCHAR2',None,'Y') for t,cols in TABLES.items() for c in cols]
        elif sql.startswith('LOCK TABLE'):
            self.rows = []
        elif sql.startswith('SELECT generation_type'):
            self.rows = []
        elif sql.startswith('SELECT c.constraint_name'):
            self.rows = [(binds['t']+'_PK',)]
        elif ' RETURNING ' in sql:
            sql, returning = sql.split(' RETURNING ',1)
            out=binds['new_id']
            vals={k:v for k,v in binds.items() if k!='new_id'}
            self.db.execute(sql,vals)
            out.value=self.db.execute('SELECT last_insert_rowid()').fetchone()[0]
            self.rows=[]
        else:
            self.rows=self.db.execute(sql,binds).fetchall()
    def __iter__(self): return iter(self.rows)
    def fetchall(self): return self.rows[:]
    def fetchone(self): return self.rows[0] if self.rows else None

class Connection:
    def __init__(self):
        self.db=sqlite3.connect(':memory:')
        for t,cols in TABLES.items():
            fields=[c+(' INTEGER' if c in NUM else ' TEXT') for c in cols]
            key=cols[:1] if t in list(TABLES)[:4] else cols[:2]
            self.db.execute('CREATE TABLE '+t+' ('+','.join(fields)+',PRIMARY KEY('+','.join(key)+'))')
        self.db.commit()
    def __enter__(self): return self
    def __exit__(self,*_): pass
    def cursor(self): return Cursor(self.db)
    def commit(self): self.db.commit()
    def rollback(self): self.db.rollback()

class PublicationImportTests(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory()
        self.root=Path(self.tmp.name)
        (self.root/'csv').mkdir()
        self.conn=Connection()
        self.driver=SimpleNamespace(connect=lambda **_: self.conn, DB_TYPE_NUMBER='NUMBER', IntegrityError=sqlite3.IntegrityError)
    def tearDown(self):
        self.conn.db.close()
        self.tmp.cleanup()
    def write(self,table,rows):
        rows=list(rows)
        headers=list(dict.fromkeys(k for r in rows for k in r)) or list(TABLES[table])
        with (self.root/'csv'/FILES[table]).open('w',newline='',encoding='utf-8') as f:
            writer=csv.DictWriter(f,fieldnames=headers)
            writer.writeheader()
            writer.writerows(rows)
    def fixture(self, omit=()):
        self.write('HEIS',[dict(hei_id=1,hei_name='Fixture University')])
        self.write('RESEARCH_AREAS',[])
        self.write('SCHOLARS',[dict(scholar_id=1,hei_id=1,scholar_name='Fixture Scholar',google_scholar_profile_url='https://scholar.google.com/citations?user=abcdefghijkl',total_publications=184)])
        self.write('SCHOLAR_RESEARCH_AREAS',[])
        rows=[]
        for i in range(1,185):
            if i in omit: continue
            pair=i in (7,144)
            rows.append(dict(publication_id=i,title='Same title as another distinct venue' if pair else 'Publication '+str(i),publication_year=2024,venue=('Energy Reports' if i==7 else 'University Repository') if pair else 'Journal '+str(i),citation_count=1))
        self.write('PUBLICATIONS', rows)
        self.write('SCHOLAR_PUBLICATIONS',[dict(scholar_id=1,publication_id=r['publication_id']) for r in rows])
    def run_import(self):
        with patch.dict(sys.modules, {'oracledb':self.driver}):
            return import_csv(self.root,lambda event:None,settings=('fixture','fixture','fixture'))
    def totals(self):
        return tuple(self.conn.db.execute('SELECT COUNT(*) FROM '+t).fetchone()[0] for t in ['PUBLICATIONS','SCHOLAR_PUBLICATIONS'])
    def test_fresh_184_then_repeat(self):
        # Force allocation to differ from source IDs.
        self.conn.db.execute("INSERT INTO PUBLICATIONS(publication_id,title,publication_year,venue) VALUES(10000,'Existing unrelated',2023,'Journal')")
        self.conn.commit()
        self.fixture()
        first=self.run_import()
        self.assertEqual(first['review_publications'],0)
        self.assertEqual(first['review_links'],0)
        self.assertEqual(first['inserted_distinct_venues'],2)
        self.assertEqual(self.totals(),(185,184))
        second=self.run_import()
        self.assertEqual(second['inserted'],0)
        self.assertEqual(second['review_links'],0)
        self.assertEqual(self.totals(),(185,184))
        pair=self.conn.db.execute("SELECT p.publication_id,p.venue FROM PUBLICATIONS p JOIN SCHOLAR_PUBLICATIONS s ON s.publication_id=p.publication_id WHERE p.title LIKE 'Same title%' ORDER BY p.venue").fetchall()
        self.assertEqual(len(pair),2)
        self.assertNotEqual(pair[0][0],pair[1][0])
    def test_repair_previously_skipped_182(self):
        self.fixture(omit=(7,144))
        self.run_import()
        self.assertEqual(self.totals(),(182,182))
        self.fixture()
        result=self.run_import()
        self.assertEqual(result['inserted'],4) # two publications + two links
        self.assertEqual(result['review_publications'],0)
        self.assertEqual(result['review_links'],0)
        self.assertEqual(self.totals(),(184,184))
        self.assertEqual(self.run_import()['inserted'],0)
    def test_ambiguous_data_remains_in_review(self):
        def row(pid,venue):
            return dict(publication_id=pid,title='Same',publication_year=2024,venue=venue)
        first=row(1,'Journal')
        second=row(2,'Journal')
        self.assertEqual(publication_resolution([first,second],first,{9},{},[first],[first])[0],'review')
        missing=row(2,None)
        self.assertEqual(publication_resolution([missing],first,{9},{},[first,row(3,'Another')],[first])[0],'review')
        different=row(3,'Another')
        self.assertEqual(publication_resolution([different],first,{9},{},[first],[first])[0],'review')
    def test_existing_one_of_pair(self):
        self.fixture(omit=(144,))
        self.run_import()
        self.fixture()
        result=self.run_import()
        self.assertEqual(result['inserted'],2)
        self.assertEqual(self.totals(),(184,184))
        self.assertEqual(result['review_links'],0)

if __name__=='__main__':
    unittest.main()
