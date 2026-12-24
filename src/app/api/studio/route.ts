
import { NextResponse } from 'next/server';
import { requireOwner } from '@/auth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function response(data: unknown, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: {
      'Cache-Control': 'no-store, private',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

export async function GET() {
  try {
    const session = await requireOwner();

    if (!session) {
      return response(
        { error: 'Unauthorized' },
        401
      );
    }

    return response({
      authenticated: true,
      owner: {
        name: session.user?.name || 'Uravi',
        image: session.user?.image || null,
      },
      workspace: {
        repository: 'uravi528/uravi-portfolio',
        branch: 'main',
        storage: 'repository',
        journalStorage: 'local',
      },
    });
  } catch {
    return response(
      { error: 'Studio temporarily unavailable' },
      503
    );
  }
}
