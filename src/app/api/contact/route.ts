
import { NextResponse } from 'next/server';
import { z } from 'zod';

export const runtime = 'nodejs';

const schema = z.object({
  name: z.string().trim().min(1).max(100),

  email: z.string().trim().email().max(254),

  category: z.enum([
    'Career opportunity',
    'Collaboration',
    'Project inquiry',
    'Research and technology',
    'Creative work',
    'Just saying hello',
    'Other',
  ]),

  subject: z.string().trim().min(1).max(150)
    .refine(value => !/[\r\n]/.test(value)),

  message: z.string().trim().min(10).max(3000),

  website: z.string().max(200).optional(),
}).strict();

function reply(
  success: boolean,
  status: number,
  message: string
) {
  return NextResponse.json(
    { success, message },
    {
      status,
      headers: {
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    }
  );
}

export async function POST(request: Request) {
  try {
    const origin = request.headers.get('origin');

    const allowedOrigin =
      'https://uravi-portfolio.vercel.app';

    if (origin !== allowedOrigin) {
      return reply(false, 403, 'Request not allowed.');
    }

    const contentType =
      request.headers.get('content-type') ?? '';

    if (!contentType.includes('application/json')) {
      return reply(false, 415, 'Invalid content type.');
    }

    const length = Number(
      request.headers.get('content-length') ?? 0
    );

    if (length > 20000) {
      return reply(false, 413, 'Message is too large.');
    }

    const raw = await request.text();

    if (new TextEncoder().encode(raw).length > 20000) {
      return reply(false, 413, 'Message is too large.');
    }

    let body: unknown;

    try {
      body = JSON.parse(raw);
    } catch {
      return reply(false, 400, 'Invalid request.');
    }

    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return reply(false, 400, 'Invalid form details.');
    }

    const data = parsed.data;

    if (data.website?.trim()) {
      return reply(false, 400, 'Invalid submission.');
    }

    const key = process.env.RESEND_API_KEY;
    const from = process.env.CONTACT_FROM;
    const to = process.env.CONTACT_TO;

    if (!key || !from || !to) {
      return reply(
        false,
        503,
        'Contact service is unavailable.'
      );
    }

    const response = await fetch(
      'https://api.resend.com/emails',
      {
        method: 'POST',

        headers: {
          Authorization: `Bearer ${key}`,
          'Content-Type': 'application/json',
        },

        body: JSON.stringify({
          from,
          to: [to],
          reply_to: data.email,

          subject: `[Portfolio] ${data.subject}`,

          text: [
            'New portfolio inquiry',
            '',
            `Name: ${data.name}`,
            `Email: ${data.email}`,
            `Category: ${data.category}`,
            '',
            data.message,
          ].join('\n'),
        }),

        signal: AbortSignal.timeout(10000),
      }
    );

    if (response.status === 429) {
      return reply(
        false,
        429,
        'Please try again later.'
      );
    }

    if (!response.ok) {
      return reply(
        false,
        502,
        'Email could not be submitted.'
      );
    }

    const result = await response.json();

    if (!result.id) {
      return reply(
        false,
        502,
        'Email submission could not be confirmed.'
      );
    }

    return reply(
      true,
      200,
      'Message accepted for delivery.'
    );

  } catch {
    return reply(
      false,
      500,
      'Unable to submit your message.'
    );
  }
}
