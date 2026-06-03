/**
 * POST /api/lead  —  Stubbed lead-capture endpoint (Cloudflare Pages Function).
 *
 * The implant-pricing-guide form posts here. This is a STUB: it validates the
 * payload and returns success without persisting anywhere. To go live, forward
 * `lead` to your CRM / email tool (Resend, HubSpot, a D1 insert, etc.) where the
 * TODO is marked below.
 *
 * Runs on Cloudflare Pages automatically. Locally, exercise it with:
 *   npm run build && npm run pages:dev
 */
export async function onRequestPost({ request }) {
  let lead;
  try {
    const ct = request.headers.get('content-type') || '';
    if (ct.includes('application/json')) {
      lead = await request.json();
    } else {
      const form = await request.formData();
      lead = Object.fromEntries(form.entries());
    }
  } catch {
    return json({ ok: false, error: 'Could not parse request body.' }, 400);
  }

  const email = (lead.email || '').trim();
  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return json({ ok: false, error: 'A valid email is required.' }, 422);
  }

  // TODO: wire to CRM / email service. For now we just acknowledge.
  // e.g. await sendGuideEmail(env, { name: lead.name, email, office: lead.office });

  return json({
    ok: true,
    message: "Thanks! Your implant pricing guide is on its way.",
    received: { name: lead.name || null, email, office: lead.office || null },
  });
}

// Anything other than POST → 405.
export async function onRequest({ request }) {
  if (request.method === 'POST') return onRequestPost({ request });
  return json({ ok: false, error: 'Method not allowed. Use POST.' }, 405);
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
}
