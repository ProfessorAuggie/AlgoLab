import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.woff2': 'font/woff2',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};

const server = createServer(async (req, res) => {
  const path = req.url.split('?')[0];
  const file = path === '/' ? 'index.html' : path.slice(1);
  const type = types[extname(file)];
  if (!type || !/^(?:assets\/)?[\w.-]+$/.test(file)) {
    res.writeHead(404).end('Not found');
    return;
  }
  try {
    const data = await readFile(new URL(file, import.meta.url));
    res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store' });
    res.end(data);
  } catch {
    res.writeHead(404).end('Not found');
  }
});

const host = '127.0.0.1';
server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') server.listen(0, host);
  else throw error;
});
server.on('listening', () => {
  console.log(`Open http://${host}:${server.address().port}/#/big-o/1`);
});
server.listen(5173, host);
