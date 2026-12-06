const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const routes = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/index.html', ['index.html', 'text/html; charset=utf-8']],
  ['/assets/pratigya-logo.png', ['assets/pratigya-logo.png', 'image/png']],
]);
http.createServer((request, response) => {
  const route = routes.get(new URL(request.url, 'http://localhost').pathname);
  if (!route) { response.writeHead(404); response.end('Not found'); return; }
  response.setHeader('Content-Type', route[1]);
  response.setHeader('Cache-Control', 'no-cache');
  fs.createReadStream(path.join(root, route[0])).pipe(response);
}).listen(3000, '127.0.0.1', () => console.log('Pratigya preview: http://127.0.0.1:3000'));
