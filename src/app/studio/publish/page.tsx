
import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireOwner } from '@/auth';
import StudioContentEditor from '@/components/StudioContentEditor';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Publishing | Private Studio',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function PublishingPage() {
  const session = await requireOwner();

  if (!session) {
    redirect('/studio');
  }

  return (
    <main
      style={{
        maxWidth: 1440,
        margin: '0 auto',
        padding: '32px 20px',
      }}
    >
      <Link
        href="/studio"
        style={{
          display: 'inline-block',
          marginBottom: 24,
        }}
      >
        ← Return to Studio
      </Link>

      <StudioContentEditor />
    </main>
  );
}
