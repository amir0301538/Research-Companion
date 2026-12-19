'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const oracle=require('oracledb');
require('dotenv').config({path:path.resolve(__dirname,'../.env'),quiet:true});
const hash=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');
(async()=>{
 const folder=path.resolve(__dirname,'../../nlp/artifacts/v2-optimization');
 const phase=process.argv[2];
 if(!['before','after'].includes(phase))throw Error('phase');
 const destination=path.join(folder,'oracle-'+(process.argv[3]==='final'?'final-':'')+phase+'.json');
 if(fs.existsSync(destination))throw Error('Preserve existing evidence');
 const c=await oracle.getConnection({user:process.env.ORACLE_USER,password:process.env.ORACLE_PASSWORD,connectString:process.env.ORACLE_CONNECT_STRING});
 try{
 await c.execute('SET TRANSACTION READ ONLY');
 const opts={outFormat:oracle.OUT_FORMAT_OBJECT,fetchTypeHandler:({dbType})=>[oracle.DB_TYPE_CLOB,oracle.DB_TYPE_NCLOB].includes(dbType)?{type:oracle.DB_TYPE_VARCHAR}:undefined};
 const query=async(sql,bind=[]) => (await c.execute(sql,bind,opts)).rows;
 const [counts]=await query('SELECT (SELECT COUNT(*) FROM PUBLICATIONS) AS "total",(SELECT COUNT(*) FROM PUBLICATIONS WHERE RESEARCH_AREA_ID IS NOT NULL) AS "classified",(SELECT COUNT(*) FROM RESEARCH_AREAS) AS "areas" FROM DUAL');
 const assignments=await query('SELECT TO_CHAR(PUBLICATION_ID) AS "id", TO_CHAR(RESEARCH_AREA_ID) AS "areaId" FROM PUBLICATIONS WHERE RESEARCH_AREA_ID IS NOT NULL ORDER BY PUBLICATION_ID');
 const columns=await query("SELECT COLUMN_NAME FROM USER_TAB_COLUMNS WHERE TABLE_NAME='RESEARCH_AREAS'");
 const optional=name=>columns.some(c=>c.COLUMN_NAME===name)?name:'NULL';
 const areas=await query('SELECT TO_CHAR(RESEARCH_AREA_ID) AS "id",AREA_NAME AS "name",'+optional('AREA_CATEGORY')+' AS "category",'+optional('DESCRIPTION')+' AS "description" FROM RESEARCH_AREAS ORDER BY RESEARCH_AREA_ID');
 const ids=JSON.parse(fs.readFileSync(path.join(folder,'live-allowlist.json'),'utf8'));
 if(ids.length>1000||!ids.every(x=>/^\d+$/.test(x)))throw Error('Allowlist');
 const pubs=phase==='before'?await query('SELECT TO_CHAR(PUBLICATION_ID) AS "id", TITLE AS "title", NULL AS "abstract", NULL AS "description", TO_CHAR(RESEARCH_AREA_ID) AS "areaId" FROM PUBLICATIONS WHERE PUBLICATION_ID IN ('+ids.map((_,i)=>':'+(i+1)).join(',')+') ORDER BY PUBLICATION_ID',ids.map(Number)):[];
 const preflight={version:1,extractedAt:new Date().toISOString(),total:pubs.length,classified:pubs.filter(p=>p.areaId!==null).length,
 unclassified:pubs.filter(p=>p.areaId===null).length,extractedPublications:pubs.length,uniquePublications:new Set(pubs.map(p=>p.id)).size,
 areas:areas.length,extractedAreas:areas.length,uniqueAreas:new Set(areas.map(a=>a.id)).size,
 corpusDigest:hash(pubs.map(p=>[p.id,p.title,p.abstract,p.description,p.areaId])),taxonomyDigest:hash(areas.map(a=>[a.id,a.name,a.category,a.description]))};
 fs.writeFileSync(destination,JSON.stringify({source:'LIVE_ORACLE',preflight,liveCounts:counts,assignmentDigest:hash(assignments),publications:pubs,areas}),{flag:'wx'});
 console.log(phase,counts,'selected',pubs.length,'assignment digest',hash(assignments));
 }finally{await c.rollback();await c.close()}
})().catch(e=>{console.error(e.code||e.message);process.exitCode=1});
