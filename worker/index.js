// ─── Helpers
const json = (body, status = 200) => Response.json(body, { status });
const clean = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '');
const EMAIL_PATTERN = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

// ─── Email template
const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const row = (label, value) => `
  <tr>
    <td style="padding:8px 0;width:30%;color:#89776d;vertical-align:top;">${label}</td>
    <td style="padding:8px 0;color:#2b1713;font-weight:bold;word-break:break-word;">${escapeHtml(value)}</td>
  </tr>`;

const template = ({ name, email, phone, message }) => `
<div style="background:#f8f4ed;padding:24px;font-family:Arial,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0"
         style="max-width:600px;margin:auto;background:#ffffff;border-radius:12px;">
    <tr>
      <td style="background:#4a2820;padding:20px 24px;border-radius:12px 12px 0 0;color:#f3dfc0;font:bold 24px Georgia,serif;">
        DelightMuse
      </td>
    </tr>
    <tr>
      <td style="padding:24px;font-size:14px;">
        <h2 style="margin:0 0 12px;color:#2b1713;font-size:18px;">New website enquiry</h2>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
          ${row('Name', name)}
          ${row('Email', email || 'Not given')}
          ${row('Phone', phone)}
        </table>
        <div style="margin-top:16px;padding:16px;background:#f8f4ed;border-left:4px solid #b9955b;color:#2b1713;line-height:1.6;white-space:pre-wrap;">${escapeHtml(message)}</div>
      </td>
    </tr>
  </table>
</div>`;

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
  const phone = clean(body.phone, 10);
  const message = clean(body.message, 3000);
  if (!name || !message || !EMAIL_PATTERN.test(email)) {
    return json({ error: 'Please enter your name, a valid email and a message.' }, 400);
  }

  try {
    await env.EMAIL.send({
      from: { email: env.MAIL_FROM, name: `${name}` },
      to: { email: env.MAIL_TO, name: 'DelightMuse' },
      replyTo: email,
      subject: `Website enquiry from ${name}`,
      text: `${message}\n\nName: ${name}\nEmail: ${email || 'Not given'}\nPhone: ${phone}`,
      html: template({ name, email, phone, message }),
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
