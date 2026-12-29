const {spawn}=require('child_process'),fs=require('fs'),http=require('http');
const WebSocket=require('/home/hatch/workspace/video-engine/node_modules/ws');
const chrome=spawn(process.env.HOME+'/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell',
 ['--no-sandbox','--enable-unsafe-swiftshader','--remote-debugging-port=9223','--window-size=540,960','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const get=u=>new Promise((res,rej)=>http.get(u,r=>{let d='';r.on('data',c=>d+=c);r.on('end',()=>res(JSON.parse(d)))}).on('error',rej));
(async()=>{
 await sleep(1500);
 const tabs=await get('http://127.0.0.1:9223/json');
 const ws=new WebSocket(tabs[0].webSocketDebuggerUrl);
 await new Promise(r=>ws.on('open',r));
 let id=0;const pending={};
 ws.on('message',m=>{const j=JSON.parse(m);if(j.id&&pending[j.id]){pending[j.id](j);delete pending[j.id]}});
 const send=(method,params={})=>new Promise(r=>{const i=++id;pending[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
 await send('Page.enable');await send('Runtime.enable');
 await send('Page.navigate',{url:'http://localhost:8791/demo.html?t=0'});
 await sleep(6000);
 fs.mkdirSync('demo/frames',{recursive:true});
 for(let f=0;f<240;f++){
   const t=(f/24).toFixed(3);
   await send('Runtime.evaluate',{expression:`window.draw(${t})`});
   const shot=await send('Page.captureScreenshot',{format:'png'});
   fs.writeFileSync(`demo/frames/f${String(f).padStart(3,'0')}.png`,Buffer.from(shot.result.data,'base64'));
   if(f%40===0)console.log('frame',f);
 }
 console.log('done');ws.close();chrome.kill();process.exit(0);
})().catch(e=>{console.error(e);chrome.kill();process.exit(1)});
