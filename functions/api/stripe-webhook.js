// CLOUDFLARE ENV VARS REQUIRED:
// STRIPE_WEBHOOK_SECRET - the endpoint's signing secret, from Stripe Dashboard > Webhooks
// RESEND_API_KEY - for notification emails
//
// Every request must carry a valid Stripe-Signature header. Without
// STRIPE_WEBHOOK_SECRET set, every request is refused and nothing is sent.

const TOLERANCE_SECONDS = 300;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// Stripe signs `${timestamp}.${rawBody}` with HMAC-SHA256 and sends
// "t=<timestamp>,v1=<hex signature>[,v1=...]" in the Stripe-Signature header.
async function verifyStripeSignature(rawBody, header, secret) {
  if (!header || !secret) return false;

  let timestamp = null;
  const signatures = [];
  for (const part of header.split(',')) {
    const [key, value] = part.split('=');
    if (key === 't') timestamp = value;
    if (key === 'v1' && value) signatures.push(value);
  }
  if (!timestamp || signatures.length === 0) return false;

  const age = Math.abs(Date.now() / 1000 - Number(timestamp));
  if (!Number.isFinite(age) || age > TOLERANCE_SECONDS) return false;

  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const mac = await crypto.subtle.sign('HMAC', key, encoder.encode(`${timestamp}.${rawBody}`));
  const expected = [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, '0')).join('');

  return signatures.some((sig) => timingSafeEqual(sig, expected));
}

export async function onRequestPost(context) {
  const body = await context.request.text();
  const sig = context.request.headers.get('stripe-signature');

  const verified = await verifyStripeSignature(body, sig, context.env.STRIPE_WEBHOOK_SECRET);
  if (!verified) {
    return new Response(JSON.stringify({ error: 'Invalid signature' }), { status: 400 });
  }

  try {
    const event = JSON.parse(body);

    if (
      event.type === 'checkout.session.completed' ||
      event.type === 'payment_link.completed'
    ) {
      const session = event.data.object;
      const customerEmail = session.customer_details?.email;
      const customerName = session.customer_details?.name;
      const productName = 'ReturnDesk Beta';

      if (customerEmail && context.env.RESEND_API_KEY) {
        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${context.env.RESEND_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: 'C4 Studios Payments <caleb@c4studios.com.au>',
            to: 'caleb@c4studios.com.au',
            subject: `New ${productName} subscriber: ${String(customerEmail).replace(/[\r\n]/g, ' ')}`,
            html: `
              <p><strong>New payment received</strong></p>
              <p>Product: ${productName}</p>
              <p>Customer: ${escapeHtml(customerName || 'Unknown')}</p>
              <p>Email: ${escapeHtml(customerEmail)}</p>
              <p>Event: ${escapeHtml(event.type)}</p>
            `,
          }),
        });
      }
    }

    return new Response(JSON.stringify({ received: true }), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Webhook error' }), { status: 400 });
  }
}
