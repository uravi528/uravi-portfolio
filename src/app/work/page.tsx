
import type { Metadata } from 'next';
import ArchiveV2 from '@/components/ArchiveV2';

export const metadata: Metadata = {
  title: 'Work | Uravi Patel',
  description:
    'An evolving archive of cybersecurity investigations, independent development, creative technology, AI evaluation and photography.',
};

export default function WorkPage() {
  return (
    <main
      id="main-content"
      className="work-page"
      style={{
        width: '100%',
        maxWidth: '1280px',
        margin: '0 auto',
        padding: 'clamp(35px, 6vw, 85px) clamp(20px, 5vw, 65px)',
      }}
    >
      <ArchiveV2 />

      <footer
        style={{
          marginTop: '65px',
          paddingTop: '25px',
          borderTop: '1px solid currentColor',
          fontSize: '12px',
          lineHeight: 1.8,
          opacity: 0.75,
        }}
      >
        <p>
          This archive is never quite finished.
        </p>

        <p>
          Some projects are complete, some are evolving,
          and others are simply the result of a question
          I wanted to explore.
        </p>
      </footer>
    </main>
  );
}
