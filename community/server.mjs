import { createReadStream, mkdirSync, readFileSync } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { dirname, extname, resolve } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

const root=resolve(process.env.FORTHURA_SITE_DIR||fileURLToPath(new URL('../',import.meta.url)));
const databasePath=process.env.FORTHURA_DB||fileURLToPath(new URL('data/comments.sqlite',import.meta.url));
const siteOrigin=process.env.FORTHURA_SITE_ORIGIN ? new URL(process.env.FORTHURA_SITE_ORIGIN).origin : null;
const host=process.env.HOST||'127.0.0.1';
const port=Number(process.env.PORT||8787);
const issueLinks=readFileSync(resolve(root,'index.html'),'utf8').matchAll(/href="#kepregeny\/([a-z0-9-]+)"/g);
const issues=new Set(Array.from(issueLinks,match=>match[1]));
const visitorId=/^[a-f0-9]{32}$/;
const pageSize=20;
const onlineWindow=90000;
const commentInterval=30000;
const visitors=new Map();
const types={
  '.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8',
  '.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.woff2':'font/woff2',
  '.txt':'text/plain; charset=utf-8'
};

if(databasePath!==':memory:')mkdirSync(dirname(databasePath),{recursive:true});
const db=new DatabaseSync(databasePath,{timeout:5000});
db.exec(`
  PRAGMA journal_mode=WAL;
  CREATE TABLE IF NOT EXISTS comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    issue TEXT NOT NULL,
    token TEXT NOT NULL UNIQUE,
    visitor TEXT NOT NULL,
    name TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at INTEGER NOT NULL
  ) STRICT;
  CREATE INDEX IF NOT EXISTS comments_issue_id ON comments(issue,id DESC);
  CREATE INDEX IF NOT EXISTS comments_visitor_time ON comments(visitor,created_at);
  CREATE TABLE IF NOT EXISTS completed_reads (
    issue TEXT NOT NULL,
    visitor TEXT NOT NULL,
    PRIMARY KEY (issue,visitor)
  ) STRICT;
`);
const commentColumns='id, name, message, created_at AS createdAt';
const comments=db.prepare(`SELECT ${commentColumns} FROM comments WHERE issue=? AND id<? ORDER BY id DESC LIMIT ?`);
const savedComment=db.prepare(`SELECT ${commentColumns} FROM comments WHERE token=? AND issue=? AND visitor=?`);
const insertComment=db.prepare(`
  INSERT INTO comments(issue,token,visitor,name,message,created_at)
  SELECT ?,?,?,?,?,?
  WHERE NOT EXISTS (SELECT 1 FROM comments WHERE visitor=? AND created_at>?)
  ON CONFLICT(token) DO NOTHING
  RETURNING ${commentColumns}
`);
const readerCount=db.prepare('SELECT count(*) AS count FROM completed_reads WHERE issue=?');
const recordRead=db.prepare('INSERT INTO completed_reads(issue,visitor) VALUES (?,?) ON CONFLICT DO NOTHING');

function sendJson(response,status,value){
  response.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});
  response.end(JSON.stringify(value));
}

async function readJson(request,response){
  if(request.headers['content-type']?.split(';')[0].trim()!=='application/json'){
    sendJson(response,415,{error:'Expected JSON'});
    return null;
  }
  const chunks=[];
  let length=0;
  for await(const chunk of request.iterator({destroyOnReturn:false})){
    length+=chunk.length;
    if(length>16384){
      request.resume();
      sendJson(response,413,{error:'Request too large'});
      return null;
    }
    chunks.push(chunk);
  }
  try{
    const body=JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if(body&&typeof body==='object'&&!Array.isArray(body))return body;
  }catch{}
  sendJson(response,400,{error:'Invalid JSON object'});
  return null;
}

function pruneVisitors(now){
  for(const [visitor,expires] of visitors)if(expires<=now)visitors.delete(visitor);
}
setInterval(()=>pruneVisitors(Date.now()),onlineWindow).unref();

async function serveApi(request,response,url){
  const {origin}=request.headers;
  if(origin){
    const ownOrigin=(request.socket.encrypted?'https://':'http://')+request.headers.host;
    if(origin!==ownOrigin&&origin!==siteOrigin)return sendJson(response,403,{error:'Origin not allowed'});
    response.setHeader('Access-Control-Allow-Origin',origin);
    response.setHeader('Vary','Origin');
  }
  if(request.method==='OPTIONS'){
    response.writeHead(204,{'Access-Control-Allow-Methods':'GET, POST','Access-Control-Allow-Headers':'Content-Type'});
    return response.end();
  }

  const [,resource,issue]=/^\/api\/(comments|readers)\/([a-z0-9-]+)$/.exec(url.pathname)||[];
  const presence=url.pathname==='/api/presence';
  if(!presence&&!issues.has(issue))return sendJson(response,404,{error:'Unknown endpoint or comic'});
  if(request.method==='GET'&&resource==='readers')return sendJson(response,200,readerCount.get(issue));
  if(request.method==='GET'&&resource==='comments'){
    const before=Number(url.searchParams.get('before')??Number.MAX_SAFE_INTEGER);
    if(!Number.isSafeInteger(before)||before<1)return sendJson(response,400,{error:'Invalid cursor'});
    const rows=comments.all(issue,before,pageSize+1);
    return sendJson(response,200,{comments:rows.slice(0,pageSize),before:rows.length>pageSize?rows[pageSize-1].id:null});
  }
  if(request.method!=='POST'){
    response.setHeader('Allow',presence?'POST, OPTIONS':'GET, POST, OPTIONS');
    return sendJson(response,405,{error:'Method not allowed'});
  }

  const body=await readJson(request,response);
  if(!body)return;
  const {visitor,token}=body;
  if(typeof visitor!=='string'||!visitorId.test(visitor))return sendJson(response,400,{error:'Invalid visitor'});
  const now=Date.now();
  if(presence){
    pruneVisitors(now);
    visitors.set(visitor,now+onlineWindow);
    return sendJson(response,200,{count:visitors.size});
  }
  if(resource==='readers'){
    recordRead.run(issue,visitor);
    return sendJson(response,200,readerCount.get(issue));
  }

  const name=typeof body.name==='string'?body.name.trim():'';
  const message=typeof body.message==='string'?body.message.trim().replace(/\r\n?/g,'\n'):'';
  if(typeof token!=='string'||!visitorId.test(token)||!name||name.length>40||/[\u0000-\u001f]/.test(name)||
     !message||message.length>1500||/[\u0000-\u0008\u000b-\u001f]/.test(message)){
    return sendJson(response,400,{error:'Invalid comment'});
  }
  const existing=savedComment.get(token,issue,visitor);
  if(existing)return sendJson(response,200,{comment:existing});
  const comment=insertComment.get(issue,token,visitor,name,message,now,visitor,now-commentInterval);
  if(comment)return sendJson(response,201,{comment});
  response.setHeader('Retry-After',String(commentInterval/1000));
  return sendJson(response,429,{error:'Please wait before posting another comment'});
}

const topLevelFile=/^\/(?:index\.html|[a-z0-9-]+\.(?:css|js|svg))$/i;
const assetFile=/^\/(?:atlas|cast|comic|crests|fonts)\/(?:[a-z0-9_.-]+\/)*[a-z0-9_.-]+\.(?:js|png|svg|txt|webp|woff2)$/i;

async function serveSite(request,response,pathname){
  if(request.method!=='GET'&&request.method!=='HEAD'){
    response.setHeader('Allow','GET, HEAD');
    return sendJson(response,405,{error:'Method not allowed'});
  }
  const page=pathname==='/'?'/index.html':pathname;
  if(!topLevelFile.test(page)&&!assetFile.test(page))return sendJson(response,404,{error:'Not found'});
  const file=resolve(root,'.'+page);
  let info;
  try{
    info=await stat(file);
  }catch(error){
    if(error.code==='ENOENT'||error.code==='ENOTDIR')return sendJson(response,404,{error:'Not found'});
    throw error;
  }
  if(!info.isFile())return sendJson(response,404,{error:'Not found'});
  response.writeHead(200,{
    'Content-Type':types[extname(file).toLowerCase()],
    'Content-Length':info.size,
    'Cache-Control':page==='/index.html'?'no-cache':'public, max-age=3600'
  });
  if(request.method==='HEAD')return response.end();
  await pipeline(createReadStream(file),response);
}

const server=createServer({requestTimeout:15000,headersTimeout:10000},async(request,response)=>{
  response.setHeader('X-Content-Type-Options','nosniff');
  try{
    const url=new URL(request.url,'http://localhost');
    if(url.pathname.startsWith('/api/'))await serveApi(request,response,url);
    else await serveSite(request,response,url.pathname);
  }catch(error){
    if(response.destroyed)return;
    console.error(error);
    if(response.headersSent)response.destroy();
    else sendJson(response,500,{error:'Internal server error'});
  }
});
server.listen(port,host,()=>console.log(`Forthura: http://${host}:${server.address().port}/`));
