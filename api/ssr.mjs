import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

let serverModule;
async function getServer() {
  if (serverModule) return serverModule;
  // Import the built SSR server produced by Vite: dist/server/server.js
  // Use a relative path so it resolves from the deployed build output.
  serverModule = await import('../dist/server/server.js');
  return serverModule.default ?? serverModule;
}

function nodeReqToRequest(req) {
  const protocol = req.headers['x-forwarded-proto'] || 'https';
  const host = req.headers.host;
  const url = new URL(req.url, `${protocol}://${host}`);

  const headers = new Headers();
  for (const [k, v] of Object.entries(req.headers || {})) {
    if (v === undefined) continue;
    if (Array.isArray(v)) headers.set(k, v.join(', '));
    else headers.set(k, String(v));
  }

  const init = { method: req.method, headers };
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    // collect body
    init.body = null;
  }

  return new Request(url.toString(), init);
}

function streamBodyToRequest(req, request) {
  return new Promise((resolve, reject) => {
    if (req.method === 'GET' || req.method === 'HEAD') return resolve(request);
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => {
      const body = Buffer.concat(chunks);
      const r = new Request(request, { body });
      resolve(r);
    });
    req.on('error', reject);
  });
}

export default async function handler(req, res) {
  try {
    const server = await getServer();
    let request = nodeReqToRequest(req);
    request = await streamBodyToRequest(req, request);

    const response = await server.fetch(request, {}, {});

    res.statusCode = response.status;
    for (const [k, v] of response.headers) {
      // Node res.setHeader expects string or array
      res.setHeader(k, v);
    }

    const buf = Buffer.from(await response.arrayBuffer());
    res.end(buf);
  } catch (err) {
    console.error('SSR function error:', err);
    res.statusCode = 500;
    res.end('Internal Server Error');
  }
}
