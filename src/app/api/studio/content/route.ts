
import { NextRequest, NextResponse } from 'next/server';
import { requireOwner } from '@/auth';
import {
  readContent,
  publishContent,
} from '@/lib/github-content';
import {
  projectsSchema,
  notesSchema,
  publishSchema,
} from '@/lib/content-schema';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const paths = {
  projects: 'src/data/published-projects.json',
  notes: 'src/data/published-notes.json',
} as const;

const SITE_ORIGIN =
  'https://uravi-portfolio.vercel.app';

function reply(data: unknown, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: {
      'Cache-Control': 'no-store, private',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

export async function GET(request: NextRequest) {
  try {
    if (!(await requireOwner())) {
      return reply({ error: 'Unauthorized' }, 401);
    }

    const collection =
      request.nextUrl.searchParams.get('collection');

    if (
      collection !== 'projects' &&
      collection !== 'notes'
    ) {
      return reply({ error: 'Invalid collection' }, 400);
    }

    const content = await readContent(paths[collection]);

    return reply(content);
  } catch {
    return reply(
      { error: 'Unable to load content' },
      503
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!(await requireOwner())) {
      return reply({ error: 'Unauthorized' }, 401);
    }

    if (
      request.headers.get('origin') !== SITE_ORIGIN
    ) {
      return reply({ error: 'Invalid origin' }, 403);
    }

    if (
      !request.headers.get('content-type')
        ?.startsWith('application/json')
    ) {
      return reply(
        { error: 'Unsupported content type' },
        415
      );
    }

    if (
      Number(request.headers.get('content-length') || 0)
        > 600000
    ) {
      return reply({ error: 'Request too large' }, 413);
    }

    const raw = await request.text();

    if (Buffer.byteLength(raw) > 600000) {
      return reply({ error: 'Request too large' }, 413);
    }

    let body: unknown;

    try {
      body = JSON.parse(raw);
    } catch {
      return reply({ error: 'Invalid JSON' }, 400);
    }

    const parsed = publishSchema.safeParse(body);

    if (!parsed.success) {
      return reply(
        { error: 'Invalid publishing request' },
        400
      );
    }

    const {
      collection,
      expectedSha,
      data,
    } = parsed.data;

    const schema = collection === 'projects'
      ? projectsSchema
      : notesSchema;

    const validated = schema.safeParse(data);

    if (!validated.success) {
      return reply({
        error: 'Content validation failed',
        issues: validated.error.issues.map(issue => ({
          path: issue.path.join('.'),
          message: issue.message,
        })),
      }, 400);
    }

    const result = await publishContent(
      paths[collection],
      validated.data,
      expectedSha
    );

    if (result.conflict) {
      return reply({
        error: 'Content changed. Reload before publishing.',
      }, 409);
    }

    return reply({
      success: true,
      commit: result.commit,
      url: result.url,
      sha: result.sha,
      deployment: 'pending',
    });
  } catch {
    return reply(
      { error: 'Publishing failed' },
      503
    );
  }
}
