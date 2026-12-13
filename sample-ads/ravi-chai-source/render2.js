const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:540,height:960},deviceScaleFactor:2});
await p.goto('file://'+process.cwd()+'/ad2.html');fs.mkdirSync('frames2',{recursive:true});
const FPS=30,N=18*FPS;for(let i=0;i<N;i++){await p.evaluate(t=>render(t),i/FPS);await p.screenshot({path:`frames2/f${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});}
await b.close()})();
