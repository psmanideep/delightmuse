// ─── Helpers
const json = (body, status = 200) => Response.json(body, { status });
const clean = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '');
const EMAIL_PATTERN = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

// ─── Contact handler
async function contact(request, env) {
  if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  const url = new URL(request.url);
  const origin = request.headers.get('Origin');
  if (origin && origin !== url.origin) return json({ error: 'Forbidden' }, 403);

  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  const { success } = await env.LIMITER.limit({ key: ip });
  if (!success) return json({ error: 'Too many messages. Please try again shortly.' }, 429);

  const raw = await request.text();
  if (raw.length > 10_000) return json({ error: 'Message is too large.' }, 413);

  let body;
  try {
    body = JSON.parse(raw) ?? {};
  } catch {
    return json({ error: 'Invalid request.' }, 400);
  }

  const name = clean(body.name, 100).replace(/[\r\n]+/g, ' ');
  const email = clean(body.email, 150);
  const phone = clean(body.phone, 20);
  const message = clean(body.message, 3000);
  if (!name || !message || !EMAIL_PATTERN.test(email)) {
    return json({ error: 'Please enter your name, a valid email and a message.' }, 400);
  }

  try {
    await env.EMAIL.send({
      from: { email: env.MAIL_FROM, name: 'Delight Muse Website' },
      to: env.MAIL_TO,
      replyTo: email,
      subject: `Website enquiry from ${name}`,
      text: `${message}\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not given'}`,
    });
    return json({ ok: true });
  } catch (error) {
    console.error('Mail failed:', error.code, error.message);
    return json({ error: 'Could not send your message.' }, 502);
  }
}

// ─── Router (everything else is served from the Angular build)
export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/contact') return contact(request, env);
    if (pathname.startsWith('/api/')) return json({ error: 'Not found' }, 404);
    return env.ASSETS.fetch(request);
  },
};
