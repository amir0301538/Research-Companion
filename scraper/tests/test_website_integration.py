import os, sys, subprocess, tempfile, unittest, json, urllib.request, urllib.error, sqlite3, hashlib
from pathlib import Path
from unittest.mock import patch
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
import oracle_delete

class WorkerPermissions(unittest.TestCase):
    def test_private_worker_and_admin_only_actions(self):
        with tempfile.TemporaryDirectory() as out:
            root=Path(out)/'admin_output'
            env={**os.environ,'RC_OUTPUT_DIR':str(root),'RC_SCRAPER_INTERNAL_SECRET':'test-secret-'+'x'*40,'RC_SCRAPER_WRITES':'false'}
            proc=subprocess.Popen([sys.executable,'-u',str(Path(__file__).resolve().parents[1]/'schema_server.py')],env=env,stdin=subprocess.PIPE,stdout=subprocess.PIPE,stderr=subprocess.PIPE,text=True)
            try:
                line=proc.stdout.readline().strip()
                self.assertTrue(line.startswith('RC_SCRAPER_PORT:'),line)
                base='http://127.0.0.1:'+line.split(':')[1]
                def call(path,role=None,data=None,owner="scholar:1"):
                    headers={'Content-Type':'application/json'}
                    if role: headers.update({'X-RC-Internal':env['RC_SCRAPER_INTERNAL_SECRET'],'X-RC-Principal':owner,'X-RC-Role':role})
                    req=urllib.request.Request(base+path,headers=headers,data=json.dumps(data).encode() if data is not None else None)
                    try:
                        with urllib.request.urlopen(req,timeout=5) as res: return res.status,json.load(res)
                    except urllib.error.HTTPError as e: return e.code,json.load(e)
                self.assertEqual(call('/state')[0],403)
                self.assertEqual(call('/state','USER')[0],200)
                self.assertEqual(call('/exports','USER')[1],[])
                admin_json=root/'json'
                user_json=root.parent/(root.name+'_user_exports')/hashlib.sha256(b'scholar:1').hexdigest()/'json'
                admin_json.mkdir(parents=True); user_json.mkdir(parents=True)
                (admin_json/'admin.json').write_text('{"scope":"admin"}')
                (user_json/'user.json').write_text('{"scope":"user"}')
                self.assertEqual(call('/exports','USER')[1],['json/user.json'])
                self.assertEqual(call('/exports','ADMIN')[1],['json/admin.json'])
                self.assertEqual(call('/exports','USER',owner='scholar:2')[1],[])
                self.assertEqual(call('/download/json/admin.json','USER')[0],404)
                self.assertEqual(call('/download/json/user.json','ADMIN')[0],404)
                self.assertEqual(call('/download/json/user.json','USER',owner='scholar:2')[0],404)
                self.assertEqual(call('/download/json/user.json','USER')[1],{'scope':'user'})
                for op in ('database','delete','refresh'):
                    self.assertEqual(call('/start','USER',dict(operation=op,confirm=True,url='',format='CSV'))[0],403)
                self.assertEqual(call('/delete-preview','USER',{'url':''})[0],403)
                self.assertEqual(call('/start','ADMIN',dict(operation='database',confirm=True,url='',format='CSV'))[0],400)
                self.assertEqual(call('/start','USER',dict(operation='scrape',url='https://example.org',format='CSV'))[0],400)
            finally:
                proc.stdin.close();proc.wait(timeout=10);proc.stdout.close();proc.stderr.close()

class Cursor:
    def __init__(self,db):self.db=db;self.rows=None;self.rowcount=0
    def __enter__(self):return self
    def __exit__(self,*args):pass
    def execute(self,sql,**binds):
        if 'user_tab_columns' in sql:
            self.rows=[(t.upper(),r[1].upper()) for (t,) in self.db.execute("SELECT name FROM sqlite_master WHERE type='table'") for r in self.db.execute('PRAGMA table_info('+t+')')]
        elif 'user_constraints' in sql:self.rows=[]
        elif sql.startswith('LOCK TABLE'):self.rows=[]
        else:
            c=self.db.execute(sql,binds);self.rows=c.fetchall();self.rowcount=c.rowcount
        return self
    def __iter__(self):return iter(self.rows)
    def fetchall(self):return self.rows
    def fetchone(self):return self.rows[0]

class Connection:
    def __init__(self,db):self.db=db
    def __enter__(self):return self
    def __exit__(self,*args):pass
    def cursor(self):return Cursor(self.db)
    def commit(self):self.db.commit()
    def rollback(self):self.db.rollback()

class DeleteSemantics(unittest.TestCase):
    def test_preserve_shared_and_unrelated_publications(self):
        db=sqlite3.connect(':memory:')
        db.executescript("""
        CREATE TABLE scholars(scholar_id INTEGER PRIMARY KEY, scholar_name TEXT, scholar_profile_url TEXT, password_hash TEXT);
        CREATE TABLE publications(publication_id INTEGER PRIMARY KEY);
        CREATE TABLE scholar_publications(scholar_id INTEGER, publication_id INTEGER);
        CREATE TABLE scholar_research_areas(scholar_id INTEGER, research_area_id INTEGER);
        CREATE TABLE favourite_scholars(scholar_id INTEGER, favourite_scholar_id INTEGER);
        CREATE TABLE favourite_publications(scholar_id INTEGER, publication_id INTEGER);
        INSERT INTO scholars VALUES(1,'Selected','https://scholar.google.com/citations?user=abcdefghijkl',NULL),(2,'Other','https://scholar.google.com/citations?user=mnopqrstuvwx',NULL);
        INSERT INTO publications VALUES(10),(11),(12);
        INSERT INTO scholar_publications VALUES(1,10),(1,11),(2,11),(2,12);
        INSERT INTO scholar_research_areas VALUES(1,90),(2,90);
        INSERT INTO favourite_scholars VALUES(2,1);
        INSERT INTO favourite_publications VALUES(2,10),(2,11);
        """)
        clean=[]
        with patch.object(oracle_delete,'connect',return_value=Connection(db)):
            result=oracle_delete.delete(('x','x','x'),'abcdefghijkl',lambda:clean.append(True))
        self.assertEqual(result['database_scholars_deleted'],1)
        self.assertEqual(result['database_publications_deleted'],1)
        self.assertEqual(db.execute("SELECT publication_id FROM publications ORDER BY publication_id").fetchall(),[(11,),(12,)])
        self.assertEqual(db.execute("SELECT scholar_id,publication_id FROM scholar_publications ORDER BY publication_id").fetchall(),[(2,11),(2,12)])
        self.assertEqual(db.execute("SELECT * FROM favourite_scholars").fetchall(),[])
        self.assertEqual(db.execute("SELECT * FROM favourite_publications").fetchall(),[(2,11)])
        self.assertEqual(clean,[True])
        # Do not equate scholar catalogue delete with removal of a registered login.
        db.execute("UPDATE scholars SET password_hash='existing_hash' WHERE scholar_id=2")
        with patch.object(oracle_delete,'connect',return_value=Connection(db)):
            with self.assertRaisesRegex(ValueError,'registered website account'):oracle_delete.preview(('x','x','x'),'mnopqrstuvwx')
        db.close()
if __name__=='__main__':unittest.main()
