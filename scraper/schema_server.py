"""Private worker. Started automatically by the Research Companion API gateway."""
import json, threading, secrets, re, os, sys, hmac, hashlib
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlparse, parse_qs
from pathlib import Path
HERE=Path(__file__).resolve().parent
OUT=Path(os.environ.get('RC_OUTPUT_DIR',str(HERE/'output'))).resolve()
os.environ['RC_OUTPUT_DIR']=str(OUT)
SECRET=os.environ.get('RC_SCRAPER_INTERNAL_SECRET','')
SETTINGS=tuple(os.environ.get(k) for k in ('RC_DB_USER','RC_DB_PASSWORD','RC_DB_DSN'))
WRITES=os.environ.get('RC_SCRAPER_WRITES')=='true'
lock=threading.RLock(); cancel=threading.Event()
state={'running':False,'status':'Ready','progress_pct':0,'events':[],'metrics':{},'operation':'','owner':''}
pending=OUT/'system'/'pending-website-deletion.json'

def export_root(owner, admin):
    # Only admin staging at OUT/csv is read by the Oracle import and target catalog.
    # Hash authenticated account IDs to avoid path traversal and cross-account access.
    if admin:
        return OUT
    return OUT.parent/(OUT.name+'_user_exports')/hashlib.sha256(owner.encode('utf-8')).hexdigest()


def profile(url):
    p=urlparse(url); q=parse_qs(p.query)
    if p.scheme!='https' or p.netloc!='scholar.google.com' or p.path!='/citations' or q.get('view_op')==['view_citation'] or len(q.get('user',[]))!=1 or not re.fullmatch(r'[A-Za-z0-9_-]{12}',q['user'][0]):
        raise ValueError('Enter a valid Google Scholar profile URL.')
    return q['user'][0]

def event(e):
    with lock:
        state['status']=str(e.get('status',state['status']))
        if isinstance(e.get('progress_pct'),(float,int)): state['progress_pct']=max(0,min(100,e['progress_pct']))
        for k,v in e.items():
            if isinstance(v,(str,int,float,bool)) and k not in ('status','progress_pct','message','phase'): state['metrics'][k]=v
        state['events']=(state['events']+[str(e.get('message') or e.get('status') or e.get('phase') or 'Working')])[-150:]

def local_preview(gid):
    from scholar_scraper.dataset_ops import preview_deletion
    return preview_deletion(OUT,gid)

def deletion_preview(gid):
    from oracle_delete import preview
    local=local_preview(gid); db=preview(SETTINGS,gid)
    if not local and not db and not (pending.exists() and pending.read_text()==gid): raise ValueError('Scholar not found in staging or Oracle.')
    return {'scholar_name':(db or {}).get('scholar_name') or (local or {}).get('scholar',{}).get('scholar_name') or 'Pending deletion',
            'staged_publications':(local or {}).get('linked_publications',0), 'database_publications':(db or {}).get('linked_publications',0),
            'exclusive_publications':(db or {}).get('exclusive_publications',0)}

def start(data,owner,admin):
    op=data.get('operation'); fmt=data.get('format','CSV'); url=data.get('url','')
    if op not in ('scrape','refresh','delete','database') or fmt not in ('CSV','JSON'): raise ValueError('Invalid operation or format.')
    if op!='scrape' and not admin: raise PermissionError()
    if op in ('database','delete') and not WRITES: raise ValueError('Oracle writes disabled. Enable ORACLE_WRITES_ENABLED in the backend configuration.')
    if op in ('refresh','delete','database') and data.get('confirm') is not True: raise ValueError('Confirmation required.')
    gid=profile(url) if op in ('scrape','delete') else None
    with lock:
        if state['running']: raise ValueError('Another operation is already running.')
        if admin and pending.exists() and (op!='delete' or pending.read_text()!=gid): raise ValueError('A deletion needs cleanup. Ask an admin to retry deletion of the same scholar.')
        cancel.clear(); state.update(running=True,status='Starting…',progress_pct=0,events=[],metrics={},operation=op,owner=owner)
    def work():
        try:
            # Manual verification uses the backend machine's browser, not another user's browser.
            manual=admin and data.get('manual') is True
            opts=dict(headed=manual,manual=manual,persistent=True,user_data_dir=(HERE/'.chrome_profile') if admin else (export_root(owner,False)/'.chrome_profile'),export_format=fmt,manual_cancel_event=cancel)
            if op=='database':
                from oracle_schema import import_csv
                from scholar_scraper.dataset_ops import dataset_lock
                event(dict(status='Connecting to Oracle'))
                with dataset_lock(OUT): r=import_csv(OUT,event,settings=SETTINGS)
                event(dict(status='Committed with review items' if r.get('review_publications') or r.get('review_links') else 'Database import committed',message='Oracle import committed; inspect the activity log for review items.',progress_pct=100,**r))
            elif op=='scrape':
                from run_scraper import execute_scraper_pipeline
                r=execute_scraper_pipeline(url=url,output_dir=export_root(owner,admin),
                                           restrict_universities=admin,progress_callback=event,**opts)
                event(dict(status=r.status,message=r.message,progress_pct=100 if r.exit_code==0 else state['progress_pct'],researcher_name=r.researcher_name,publications_found=r.publications_found,publications_processed=r.publications_processed))
            elif op=='refresh':
                from scholar_scraper.refresh_all import refresh_all
                r=refresh_all(OUT,progress_callback=event,cancel_event=cancel,**opts)
                event(dict(status=r['status'],message='Refresh finished.',progress_pct=100 if r['status']!='CANCELLED' else state['progress_pct']))
            else:
                from oracle_delete import delete, RolledBack
                from scholar_scraper.dataset_ops import delete_scholar
                deletion_preview(gid)
                pending.parent.mkdir(parents=True,exist_ok=True)
                tmp=pending.with_suffix('.tmp'); tmp.write_text(gid); os.replace(tmp,pending)
                def cleanup():
                    if local_preview(gid): delete_scholar(OUT,gid)
                    pending.unlink(missing_ok=True)
                try:
                    r=delete(SETTINGS,gid,cleanup)
                except RolledBack:
                    pending.unlink(missing_ok=True)
                    raise
                event(dict(status='Deletion completed',message='Selected scholar removed from Oracle and active staging. Shared publications preserved.',progress_pct=100,**r))
        except Exception as e:
            # No database connection details or tracebacks cross the HTTP boundary.
            if isinstance(e,ValueError): msg=str(e)
            elif isinstance(e,ModuleNotFoundError): msg='Scraper dependency missing. Install scraper/requirements.txt.'
            else: msg='Operation failed. Check backend connection, dependencies and database constraints.'
            if op=='delete' and pending.exists(): msg+=' Retry deletion of the same profile to finish cleanup; importing is blocked until then.'
            event(dict(status='Failed safely',message=msg))
        finally:
            with lock: state['running']=False
    threading.Thread(target=work,daemon=True).start()

class Handler(BaseHTTPRequestHandler):
    def log_message(self,*args): pass
    def send(self,data,status=200,mime='application/json'):
        if not isinstance(data,bytes): data=json.dumps(data,default=str).encode()
        self.send_response(status); self.send_header('Content-Type',mime); self.send_header('Content-Length',str(len(data))); self.send_header('Cache-Control','no-store'); self.end_headers(); self.wfile.write(data)
    def identity(self):
        if not SECRET or not hmac.compare_digest(self.headers.get('X-RC-Internal',''),SECRET): raise PermissionError()
        owner=self.headers.get('X-RC-Principal','')
        if not owner: raise PermissionError()
        return owner,self.headers.get('X-RC-Role')=='ADMIN'
    def do_GET(self):
        try:
            owner,admin=self.identity(); p=urlparse(self.path).path
            if p=='/state':
                with lock:
                    owned=admin or state['owner']==owner or not state['owner']
                    result={k:v for k,v in state.items() if k!='owner'} if owned else {'running':state['running'],'status':'Another operation is running' if state['running'] else 'Ready','progress_pct':0,'events':[],'metrics':{},'operation':''}
                    result['can_cancel']=owned and state['running'] and state['operation'] in ('scrape','refresh')
                    result['writes_enabled']=WRITES
                    self.send(result)
            elif p=='/exports':
                root=export_root(owner,admin)
                self.send([f'{folder}/{f.name}' for folder in ('csv','json') for f in sorted((root/folder).glob('*')) if f.is_file() and f.suffix in ('.csv','.json')])
            elif p.startswith('/download/'):
                root=export_root(owner,admin).resolve()
                rel=p.removeprefix('/download/'); f=(root/rel).resolve()
                if not re.fullmatch(r'(csv|json)/[\w.-]+\.(csv|json)',rel) or not f.is_relative_to(root) or not f.is_file(): return self.send({'error':'Not found'},404)
                if f.stat().st_size>50*1024*1024: return self.send({'error':'Export exceeds download limit.'},413)
                self.send(f.read_bytes(),mime='application/octet-stream')
            else: self.send({'error':'Not found'},404)
        except PermissionError: self.send({'error':'Forbidden'},403)
        except Exception: self.send({'error':'Scraper service unavailable.'},503)
    def do_POST(self):
        try:
            owner,admin=self.identity()
            size=int(self.headers.get('Content-Length','0'))
            if not 0<=size<=16384: raise ValueError('Invalid request size.')
            data=json.loads(self.rfile.read(size) or b'{}')
            if not isinstance(data,dict): raise ValueError('Invalid request.')
            if self.path=='/start': start(data,owner,admin); self.send({'ok':True})
            elif self.path=='/cancel':
                with lock:
                    if not (admin or state['owner']==owner): raise PermissionError()
                    if state['operation'] not in ('scrape','refresh') or not state['running']: raise ValueError('No cancellable job.')
                    cancel.set()
                self.send({'ok':True})
            elif self.path=='/delete-preview':
                if not admin: raise PermissionError()
                if not WRITES: raise ValueError('Oracle writes disabled.')
                with lock:
                    if state['running']: raise ValueError('Another operation is running.')
                    self.send(deletion_preview(profile(data.get('url',''))))
            else: self.send({'error':'Not found'},404)
        except PermissionError: self.send({'error':'Forbidden'},403)
        except (ValueError,TypeError,AttributeError) as e: self.send({'error':str(e)},400)
        except Exception: self.send({'error':'Operation unavailable. Check Oracle and scraper configuration.'},503)

if __name__=='__main__':
    if len(SECRET)<32: raise SystemExit('Start the Research Companion API gateway, not this worker directly.')
    server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
    def watch_parent():
        sys.stdin.read()
        server.shutdown()
    threading.Thread(target=watch_parent,daemon=True).start()
    print('RC_SCRAPER_PORT:'+str(server.server_port),flush=True)
    server.serve_forever()
