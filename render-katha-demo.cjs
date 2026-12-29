// Render demo-katha.html frames with headless Chromium (software WebGL).
// Usage: node render-katha-demo.cjs   (serves this folder on :8792 itself)
const {spawn} = require('child_process'), fs = require('fs'), http = require('http'), path = require('path')
const WebSocket = require(process.env.HOME + '/workspace/video-engine/node_modules/ws')
const root = __dirname
const MIME = {'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2','.wasm':'application/wasm','.json':'application/json','.txt':'text/plain'}
const server = http.createServer((req, res) => {
  const p = path.join(root, decodeURIComponent(req.url.split('?')[0]))
  fs.readFile(p, (e, d) => { if (e) { res.writeHead(404); res.end() } else { res.writeHead(200, {'Content-Type': MIME[path.extname(p)] || 'application/octet-stream'}); res.end(d) } })
})
const sleep = ms => new Promise(r => setTimeout(r, ms))
const get = u => new Promise((res, rej) => http.get(u, r => { let d = ''; r.on('data', c => d += c); r.on('end', () => res(JSON.parse(d))) }).on('error', rej))
;(async () => {
  await new Promise(r => server.listen(8792, r))
  const chrome = spawn(process.env.HOME + '/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell',
    ['--no-sandbox', '--enable-unsafe-swiftshader', '--remote-debugging-port=9224', '--window-size=540,960', 'about:blank'], {stdio: 'ignore'})
  try {
    await sleep(4000)
    const tabs = await get('http://127.0.0.1:9224/json')
    const ws = new WebSocket(tabs[0].webSocketDebuggerUrl)
    await new Promise(r => ws.on('open', r))
    let id = 0; const pending = {}
    ws.on('message', m => { const j = JSON.parse(m); if (j.id && pending[j.id]) { pending[j.id](j); delete pending[j.id] } })
    const send = (method, params = {}) => new Promise(r => { const i = ++id; pending[i] = r; ws.send(JSON.stringify({id: i, method, params})) })
    await send('Page.enable'); await send('Runtime.enable'); await send('Log.enable')
    await send('Page.navigate', {url: 'http://localhost:8792/demo-katha.html'})
    // Wait for title=ready (scene + textures loaded), up to 60s.
    let ready = false
    for (let i = 0; i < 120 && !ready; i++) {
      await sleep(500)
      const r = await send('Runtime.evaluate', {expression: 'document.title', returnByValue: true})
      ready = r.result?.result?.value === 'ready'
    }
    if (!ready) throw new Error('demo page never became ready')
    fs.mkdirSync(path.join(root, 'demo-katha/frames'), {recursive: true})
    const N = 120 // 10s at 12fps (software WebGL proof; duplicated to 30fps in mp4)
    for (let f = +(process.env.START||0); f < +(process.env.END||N); f++) {
      const t = (f / 12).toFixed(3)
      const ev = await send('Runtime.evaluate', {expression: `window.draw(${t}).then(()=>'ok')`, awaitPromise: true, returnByValue: true})
      if (ev.result?.exceptionDetails) throw new Error(JSON.stringify(ev.result.exceptionDetails).slice(0, 500))
      const shot = await send('Page.captureScreenshot', {format: 'png'})
      fs.writeFileSync(path.join(root, `demo-katha/frames/f${String(f).padStart(3, '0')}.png`), Buffer.from(shot.result.data, 'base64'))
      if (f % 40 === 0) console.log('frame', f)
    }
    console.log('done'); ws.close()
  } finally { chrome.kill(); server.close() }
})().catch(e => { console.error(e); process.exit(1) })
