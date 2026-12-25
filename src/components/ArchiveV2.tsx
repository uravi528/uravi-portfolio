
'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { CSSProperties } from 'react';

import {
  archive,
  featuredProjects,
} from '@/data/archive';

import styles from './ArchiveV2.module.css';

const captions: Record<string, string> = {
  'community-portal':
    'I turned a spreadsheet into a conversation.',

  'undefined-thread':
    'Are your choices really yours?',

  'digital-investigations':
    'What can a single file tell us?',

  'windows-pki':
    'How do we know who to trust online?',

  'network-analysis':
    'Making sense of what travels across a network.',

  'ai-model-evaluation':
    'Learning to question what AI tells us.',

  'hueman-gallery':
    'Preserving the human experience.',
};

export function Art({ id }: { id: string }) {
  if (id === 'community-portal') {
    return (
      <div className={`${styles.art} ${styles.botArt}`}>
        <div className={styles.sheet}>
          <div className={styles.sheetHeading}>
            Attendance
          </div>

          <div className={styles.sheetGrid}>
            {Array.from({ length: 48 }, (_, i) => (
              <span
                key={i}
                className={
                  i % 7 === 0
                    ? styles.selectedCell
                    : ''
                }
                style={{
                  '--delay': `${i * 35}ms`,
                } as CSSProperties}
              >
                {i < 8
                  ? ['Name','W1','W2','W3','W4','W5','W6','%'][i]
                  : i % 8 === 0
                    ? '•••'
                    : i % 8 === 7
                      ? '—'
                      : i % 3 === 0
                        ? '✓'
                        : ''}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.transfer}>
          {Array.from({ length: 9 }, (_, i) => (
            <i
              key={i}
              style={{
                '--delay': `${i * 180}ms`,
                '--offset': `${(i % 3 - 1) * 24}px`,
              } as CSSProperties}
            />
          ))}
        </div>

        <div className={styles.conversation}>
          <small>Community portal</small>

          <p className={styles.sentMessage}>
            What&apos;s my attendance?
          </p>

          <p className={styles.receivedMessage}>
            Here&apos;s your progress.
          </p>

          <div className={styles.messageProgress}>
            <span />
          </div>

          <p className={styles.receivedMessage}>
            Keep going. You&apos;ve got this!
          </p>
        </div>

        <small className={styles.artNote}>
          Illustrative conversation
        </small>
      </div>
    );
  }

  if (id === 'undefined-thread') {
    return (
      <div className={`${styles.art} ${styles.threadArt}`}>
        <svg
          viewBox="0 0 600 400"
          preserveAspectRatio="xMidYMid slice"
          className={styles.threadLines}
          aria-hidden="true"
        >
          <path
            d="M-40 140 C130 -100 570 430 340 110
               S20 10 160 260 S490 -30 650 200"
          />

          <path
            d="M-30 60 C220 420 350 -100 650 300"
          />

          <path
            d="M-20 330 C150 50 460 430 620 40"
          />
        </svg>

        <div className={styles.threadTitle}>
          an undefined
          <em>thread.</em>
        </div>

        <small className={styles.threadQuestion}>
          Are your choices really yours?
        </small>
      </div>
    );
  }

  if (id === 'digital-investigations') {
    return (
      <div className={`${styles.art} ${styles.forensicArt}`}>
        <svg
          viewBox="0 0 600 400"
          className={styles.evidenceConnections}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M140 130 L420 100 L440 290 L160 280 Z" />
          <path d="M140 130 L440 290" />
        </svg>

        <div className={styles.evidencePhoto}>
          <div className={styles.photoIllustration}>
            <svg
              viewBox="0 0 180 120"
              aria-hidden="true"
            >
              <rect
                width="180"
                height="120"
                fill="#a7b0a2"
              />

              <circle
                cx="135"
                cy="30"
                r="15"
                fill="#ded5ac"
              />

              <path
                d="M0 105 L50 28 L95 100 L130 55 L180 110 V120 H0Z"
                fill="#667b6c"
              />

              <path
                d="M0 120 L65 73 L100 108 L150 80 L180 120Z"
                fill="#354c40"
              />
            </svg>
          </div>

          <small>Exhibit A · Image file</small>
        </div>

        <div className={styles.metadataPaper}>
          <strong>What remains?</strong>
          <span>Creation time</span>
          <span>File metadata</span>
          <span>Command history</span>
        </div>

        <div className={styles.hashPaper}>
          <small>Integrity check</small>
          <span>Source = Copy</span>
          <strong>Hash match</strong>
        </div>

        <div
          className={styles.magnifier}
          aria-hidden="true"
        />

        <small className={styles.artNote}>
          Illustrative investigation board
        </small>
      </div>
    );
  }

  if (id === 'windows-pki') {
    return (
      <div className={`${styles.art} ${styles.pkiArt}`}>
        <div className={styles.browser}>
          <div className={styles.browserBar}>
            <span />
            <span />
            <span />
            <div>https://localhost</div>
          </div>

          <div className={styles.browserContent}>
            <div className={styles.lockGraphic}>
              <svg
                viewBox="0 0 100 100"
                fill="none"
                aria-hidden="true"
              >
                <path
                  className={styles.lockShackle}
                  d="M30 45 V29 A20 20 0 0 1 70 29 V45"
                  stroke="currentColor"
                  strokeWidth="7"
                  strokeLinecap="round"
                />

                <rect
                  x="19"
                  y="43"
                  width="62"
                  height="47"
                  rx="9"
                  fill="currentColor"
                />

                <circle
                  cx="50"
                  cy="62"
                  r="5"
                  fill="#fff"
                />

                <path
                  d="M50 65 V76"
                  stroke="#fff"
                  strokeWidth="4"
                />
              </svg>
            </div>

            <div className={styles.trustStates}>
              <span>Certificate not trusted</span>
              <span>Certificate validated</span>
            </div>
          </div>
        </div>

        <div className={styles.certificatePaper}>
          <small>Digital certificate</small>
          <strong>Identity</strong>
          <span>Issuer · Validity · Public key</span>
          <div className={styles.certificateSeal}>
            ✓
          </div>
        </div>

        <small className={styles.artNote}>
          Illustrative trust validation
        </small>
      </div>
    );
  }

  if (id === 'network-analysis') {
    return (
      <div className={`${styles.art} ${styles.networkArt}`}>
        <svg
          viewBox="0 0 600 400"
          className={styles.networkMap}
          aria-hidden="true"
        >
          {[
            [90, 90],
            [120, 300],
            [300, 55],
            [510, 100],
            [480, 310],
            [300, 350],
          ].map(([x, y], i) => (
            <g key={i}>
              <path
                d={`M300 200 L${x} ${y}`}
                className={styles.networkLine}
              />

              <circle
                cx={x}
                cy={y}
                r="10"
                className={styles.networkNode}
              />

              <circle
                cx={300}
                cy={200}
                r="5"
                className={styles.networkPacket}
                style={{
                  '--dx': `${x - 300}px`,
                  '--dy': `${y - 200}px`,
                  '--delay': `${i * 420}ms`,
                } as CSSProperties}
              />
            </g>
          ))}

          <circle
            cx="300"
            cy="200"
            r="34"
            className={styles.centralNode}
          />
        </svg>

        <div className={styles.networkCount}>
          <strong>300</strong>
          <span>Traffic records</span>
        </div>

        <div className={styles.protocolLegend}>
          <span>TCP 70.33%</span>
          <span>UDP 23.67%</span>
          <span>ICMP 6%</span>
        </div>

        <small className={styles.artNote}>
          Coursework dataset · Illustrative network
        </small>
      </div>
    );
  }

  if (id === 'ai-model-evaluation') {
    return (
      <div className={`${styles.art} ${styles.aiArt}`}>
        <div className={styles.answerPaper}>
          <small>The question</small>

          <p>
            Explain multi-factor authentication
            in one sentence.
          </p>

          <hr />

          <small>The answer</small>

          <p className={styles.wrongAnswer}>
            MFA means using two passwords.
          </p>

          <p>
            This makes your account more secure.
          </p>

          <div className={styles.reviewAnnotation}>
            Two passwords are still one factor.
          </div>

          <div className={styles.reviewCircle} />
        </div>

        <div className={styles.reviewStamp}>
          Needs review
        </div>

        <small className={styles.artNote}>
          Original fictional example
        </small>
      </div>
    );
  }

  if (id === 'hueman-gallery') {
    return (
      <div className={`${styles.art} ${styles.huemanArt}`}>
        <Image
          src="/identity/camera.webp"
          alt=""
          fill
          sizes="(max-width: 760px) 100vw, 60vw"
          className={styles.huemanImage}
        />

        <div className={styles.huemanOverlay} />

        <div className={styles.huemanTitle}>
          <small>MIXOFUS</small>

          <strong>
            hu<em>e</em>man.
          </strong>

          <span>The human experience.</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.art} ${styles.genericArt}`}>
      UP.
    </div>
  );
}

const categories = [
  'All',
  'Security',
  'Technology',
  'Creative',
  'Photography',
] as const;

type Category = typeof categories[number];

export default function ArchiveV2({
  featured = false,
}: {
  featured?: boolean;
}) {
  const [category, setCategory] =
    useState<Category>('All');

  const [query, setQuery] = useState('');

  const [view, setView] =
    useState<'grid' | 'index'>('grid');

  const projects = useMemo(() => {
    if (featured) {
      return featuredProjects.slice(0, 3);
    }

    return archive.filter(project => {
      const matchesCategory =
        category === 'All' ||
        project.kind === category;

      const searchable = [
        project.title,
        project.subtitle,
        project.summary,
        project.kind,
        project.tools,
        ...project.technical.map(item => item.name),
      ].join(' ').toLowerCase();

      return (
        matchesCategory &&
        searchable.includes(
          query.trim().toLowerCase()
        )
      );
    });
  }, [featured, category, query]);

  return (
    <section
      className={`${styles.archive} ${
        featured ? styles.featured : ''
      }`}
      aria-label="Projects"
    >
      <header className={styles.header}>
        <h2>
          Things I&apos;ve been{' '}
          <span>building.</span>
        </h2>

        {featured && (
          <Link
            href="/work"
            className={styles.allWork}
          >
            All projects ({archive.length})
          </Link>
        )}
      </header>

      {!featured && (
        <div className={styles.controls}>
          <div className={styles.toolbar}>
            <input
              type="search"
              aria-label="Search projects"
              placeholder="Find something..."
              value={query}
              onChange={event =>
                setQuery(event.target.value)
              }
            />

            <div className={styles.viewToggle}>
              <button
                type="button"
                aria-pressed={view === 'grid'}
                onClick={() => setView('grid')}
              >
                Gallery
              </button>

              <button
                type="button"
                aria-pressed={view === 'index'}
                onClick={() => setView('index')}
              >
                List
              </button>
            </div>
          </div>

          <div className={styles.filters}>
            {categories.map(item => (
              <button
                type="button"
                key={item}
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <p
            className={styles.resultCount}
            aria-live="polite"
          >
            {projects.length} projects
          </p>
        </div>
      )}

      {projects.length === 0 ? (
        <div className={styles.empty}>
          <h3>No matching projects.</h3>

          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setQuery('');
            }}
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div
          className={
            view === 'index' && !featured
              ? styles.index
              : styles.grid
          }
        >
          {projects.map(project => (
            <Link
              href={`/projects/${project.id}`}
              key={project.id}
              className={styles.project}
              data-project={project.id}
            >
              {(featured || view === 'grid') && (
                <Art id={project.id} />
              )}

              <div className={styles.projectBody}>
                <div className={styles.projectMeta}>
                  <span>{project.kind}</span>
                  <span>{project.date}</span>
                </div>

                <h3 className={styles.projectTitle}>
                  {project.title}
                </h3>

                <p className={styles.projectSummary}>
                  {captions[project.id] ||
                    project.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
