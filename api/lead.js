// Free-resource download form: validates the visitor's name and email, saves the lead,
// and returns the download link. Called by the form on /store/.
//
// Storage: a Supabase table, configured with two environment variables in Vercel:
//   LEADS_SUPABASE_URL  e.g. https://xxxx.supabase.co
//   LEADS_SUPABASE_KEY  a key allowed to insert into the "resource_leads" table
// Without them, preview deployments still hand out the link (for testing) but
// production refuses, so no lead is ever silently lost.

const RESOURCES = {
  'enrolment-roadmap': '/downloads/enrolment-roadmap.pdf',
  // 'email-scripts': '/downloads/email-scripts.pdf',
  // 'lesson-checklist': '/downloads/lesson-checklist.pdf',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  let body = req.body || {};
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }

  const name = String(body.name || '').trim().slice(0, 80);
  const email = String(body.email || '').trim().toLowerCase().slice(0, 160);
  const resource = String(body.resource || '');
  const optin = body.optin === true;
  const url = RESOURCES[resource];

  if (!url) return res.status(400).json({ error: 'That resource is not available yet.' });
  if (!name) return res.status(400).json({ error: 'Please enter your first name.' });
  if (!EMAIL_RE.test(email)) return res.status(400).json({ error: 'Please enter a valid email address.' });

  // Honeypot filled in: a bot. Pretend it worked, store nothing.
  if (body.company) return res.status(200).json({ url });

  const base = process.env.LEADS_SUPABASE_URL;
  const key = process.env.LEADS_SUPABASE_KEY;
  if (!base || !key) {
    if (process.env.VERCEL_ENV === 'production') {
      return res.status(503).json({ error: 'Downloads are being set up.' });
    }
    return res.status(200).json({ url, stored: false });
  }

  try {
    const r = await fetch(`${base}/rest/v1/resource_leads`, {
      method: 'POST',
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        name, email, resource,
        marketing_optin: optin,
        page: String(body.page || '').slice(0, 200),
      }),
    });
    if (!r.ok) throw new Error(`store failed: ${r.status} ${await r.text()}`);
  } catch (e) {
    console.error(e);
    return res.status(502).json({ error: 'We could not save your details.' });
  }

  return res.status(200).json({ url, stored: true });
};
