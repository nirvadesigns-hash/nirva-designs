import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';

// Runs on Cloudflare at request time (not pre-rendered).
export const prerender = false;

// Reads Cloudflare secrets in production, and .env locally.
const env = new Proxy({} as Partial<Record<string, string>>, {
  get: (_, key: string) => getSecret(key) || undefined,
});

const FIELDS = ['projectType', 'suburb', 'budget', 'stage', 'name', 'phone', 'email', 'message', 'page'] as const;
type Enquiry = Record<(typeof FIELDS)[number], string>;

const TYPE_LABELS: Record<string, string> = {
  residential: 'New home / renovation',
  'duplex-townhouses': 'Duplex / townhouses',
  childcare: 'Childcare centre',
  interiors: 'Interiors',
  other: 'Other',
};

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

function respond(request: Request, ok: boolean, error?: string, status = ok ? 200 : 400) {
  const wantsJson = request.headers.get('accept')?.includes('application/json');
  if (wantsJson) return Response.json({ ok, error }, { status });
  // No-JS fallback: redirect to thank-you page, or back to the form.
  return new Response(null, { status: 303, headers: { Location: ok ? '/thank-you' : '/contact?error=1' } });
}

async function verifyTurnstile(token: string | null, ip: string | null) {
  if (!env.TURNSTILE_SECRET_KEY) return true;
  if (!token) return false;
  const body = new FormData();
  body.append('secret', env.TURNSTILE_SECRET_KEY);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  const data = (await res.json()) as { success: boolean };
  return data.success;
}

async function sendEmail(e: Enquiry) {
  if (!env.RESEND_API_KEY || !env.ENQUIRY_TO_EMAIL) return false;
  const rows = [
    ['Project type', TYPE_LABELS[e.projectType] ?? e.projectType],
    ['Suburb', e.suburb],
    ['Budget', e.budget],
    ['Stage', e.stage],
    ['Name', e.name],
    ['Phone', e.phone],
    ['Email', e.email],
    ['Message', e.message],
    ['Submitted from', e.page],
  ].filter(([, v]) => v);

  const html = `<h2>New website enquiry</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escape(v).replace(/\n/g, '<br>')}</td></tr>`)
    .join('')}</table>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.ENQUIRY_FROM_EMAIL || 'Website <onboarding@resend.dev>',
      to: env.ENQUIRY_TO_EMAIL.split(',').map((s) => s.trim()),
      reply_to: e.email,
      subject: `New enquiry: ${TYPE_LABELS[e.projectType] ?? 'Project'} in ${e.suburb} (${e.name})`,
      html,
    }),
  });
  if (!res.ok) console.error('Resend error', res.status, await res.text());
  return res.ok;
}

async function sendToHubspot(e: Enquiry, request: Request) {
  if (!env.HUBSPOT_PORTAL_ID || !env.HUBSPOT_FORM_GUID) return false;
  const [firstname, ...rest] = e.name.split(' ');
  const fields = [
    { name: 'firstname', value: firstname },
    { name: 'lastname', value: rest.join(' ') },
    { name: 'email', value: e.email },
    { name: 'phone', value: e.phone },
    { name: 'city', value: e.suburb },
    {
      name: 'message',
      value: [
        `Project: ${TYPE_LABELS[e.projectType] ?? e.projectType}`,
        `Budget: ${e.budget || '-'}`,
        `Stage: ${e.stage || '-'}`,
        e.message,
      ].join('\n'),
    },
  ];
  const res = await fetch(
    `https://api.hsforms.com/submissions/v3/integration/submit/${env.HUBSPOT_PORTAL_ID}/${env.HUBSPOT_FORM_GUID}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fields,
        context: { pageUri: new URL(e.page || '/', request.url).toString(), pageName: 'Website enquiry' },
      }),
    }
  );
  if (!res.ok) console.error('HubSpot error', res.status, await res.text());
  return res.ok;
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return respond(request, false, 'Invalid submission.');
  }

  // Honeypot: bots fill hidden fields. Pretend success so they move on.
  if (String(form.get('company_website') ?? '').trim()) return respond(request, true);

  const e = Object.fromEntries(
    FIELDS.map((k) => [k, String(form.get(k) ?? '').trim().slice(0, k === 'message' ? 3000 : 200)])
  ) as Enquiry;

  if (!e.projectType || !e.suburb || !e.name || !e.phone || !e.email) {
    return respond(request, false, 'Please complete all required fields.');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.email)) {
    return respond(request, false, 'Please enter a valid email address.');
  }

  let ip: string | null = null;
  try {
    ip = clientAddress;
  } catch {
    /* not available in every environment */
  }
  if (!(await verifyTurnstile(form.get('cf-turnstile-response') as string | null, ip))) {
    return respond(request, false, 'Spam check failed.');
  }

  const [emailed, crm] = await Promise.all([sendEmail(e), sendToHubspot(e, request)]);

  if (!emailed && !crm) {
    const configured = env.RESEND_API_KEY || env.HUBSPOT_PORTAL_ID;
    if (configured) return respond(request, false, 'We couldn’t send your enquiry.', 502);
    // Nothing configured yet (local development): log it so the flow can be tested.
    console.log('[enquiry] No delivery configured — received:', e);
  }

  return respond(request, true);
};
