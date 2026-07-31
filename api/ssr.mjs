import path from 'path';
import { pathToFileURL } from 'url';

let serverModule;
async function getServer() {
  if (serverModule) return serverModule;
  try {
    // Resolve the built SSR server location from the project root.
    const serverPath = path.resolve(process.cwd(), 'dist', 'server', 'server.js');
    const serverUrl = pathToFileURL(serverPath).href;
    serverModule = await import(serverUrl);
    return serverModule.default ?? serverModule;
  } catch (err) {
    console.error('Error importing SSR server build:', err);
    throw err;
  }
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
  return new Request(url.toString(), init);
}

function streamBodyToRequest(req, request) {
  return new Promise((resolve, reject) => {
    if (req.method === 'GET' || req.method === 'HEAD') return resolve(request);
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => {
      try {
        const body = Buffer.concat(chunks);
        // Recreate Request with the collected body
        const r = new Request(request.url, {
          method: request.method,
          headers: request.headers,
          body,
        });
        resolve(r);
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

export default async function handler(req, res) {
  try {
    const server = await getServer();
    let request = nodeReqToRequest(req);
    request = await streamBodyToRequest(req, request);

    if (!server || typeof server.fetch !== 'function') {
      throw new Error('SSR server entry does not export `fetch`');
    }

    const response = await server.fetch(request, {}, {});

    res.statusCode = response.status;
    for (const [k, v] of response.headers) {
      // Node res.setHeader expects string or array
      res.setHeader(k, v);
    }

    const buf = Buffer.from(await response.arrayBuffer());
    res.end(buf);
  } catch (err) {
    console.error('SSR function error:', err && err.stack ? err.stack : err);
    res.statusCode = 500;
    res.setHeader('content-type', 'text/plain; charset=utf-8');
    res.end('Internal Server Error - SSR failed. Check function logs.');
  }
}
