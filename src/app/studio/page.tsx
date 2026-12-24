
import type { Metadata } from 'next';
import Link from 'next/link';
import { Github, LockKeyhole } from 'lucide-react';
import { requireOwner, signIn, signOut } from '@/auth';
import StudioWorkspace from '@/components/StudioWorkspace';
import styles from './studio.module.css';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Private Studio | Uravi Patel',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function StudioPage() {
  const session = await requireOwner();

  if (!session) {
    return (
      <main className={styles.loginPage}>
        <div className={styles.loginCard}>
          <Link href="/" className={styles.brand}>
            UP / STUDIO
          </Link>

          <div className={styles.lock}>
            <LockKeyhole size={30} />
          </div>

          <span className={styles.eyebrow}>
            PRIVATE WORKSPACE
          </span>

          <h1>Behind the archive.</h1>

          <p>
            A personal space for unfinished ideas,
            ongoing experiments, reflections
            and everything in between.
          </p>

          <form
            action={async () => {
              'use server';

              await signIn('github', {
                redirectTo: '/studio',
              });
            }}
          >
            <button
              type="submit"
              className={styles.loginButton}
            >
              <Github size={20} />
              Continue with GitHub
            </button>
          </form>

          <small>
            Access is restricted to the
            authorized portfolio owner.
          </small>

          <Link
            href="/"
            className={styles.backLink}
          >
            Return to portfolio
          </Link>
        </div>
      </main>
    );
  }

  return (
    <StudioWorkspace
      ownerName={session.user?.name || 'Uravi'}
      ownerImage={session.user?.image || null}
      logoutAction={async () => {
        'use server';

        await signOut({
          redirectTo: '/studio',
        });
      }}
    />
  );
}
