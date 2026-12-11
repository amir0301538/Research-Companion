// Read-only preflight; does not import or run the classifier.
const fs=require('node:fs');
const path=require('node:path');
const backend=path.resolve(__dirname,'..');
const env={...require('dotenv').parse(fs.readFileSync(path.join(backend,'.env'))),...process.env};
const root=path.resolve(backend,env.CLASSIFICATION_RUNS_DIR||'.classification-runs');
const active=[];
if(fs.existsSync(root))for(const entry of fs.readdirSync(root,{withFileTypes:true})){
 if(!entry.isDirectory())continue;
 const file=path.join(root,entry.name,'run.json');if(!fs.existsSync(file))continue;
 const run=JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''));
 if(['QUEUED','RUNNING','APPLYING'].includes(run.status))active.push({id:run.id,status:run.status,pid:run.pid});
}
const pausedFile=path.join(root,'automation-paused.json');
console.log(JSON.stringify({dataMode:env.DATA_MODE,automaticEnabled:env.CLASSIFICATION_AUTO_ENABLED!=='false',autoApplyEnabled:env.CLASSIFICATION_AUTO_APPLY_ENABLED==='true',paused:fs.existsSync(pausedFile)?JSON.parse(fs.readFileSync(pausedFile,'utf8')):false,activeRuns:active}));
