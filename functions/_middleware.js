/*
  Password gate for /private/* (Cloudflare Pages Functions).

  Setup in Cloudflare: Workers & Pages → this project → Settings → Variables and Secrets
  → add a Secret named PORTFOLIO_PASSWORD. Changing it logs everyone out.

  Visitors get a simple password form. A correct password sets a signed cookie
  that lasts 30 days. Nothing else on the site is affected.
*/

const COOKIE = 'im_access';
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

function form(error = false) {
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Protected — Ian Micallef</title>
<style>
  body{font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;background:#fff;color:#111}
  form{display:grid;gap:.75rem;width:min(320px,90vw)}
  input,button{font:inherit;padding:.7rem .9rem;border-radius:8px;border:1px solid #ccc}
  button{background:#111;color:#fff;border-color:#111;cursor:pointer}
  .err{color:#b00020;font-size:.9rem;margin:0}
</style></head>
<body><form method="POST">
  <p style="margin:0">This case study is password protected.</p>
  <input type="password" name="password" placeholder="Password" autocomplete="current-password" autofocus required>
  ${error ? '<p class="err">That password didn’t work.</p>' : ''}
  <button type="submit">View</button>
</form></body></html>`;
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

  if (!url.pathname.startsWith('/private/')) return next();

  const secret = env.PORTFOLIO_PASSWORD;
  if (!secret) return new Response('Password not configured.', { status: 503 });

  const token = await sign(secret);

  if (request.method === 'POST') {
    const data = await request.formData();
    const attempt = String(data.get('password') || '');
    if (!safeEqual(attempt, secret)) return form(true);
    return new Response(null, {
      status: 303,
      headers: {
        Location: url.pathname,
        'Set-Cookie': `${COOKIE}=${token}; Path=/private; Max-Age=${MAX_AGE}; HttpOnly; Secure; SameSite=Lax`,
      },
    });
  }

  const cookie = readCookie(request, COOKIE);
  if (cookie && safeEqual(cookie, token)) return next();

  return form(false);
}
