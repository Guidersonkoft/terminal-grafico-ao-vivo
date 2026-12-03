@echo off
title Terminal Grafico Ao Vivo (http://localhost:5174)
cd /d "%~dp0"
start "" http://localhost:5174/
node -e "const http=require('http'),fs=require('fs'),path=require('path');const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png'};http.createServer((req,res)=>{let u=(req.url||'/').split('?')[0];if(u==='/')u='/index.html';const p=path.join(process.cwd(),u);fs.readFile(p,(e,d)=>{if(e){res.writeHead(404);res.end('Not found');return;}res.writeHead(200,{'Content-Type':mime[path.extname(p)]||'application/octet-stream'});res.end(d);});}).listen(5174,'127.0.0.1',()=>console.log('Terminal Ao Vivo em http://localhost:5174/'));"
