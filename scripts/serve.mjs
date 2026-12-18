import http from 'node:http';
import {createReadStream,statSync} from 'node:fs';
import {resolve,extname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url)).replace(/\/$/,'');
const mime={'.ttf':'font/ttf','.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.gif':'image/gif'};
const port=Number(process.env.PORT||4173);
http.createServer((req,res)=>{
 let pathname;
 try{pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}catch{res.writeHead(400);res.end();return}
 const name=pathname==='/'?'index.html':pathname.slice(1);
 const file=resolve(root,name);
 if(!file.startsWith(root+sep)||name.split('/').some(p=>p.startsWith('.'))||!mime[extname(file)]){res.writeHead(404);res.end('Not found');return}
 try{if(!statSync(file).isFile())throw Error();res.writeHead(200,{'Content-Type':mime[extname(file)],'Cache-Control':'no-cache'});createReadStream(file).pipe(res)}catch{res.writeHead(404);res.end('Not found')}
}).listen(port,'127.0.0.1',()=>console.log('Sounita Workout Plan: http://localhost:'+port));
