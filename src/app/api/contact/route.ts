import { NextResponse } from 'next/server';

/**
 * Stubbed contact endpoint. Validates the payload and returns success.
 *
 * TODO: Integrate a real email / CRM provider here (e.g. Resend, SendGrid,
 * Nodemailer, or a CRM webhook). On success, send a notification to the
 * SmartAura inbox and an auto-reply to the customer. Add spam protection
 * (rate limiting / hCaptcha) before going to production.
 */

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body.' }, { status: 400 });
  }

  const errors: Record<string, string> = {};
  if (!body.name?.trim()) errors.name = 'Name is required.';
  if (!body.email?.trim()) errors.email = 'Email is required.';
  else if (!emailRe.test(body.email)) errors.email = 'A valid email is required.';
  if (!body.message?.trim() || body.message.trim().length < 10)
    errors.message = 'A message of at least 10 characters is required.';

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  // Simulate processing latency so the client shows its loading state.
  await new Promise((resolve) => setTimeout(resolve, 600));

  // TODO: send email / persist to CRM here.
  console.info('[contact] New inquiry received:', {
    name: body.name,
    email: body.email,
    service: body.service ?? '(none)',
  });

  return NextResponse.json({ ok: true, message: 'Thank you — your message has been received.' });
}
