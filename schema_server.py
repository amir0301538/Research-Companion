"""Local-only web interface for the existing scraper. No public deployment."""
import json, threading, secrets, re, os, mimetypes
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlparse, parse_qs
from pathlib import Path
from run_scraper import execute_scraper_pipeline, HERE
from scholar_scraper.refresh_all import refresh_all
from scholar_scraper.dataset_ops import preview_deletion, delete_scholar
from scholar_scraper.output_paths import OutputPaths
ROOT = HERE / 'web'
OUT = Path(os.environ.get('RC_OUTPUT_DIR', str(HERE / 'output'))).resolve()
PORT = 8769
DB_SETTINGS = None
TOKEN = secrets.token_urlsafe(32)
lock = threading.RLock(); cancel = threading.Event()
state = {'running': False, 'status': 'Ready', 'progress_pct': 0, 'events': [], 'metrics': {}, 'operation': ''}
def profile(url):
    p = urlparse(url); q = parse_qs(p.query)
    if p.scheme != 'https' or p.netloc != 'scholar.google.com' or p.path != '/citations' or q.get('view_op') == ['view_citation'] or not re.fullmatch(r'[A-Za-z0-9_-]{1,80}', q.get('user',[''])[0]):
        raise ValueError('Enter a valid https://scholar.google.com/citations?user=... profile URL.')
    return q['user'][0]
def event(e):
    with lock:
        state['status'] = str(e.get('status', state['status']))
        if isinstance(e.get('progress_pct'), (float,int)): state['progress_pct'] = max(0,min(100,e['progress_pct']))
        for k,v in e.items():
            if isinstance(v,(str,int,float,bool)) and k not in ('status','progress_pct','message','phase'): state['metrics'][k] = v
        state['events'] = (state['events'] + [str(e.get('message') or e.get('status') or e.get('phase') or 'Working')])[-150:]
def start(data):
    op=data.get('operation'); url=data.get('url',''); fmt=data.get('format','CSV')
    if op not in ('scrape','refresh','delete','database') or fmt not in ('CSV','JSON'): raise ValueError('Invalid operation or format.')
    gid=profile(url) if op in ('scrape','delete') else None
    if op in ('refresh','delete') and data.get('confirm') is not True: raise ValueError('Confirmation required.')
    with lock:
        if state['running']: raise ValueError('An operation is already running.')
        cancel.clear(); state.update(running=True,status='Starting…',progress_pct=0,events=[],metrics={},operation=op)
    def work():
        try:
            opts=dict(headed=bool(data.get('manual')),manual=bool(data.get('manual')),persistent=True,user_data_dir=HERE/'.chrome_profile',export_format=fmt,manual_cancel_event=cancel)
            if op=='database':
                from oracle_schema import import_csv
                event(dict(status='Connecting to Oracle',message='Using verified startup connection settings.' if DB_SETTINGS else 'Using environment connection settings.')); r=import_csv(OUT,event,settings=DB_SETTINGS); event(dict(status='Database import committed',message=str(r),progress_pct=100,**r))
            elif op=='scrape':
                r=execute_scraper_pipeline(url=url,output_dir=OUT,progress_callback=event,**opts)
                event(dict(status=r.status,message=r.message,progress_pct=100 if r.exit_code==0 else state['progress_pct'],researcher_name=r.researcher_name,publications_found=r.publications_found,publications_processed=r.publications_processed))
            elif op=='refresh':
                r=refresh_all(OUT,progress_callback=event,cancel_event=cancel,**opts)
                event(dict(status=r['status'],message=json.dumps({k:v for k,v in r.items() if isinstance(v,(int,str))}),progress_pct=100 if r['status']!='CANCELLED' else state['progress_pct']))
            else:
                r=delete_scholar(OUT,gid); event(dict(status='Deletion completed',message=str(r),progress_pct=100))
        except Exception as e: event(dict(status='Failed safely',message=str(e)))
        finally:
            with lock: state['running']=False
    threading.Thread(target=work,daemon=True).start()
class Handler(BaseHTTPRequestHandler):
    def send(self, data, status=200, mime='application/json'):
        if not isinstance(data,bytes): data=json.dumps(data,default=str).encode()
        self.send_response(status); self.send_header('Content-Type',mime); self.send_header('Content-Length',str(len(data))); self.send_header('Cache-Control','no-store'); self.send_header('X-Content-Type-Options','nosniff'); self.end_headers(); self.wfile.write(data)
    def do_GET(self):
        p=urlparse(self.path).path
        if p=='/api/state':
            with lock: self.send(state)
        elif p=='/api/session': self.send({'token':TOKEN})
        elif p=='/api/exports':
            paths=OutputPaths(OUT); self.send([f'{folder}/{f.name}' for folder,d in [('csv',paths.csv_dir),('json',paths.json_dir)] for f in sorted(d.glob('*')) if f.is_file() and f.suffix in ('.csv','.json')])
        elif p.startswith('/download/'):
            rel=p.removeprefix('/download/'); f=(OUT/rel).resolve()
            if not re.fullmatch(r'(csv|json)/[\w.-]+\.(csv|json)',rel) or not f.is_relative_to(OUT) or not f.is_file(): return self.send({'error':'Not found'},404)
            data=f.read_bytes(); self.send_response(200); self.send_header('Content-Type','application/octet-stream'); self.send_header('Content-Disposition',f'attachment; filename="{f.name}"'); self.send_header('Content-Length',str(len(data))); self.end_headers(); self.wfile.write(data)
        elif p in ('/','/scraper','/style.css','/app.js','/logo.svg','/brand-logo.png'):
            f=ROOT/('index.html' if p in ('/','/scraper') else p[1:]); 
            if p=='/logo.svg':
                candidates = ([Path(os.environ['RC_LOGO_PATH'])] if os.environ.get('RC_LOGO_PATH') else []) + [ROOT / ('brand-logo' + ext) for ext in ('.png','.svg','.jpg','.jpeg','.webp')]
                f = next((c for c in candidates if c.is_file() and c.suffix.lower() in ('.png','.jpg','.jpeg','.webp','.svg')), f)
            self.send(f.read_bytes(),mime=mimetypes.guess_type(f.name)[0] or 'text/plain')
        else: self.send({'error':'Not found'},404)
    def do_POST(self):
        if self.headers.get('X-RC-Token')!=TOKEN or self.headers.get('Origin') not in (None,f'http://127.0.0.1:{PORT}',f'http://localhost:{PORT}'): return self.send({'error':'Forbidden'},403)
        try:
            size=int(self.headers.get('Content-Length','0'))
            if size>16384: raise ValueError('Request too large')
            data=json.loads(self.rfile.read(size) or b'{}')
            if self.path=='/api/start': start(data); self.send({'ok':True})
            elif self.path=='/api/cancel': cancel.set(); self.send({'ok':True})
            elif self.path=='/api/delete-preview': self.send(preview_deletion(OUT,profile(data.get('url',''))))
            else: self.send({'error':'Not found'},404)
        except Exception as e: self.send({'error':str(e)},400)
if __name__=='__main__':
    import getpass, oracledb
    user = 'RESEARCH_COMPANION'
    dsn = '127.0.0.1:1521/FREEPDB1'
    password = getpass.getpass('Oracle password: ')
    with oracledb.connect(user=user,password=password,dsn=dsn) as connection:
        with connection.cursor() as cursor:
            cursor.execute('SELECT 1 FROM dual')
            cursor.fetchone()
    DB_SETTINGS = (user,password,dsn)
    import oracle_schema
    print('Importer:', oracle_schema.__file__, flush=True)
    print('Oracle connection verified. Credentials held in memory only.',flush=True)
    print(f'Google Scholar Scraper | SCHEMA V4 8769: http://127.0.0.1:{PORT}/scraper',flush=True)
    ThreadingHTTPServer(('127.0.0.1',PORT),Handler).serve_forever()
