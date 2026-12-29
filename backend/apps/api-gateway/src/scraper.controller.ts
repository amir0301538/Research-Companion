import { BadRequestException, Body, Controller, ForbiddenException, Get, HttpException, Injectable, OnModuleDestroy, Param, Post, Req, Res, ServiceUnavailableException, UseGuards } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { spawn, ChildProcess } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { resolve } from 'node:path';
import { existsSync } from 'node:fs';
import { Response } from 'express';
import { AuthenticationGuard, AdminGuard, AuthenticatedRequest } from './auth.guard';

@Injectable()
export class ScraperWorker implements OnModuleDestroy {
  private child?: ChildProcess;
  private ready?: Promise<number>;
  private secret = '';
  constructor(private readonly config: ConfigService) {}
  private ensure(): Promise<number> {
    if (this.ready) return this.ready;
    const root = resolve(this.config.get<string>('RC_SCRAPER_DIR') || resolve(process.cwd(),'../scraper'));
    if (!existsSync(resolve(root,'schema_server.py'))) return Promise.reject(new ServiceUnavailableException('Scraper folder is missing. Install the integration package.'));
    this.secret = randomBytes(32).toString('hex');
    const env = {...process.env,
      RC_SCRAPER_INTERNAL_SECRET:this.secret,
      RC_DB_USER:this.config.get<string>('ORACLE_USER') || '',
      RC_DB_PASSWORD:this.config.get<string>('ORACLE_PASSWORD') || '',
      RC_DB_DSN:this.config.get<string>('ORACLE_CONNECT_STRING') || '',
      RC_SCRAPER_WRITES:String(this.config.get('DATA_MODE')==='oracle' && this.config.get('ORACLE_WRITES_ENABLED')==='true'),
      PYTHONUNBUFFERED:'1',
    };
    const python=this.config.get<string>('RC_SCRAPER_PYTHON') || (process.platform==='win32'?'python':'python3');
    const child=spawn(python,['-u',resolve(root,'schema_server.py')],{cwd:root,env,windowsHide:true,stdio:['pipe','pipe','pipe']});
    this.child=child;
    this.ready=new Promise<number>((done,fail)=>{
      let buffer='';
      const timeout=setTimeout(()=>{child.kill();fail(new ServiceUnavailableException('Scraper worker startup timed out.'));},15000);
      const reset=()=>{clearTimeout(timeout);if(this.child===child){this.child=undefined;this.ready=undefined;}};
      child.once('error',()=>{reset();fail(new ServiceUnavailableException('Python could not start. Install Python and scraper requirements.'));});
      child.once('exit',()=>{reset();fail(new ServiceUnavailableException('Scraper worker stopped.'));});
      child.stdout?.on('data',chunk=>{
        buffer=(buffer+String(chunk)).slice(-4096);
        const m=/RC_SCRAPER_PORT:(\d+)\r?\n/.exec(buffer);
        if(m&&Number(m[1])>0&&Number(m[1])<=65535){clearTimeout(timeout);done(Number(m[1]));}
      });
      // Drain stderr without exposing Python secrets or private paths to clients.
      child.stderr?.resume();
    });
    return this.ready;
  }
  async request(req: AuthenticatedRequest,path:string,body?:object,download=false) {
    if(!req.principal) throw new ForbiddenException();
    const port=await this.ensure();
    let res: globalThis.Response;
    try {
      res=await fetch('http://127.0.0.1:'+port+path,{method:body?'POST':'GET',
        headers:{'X-RC-Internal':this.secret,'X-RC-Principal':req.principal.id,'X-RC-Role':req.principal.role,'Content-Type':'application/json'},
        body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(30000)});
    } catch {throw new ServiceUnavailableException('Scraper worker is temporarily unavailable.');}
    if(!res.ok){const error=await res.json().catch(()=>({error:'Scraper request failed.'}));throw new HttpException(String(error.error||'Scraper request failed.'),res.status);}
    if(download) return Buffer.from(await res.arrayBuffer());
    return res.json();
  }
  onModuleDestroy(){this.child?.stdin?.end();this.child?.kill();}
}
@Controller('scraper')
@UseGuards(AuthenticationGuard)
export class ScraperController {
  constructor(private readonly worker:ScraperWorker){}
  @Get('state') state(@Req() req:AuthenticatedRequest){return this.worker.request(req,'/state');}
  @Get('exports') exports(@Req() req:AuthenticatedRequest){return this.worker.request(req,'/exports');}
  @Get('download/:folder/:filename') async download(@Req() req:AuthenticatedRequest,@Param('folder') folder:string,@Param('filename') name:string,@Res() res:Response){
    if(!['csv','json'].includes(folder)||!/^[-\w.]+\.(csv|json)$/.test(name))throw new BadRequestException('Invalid export filename.');
    const bytes=await this.worker.request(req,'/download/'+folder+'/'+encodeURIComponent(name),undefined,true);
    res.setHeader('Cache-Control','no-store');res.setHeader('Content-Disposition','attachment; filename="'+name+'"');res.type('application/octet-stream').send(bytes);
  }
  @Post('start') start(@Req() req:AuthenticatedRequest,@Body() body:Record<string,unknown>){
    if(!body||typeof body!=='object')throw new BadRequestException('Invalid operation.');
    const {operation,url,format,manual,confirm}=body;
    if(!['scrape','refresh','delete','database'].includes(String(operation)))throw new BadRequestException('Invalid operation.');
    if(operation!=='scrape'&&req.principal?.role!=='ADMIN')throw new ForbiddenException('Administrator access required.');
    if(typeof url!=='string'||url.length>2048||!['CSV','JSON'].includes(String(format)))throw new BadRequestException('Invalid scraper settings.');
    return this.worker.request(req,'/start',{operation,url,format,manual:manual===true&&req.principal?.role==='ADMIN',confirm:confirm===true});
  }
  @Post('delete-preview') @UseGuards(AdminGuard)
  preview(@Req() req:AuthenticatedRequest,@Body() body:Record<string,unknown>){
    if(typeof body?.url!=='string'||body.url.length>2048)throw new BadRequestException('Invalid profile URL.');
    return this.worker.request(req,'/delete-preview',{url:body.url});
  }
  @Post('cancel') cancel(@Req() req:AuthenticatedRequest){return this.worker.request(req,'/cancel',{});}
}
