/*
  Password gate (Cloudflare Pages Functions) for /private/* and the Wells Fargo
  case study (/work/wells-fargo). The homepage tile unlocks it inline by
  posting to /api/unlock; going straight to a gated URL shows a password form.

  Setup in Cloudflare: Workers & Pages → this project → Settings → Variables and Secrets
  → add a Secret named PORTFOLIO_PASSWORD. Changing it logs everyone out.

  Visitors get a simple password form. A correct password sets a signed cookie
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

function form(error = false) {
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Password protected · Ian Micallef</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>
  body{font-family:'Work Sans',system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;background:#fff;color:#1c1c1c}
  form{display:grid;gap:.9rem;width:min(360px,90vw)}
  h1{margin:0;font-size:1.75rem;font-weight:400;letter-spacing:-.02em}
  p{margin:0;color:#6b6964;line-height:1.5}
  .row{display:flex;gap:.6rem;margin-top:.6rem}
  input{flex:1;min-width:0;font:inherit;padding:.8rem 1.1rem;border-radius:999px;border:1px solid #d6d5d1;outline:none}
  input:focus{border-color:#1c1c1c}
  button{font:inherit;font-weight:600;padding:.8rem 1.3rem;border-radius:999px;border:0;background:#2c2b2a;color:#fff;cursor:pointer}
  button:disabled{background:#e4e3df;color:#9b9994;cursor:default}
  .err{color:#b00020;font-size:.9rem}
  a{color:inherit}
</style></head>
<body><form method="POST">
  <h1>This case study is password protected.</h1>
  <p>Enter the password from my resume, or <a href="/">head back to the homepage</a>.</p>
  <div class="row">
    <input type="password" name="password" placeholder="Password" aria-label="Password" autocomplete="current-password" autofocus required>
    <button type="submit" disabled>View</button>
  </div>
  ${error ? '<p class="err">That password didn’t work.</p>' : ''}
</form>
<script>
  const i=document.querySelector('input'),b=document.querySelector('button');
  i.addEventListener('input',()=>{b.disabled=!i.value});
</script></body></html>`;
  return new Response(html, {
    status: error ? 401 : 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}

export async function onRequest(context) {
  const { request, env, next } = context;
  const url = new URL(request.url);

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
    if (!safeEqual(attempt, secret)) { await wait(600); return form(true); }
    const headers = new Headers({ Location: url.pathname });
    for (const c of setCookies(token)) headers.append('Set-Cookie', c);
    return new Response(null, { status: 303, headers });
  }

  const cookie = readCookie(request, COOKIE);
  if (cookie && safeEqual(cookie, token)) return next();

  return form(false);
}
