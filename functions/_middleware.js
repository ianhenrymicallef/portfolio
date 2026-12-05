/*
  Password gate (Cloudflare Pages Functions) for /private/* and the Wells Fargo
  case study (/work/wells-fargo). The homepage tile unlocks it inline by
  posting to /api/unlock; going straight to a gated URL shows a password form.

  Setup in Cloudflare: Workers & Pages → this project → Settings → Variables and Secrets
  → add a Secret named PORTFOLIO_PASSWORD. Changing it logs everyone out.

  Visitors get the site's password page (src/pages/gate.astro). A correct password sets a signed cookie
  that lasts 30 days. Nothing else on the site is affected.
*/

const COOKIE = 'im_access';          // signed, HttpOnly: the actual key
const FLAG = 'im_unlocked';          // readable by the page, only to swap the tile's form for a plain button
const isGated = (path) => path.startsWith('/private/') || path === '/work/wells-fargo' || path.startsWith('/work/wells-fargo/');
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days

async function sign(secret) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'],
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode('private-access-v1'));
  return btoa(String.fromCharCode(...new Uint8Array(sig))).replace(/[+/=]/g, '');
}

function readCookie(request, name) {
  const header = request.headers.get('Cookie') || '';
  const match = header.split(/;\s*/).find((c) => c.startsWith(`${name}=`));
  return match ? match.slice(name.length + 1) : null;
}

function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function setCookies(token) {
  return [
    `${COOKIE}=${token}; Path=/; Max-Age=${MAX_AGE}; HttpOnly; Secure; SameSite=Lax`,
    `${FLAG}=1; Path=/; Max-Age=${MAX_AGE}; Secure; SameSite=Lax`,
  ];
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* The password page is a built page of the site (/gate/), so it keeps the real header. */
async function form(context, error = false) {
  const { env, request } = context;
  let html = '';
  try {
    const res = await env.ASSETS.fetch(new URL('/gate/', request.url));
    html = await res.text();
  } catch { /* fall through */ }
  if (!html) html = '<!doctype html><title>Password protected</title><form method="POST"><input type="password" name="password"><button>Go</button></form>';
  if (error) html = html.replace('data-gate-err hidden', 'data-gate-err');
  return new Response(html, {
    status: error ? 401 : 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}

/* Cloudflare Pages ignores Range requests on static files, which breaks video
   seeking (and Safari is strict about it). Videos under /cs/ route through here
   so we can answer Range requests with a 206, streaming only the bytes asked for. */
async function video(context) {
  const { request, env } = context;
  const range = request.headers.get('Range');
  const res = await env.ASSETS.fetch(new Request(request.url, { method: 'GET' }));
  const headers = new Headers(res.headers);
  headers.set('Accept-Ranges', 'bytes');
  const m = range && /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  if (res.status !== 200 || !m || !res.body) return new Response(res.body, { status: res.status, headers });
  let size = Number(res.headers.get('Content-Length'));
  if (!size) {
    // No length up front (e.g. local dev): buffer once to find it.
    const buf = await res.arrayBuffer();
    size = buf.byteLength;
    const a = m[1] === '' ? Math.max(0, size - Number(m[2])) : Number(m[1]);
    const b = m[1] === '' || m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1);
    if (a >= size || a > b) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}`, 'Accept-Ranges': 'bytes' } });
    headers.set('Content-Range', `bytes ${a}-${b}/${size}`);
    headers.set('Content-Length', String(b - a + 1));
    return new Response(buf.slice(a, b + 1), { status: 206, headers });
  }
  let start; let end;
  if (m[1] === '') { start = Math.max(0, size - Number(m[2])); end = size - 1; }
  else { start = Number(m[1]); end = m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1); }
  if (start >= size || start > end) {
    res.body.cancel();
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}`, 'Accept-Ranges': 'bytes' } });
  }
  const len = end - start + 1;
  let pos = 0; let sent = 0;
  const reader = res.body.getReader();
  const body = new ReadableStream({
    async pull(ctrl) {
      while (true) {
        const { done, value } = await reader.read();
        if (done) { ctrl.close(); return; }
        const s = pos; pos += value.byteLength;
        if (pos <= start) continue;
        const a = Math.max(0, start - s);
        const b = Math.min(value.byteLength, a + (len - sent));
        ctrl.enqueue(value.subarray(a, b)); sent += b - a;
        if (sent >= len) { reader.cancel(); ctrl.close(); }
        return;
      }
    },
    cancel() { reader.cancel(); },
  });
  headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
  headers.set('Content-Length', String(len));
  return new Response(body, { status: 206, headers });
}

export async function onRequest(context) {
  const { request, env, next } = context;
  const url = new URL(request.url);
  if (url.pathname.endsWith('.mp4') && request.method === 'GET') return video(context);

  const unlockApi = url.pathname === '/api/unlock';
  if (!unlockApi && !isGated(url.pathname)) return next();

  const secret = env.PORTFOLIO_PASSWORD;
  if (!secret) return new Response('Password not configured.', { status: 503 });

  const token = await sign(secret);

  // Inline unlock from the homepage tile: JSON in, 204 (cookies set) or 401 out.
  if (unlockApi) {
    if (request.method !== 'POST') return new Response(null, { status: 405 });
    let attempt = '';
    try { attempt = String((await request.json()).password || ''); } catch { /* empty */ }
    if (!safeEqual(attempt, secret)) {
      await wait(600);   // slow down guessing
      return new Response(null, { status: 401, headers: { 'Cache-Control': 'no-store' } });
    }
    const headers = new Headers({ 'Cache-Control': 'no-store' });
    for (const c of setCookies(token)) headers.append('Set-Cookie', c);
    return new Response(null, { status: 204, headers });
  }

  if (request.method === 'POST') {
    const data = await request.formData();
    const attempt = String(data.get('password') || '');
    if (!safeEqual(attempt, secret)) { await wait(600); return form(context, true); }
    const headers = new Headers({ Location: url.pathname });
    for (const c of setCookies(token)) headers.append('Set-Cookie', c);
    return new Response(null, { status: 303, headers });
  }

  const cookie = readCookie(request, COOKIE);
  if (cookie && safeEqual(cookie, token)) return next();

  return form(context, false);
}
