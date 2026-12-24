
'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import {
  archive,
  featuredProjects
} from '@/data/archive';

import styles from './ArchiveV2.module.css';

/* =========================================
   PROJECT ILLUSTRATIONS
   ========================================= */

export function Art({ id }: { id: string }) {
  if (id === 'community-portal') {
    return (
      <div className={`${styles.art} ${styles.botArt}`}>
        <div className={styles.artHeader}>
          <span>COMMUNITY PORTAL</span>
          <span>SYSTEM / 01</span>
        </div>

        <div className={styles.botVisual}>
          <div className={styles.miniPhone}>
            <div className={styles.miniPhoneHeader}>
              <span>CP</span>
              Community Portal
            </div>

            <div className={styles.miniBubble}>
              Welcome, Alex!
            </div>

            <div className={styles.miniUserBubble}>
              My progress
            </div>

            <div className={styles.miniBubble}>
              Your journey, your pace.
            </div>

            <div className={styles.miniMenu}>
              <span>Dashboard</span>
              <span>Reading</span>
              <span>Attendance</span>
              <span>Privacy</span>
            </div>
          </div>

          <div
            className={styles.connector}
            aria-hidden="true"
          >
            <span />
            <span>↔</span>
            <span />
          </div>

          <div className={styles.miniBackend}>
            <span>APPLICATION LAYER</span>

            <div>Telegram API</div>
            <span aria-hidden="true">↓</span>

            <div>Apps Script</div>
            <span aria-hidden="true">↓</span>

            <div>Google Sheets</div>
          </div>
        </div>

        <div className={styles.artFooter}>
          <span>Fictional interface</span>
          <span>JavaScript / API / Data</span>
        </div>
      </div>
    );
  }

  if (id === 'undefined-thread') {
    return (
      <div
        className={`${styles.art} ${styles.threadArt}`}
      >
        <div className={styles.artHeader}>
          <span>ELECTRONIC LITERATURE</span>
          <span>2026</span>
        </div>

        <svg
          viewBox="0 0 600 350"
          preserveAspectRatio="xMidYMid slice"
          className={styles.threadLines}
          aria-hidden="true"
        >
          <path
            d="M-20 180 C150 -100 500 450 350 80
               S40 20 170 230 S500 -30 650 180"
            fill="none"
            stroke="#a52838"
            strokeWidth="1.3"
          />

          <path
            d="M-20 50 C200 400 350 -100 650 300"
            fill="none"
            stroke="#a52838"
            strokeWidth="0.7"
          />
        </svg>

        <div className={styles.threadTitle}>
          <span>FEBRUARY — BEYOND</span>

          <strong>
            an undefined
            <em>thread.</em>
          </strong>

          <small>
            Not every connection is visible.
          </small>
        </div>

        <div className={styles.artFooter}>
          <span>Identity / Choice / Connection</span>
          <span>Twine</span>
        </div>
      </div>
    );
  }

  if (id === 'digital-investigations') {
    return (
      <div
        className={`${styles.art} ${styles.forensicArt}`}
      >
        <div className={styles.artHeader}>
          <span>DIGITAL INVESTIGATIONS</span>
          <span>DFIR-010</span>
        </div>

        <div className={styles.forensicVisual}>
          <div className={styles.terminalWindow}>
            <div className={styles.windowHeader}>
              <span />
              <span />
              <span />
              <small>PowerShell</small>
            </div>

            <div className={styles.terminalContent}>
              <p>PS &gt; Get-FileHash</p>
              <p>Algorithm: SHA256</p>
              <p>Source: [DEMO HASH A]</p>
              <p>Copy: [DEMO HASH A]</p>

              <strong>✓ CONTENT MATCH</strong>
            </div>
          </div>

          <div className={styles.evidenceTags}>
            <span>01 / Metadata</span>
            <span>02 / History</span>
            <span>03 / Integrity</span>
            <span>04 / Timeline</span>
          </div>
        </div>

        <div className={styles.artFooter}>
          <span>Illustrative evidence</span>
          <span>Controlled laboratory</span>
        </div>
      </div>
    );
  }

  if (id === 'windows-pki') {
    return (
      <div
        className={`${styles.art} ${styles.pkiArt}`}
      >
        <div className={styles.artHeader}>
          <span>PUBLIC KEY INFRASTRUCTURE</span>
          <span>TRUST / 04</span>
        </div>

        <div className={styles.certificateVisual}>
          <div className={styles.certificateIcon}>
            <svg
              viewBox="0 0 80 80"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="19"
                y="10"
                width="42"
                height="53"
                rx="4"
                stroke="currentColor"
                strokeWidth="1.5"
              />

              <path
                d="M29 23H51M29 31H51M29 39H43"
                stroke="currentColor"
                strokeWidth="1.5"
              />

              <circle
                cx="53"
                cy="57"
                r="12"
                fill="#dce5dc"
                stroke="currentColor"
                strokeWidth="1.5"
              />

              <path
                d="M47 57L51 61L59 53"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </div>

          <div className={styles.trustChain}>
            <span>Certificate authority</span>
            <span aria-hidden="true">↓</span>
            <span>Server certificate</span>
            <span aria-hidden="true">↓</span>
            <span>Client validation</span>
          </div>
        </div>

        <div className={styles.artFooter}>
          <span>Identity / Encryption / Trust</span>
          <span>TLS</span>
        </div>
      </div>
    );
  }

  if (id === 'network-analysis') {
    const protocols = [
      { name: 'TCP', value: 70.33 },
      { name: 'UDP', value: 23.67 },
      { name: 'ICMP', value: 6 }
    ];

    return (
      <div
        className={`${styles.art} ${styles.networkArt}`}
      >
        <div className={styles.artHeader}>
          <span>NETWORK BEHAVIOR</span>
          <span>CYBR 223</span>
        </div>

        <div className={styles.networkVisual}>
          <div className={styles.networkTotal}>
            <strong>300</strong>
            <span>TRAFFIC RECORDS</span>
          </div>

          <div className={styles.protocols}>
            {protocols.map(protocol => (
              <div
                className={styles.protocol}
                key={protocol.name}
              >
                <div>
                  <span>{protocol.name}</span>
                  <span>{protocol.value}%</span>
                </div>

                <div className={styles.track}>
                  <span
                    style={{
                      width: `${protocol.value}%`
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.artFooter}>
          <span>Coursework dataset</span>
          <span>Protocol distribution</span>
        </div>
      </div>
    );
  }

  if (id === 'ai-model-evaluation') {
    return (
      <div
        className={`${styles.art} ${styles.aiArt}`}
      >
        <div className={styles.artHeader}>
          <span>AI MODEL EVALUATION</span>
          <span>ANALYSIS / 06</span>
        </div>

        <div className={styles.aiVisual}>
          <div className={styles.aiResponse}>
            <span>FICTIONAL RESPONSE</span>

            <div />
            <div />
            <div />
            <div />
          </div>

          <div className={styles.aiCriteria}>
            <div>
              <span>Instruction adherence</span>
              <strong>×</strong>
            </div>

            <div>
              <span>Technical accuracy</span>
              <strong>×</strong>
            </div>

            <div>
              <span>Language clarity</span>
              <strong>✓</strong>
            </div>
          </div>
        </div>

        <div className={styles.artFooter}>
          <span>Independent illustration</span>
          <span>Evaluate / Interpret</span>
        </div>
      </div>
    );
  }

  if (id === 'hueman-gallery') {
    return (
      <div
        className={`${styles.art} ${styles.huemanArt}`}
      >
        <Image
          src="/identity/camera.webp"
          alt=""
          fill
          sizes="(max-width: 760px) 100vw, 40vw"
          className={styles.huemanImage}
        />

        <div className={styles.huemanOverlay} />

        <div className={styles.artHeader}>
          <span>THE HUMAN EXPERIENCE</span>
          <span>ONGOING</span>
        </div>

        <div className={styles.huemanTitle}>
          <span>MIXOFUS</span>

          <strong>
            hu<em>e</em>man.
          </strong>

          <small>
            There is always a human behind it.
          </small>
        </div>

        <div className={styles.artFooter}>
          <span>Photography / Storytelling</span>
          <span>Creative technology</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.art} ${styles.genericArt}`}>
      <div className={styles.artHeader}>
        <span>PROJECT ARCHIVE</span>
        <span>UP</span>
      </div>

      <div className={styles.archiveSymbol}>
        UP.
      </div>

      <div className={styles.artFooter}>
        <span>Independent exploration</span>
      </div>
    </div>
  );
}

/* =========================================
   ARCHIVE CONFIGURATION
   ========================================= */

const categories = [
  'All',
  'Security',
  'Technology',
  'Creative',
  'Photography'
] as const;

type Category = typeof categories[number];

type ArchiveView = 'grid' | 'index';

type ArchiveProps = {
  featured?: boolean;
};

/* =========================================
   MAIN ARCHIVE
   ========================================= */

export default function ArchiveV2({
  featured = false
}: ArchiveProps) {
  const [category, setCategory] =
    useState<Category>('All');

  const [view, setView] =
    useState<ArchiveView>('grid');

  const [query, setQuery] = useState('');

  const projects = useMemo(() => {
    const source = featured
      ? featuredProjects
      : archive;

    const normalizedQuery =
      query.trim().toLowerCase();

    return source.filter(project => {
      const matchesCategory =
        featured ||
        category === 'All' ||
        project.kind === category;

      const searchableText = [
        project.title,
        project.subtitle,
        project.summary,
        project.detail,
        project.kind,
        project.tools,
        project.role,
        project.status,
        ...project.technical.map(
          item => item.name
        )
      ]
        .join(' ')
        .toLowerCase();

      const matchesQuery =
        featured ||
        searchableText.includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [featured, category, query]);

  function resetFilters() {
    setCategory('All');
    setQuery('');
  }

  return (
    <section
      className={`${styles.archive} ${
        featured ? styles.featured : ''
      }`}
      aria-label={
        featured ? 'Selected work' : 'Project archive'
      }
    >
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>
            {featured
              ? '01 / SELECTED WORK'
              : 'THE WORK ARCHIVE'}
          </p>

          <h2>
            {featured
              ? 'Things I’ve been building.'
              : 'An archive of exploration.'}
          </h2>

          <p className={styles.description}>
            {featured
              ? 'A few projects that reflect how I think, what I question and what I enjoy creating.'
              : 'Independent projects, technical investigations, creative experiments and experiences that have shaped how I approach technology.'}
          </p>
        </div>

        {featured && (
          <Link
            href="/work"
            className={styles.allWork}
          >
            View the entire archive
            <span aria-hidden="true">↗</span>
          </Link>
        )}
      </header>

      {!featured && (
        <div className={styles.controls}>
          <div className={styles.toolbar}>
            <div className={styles.search}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="10.5"
                  cy="10.5"
                  r="6.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />

                <path
                  d="M15.5 15.5L21 21"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>

              <input
                type="search"
                aria-label="Search projects"
                placeholder="Search projects or technologies..."
                value={query}
                onChange={event =>
                  setQuery(event.target.value)
                }
              />

              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                >
                  ×
                </button>
              )}
            </div>

            <div
              className={styles.viewToggle}
              aria-label="Archive view"
            >
              <button
                type="button"
                aria-pressed={view === 'grid'}
                onClick={() => setView('grid')}
              >
                <span aria-hidden="true">▦</span>
                Grid
              </button>

              <button
                type="button"
                aria-pressed={view === 'index'}
                onClick={() => setView('index')}
              >
                <span aria-hidden="true">☰</span>
                Index
              </button>
            </div>
          </div>

          <div className={styles.filters}>
            {categories.map(item => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item}

                <span>
                  {item === 'All'
                    ? archive.length
                    : archive.filter(
                        project =>
                          project.kind === item
                      ).length}
                </span>
              </button>
            ))}
          </div>

          <div className={styles.resultCount}>
            <span aria-live="polite">
              {projects.length}
              {' '}
              {projects.length === 1
                ? 'project'
                : 'projects'}
            </span>

            {(query || category !== 'All') && (
              <button
                type="button"
                onClick={resetFilters}
              >
                Reset filters
              </button>
            )}
          </div>
        </div>
      )}

      {projects.length === 0 ? (
        <div className={styles.empty}>
          <h3>Nothing quite like that.</h3>

          <p>
            Try another keyword or explore
            a different category.
          </p>

          <button
            type="button"
            onClick={resetFilters}
          >
            View all projects
          </button>
        </div>
      ) : featured || view === 'grid' ? (
        <div className={styles.grid}>
          {projects.map(project => (
            <Link
              href={`/projects/${project.id}`}
              key={project.id}
              className={styles.project}
            >
              <Art id={project.id} />

              <div className={styles.projectBody}>
                <div className={styles.projectMeta}>
                  <span>{project.kind}</span>
                  <span>{project.date}</span>
                </div>

                <p className={styles.subtitle}>
                  {project.subtitle}
                </p>

                <h3 className={styles.projectTitle}>
                  {project.title}
                </h3>

                <p className={styles.projectSummary}>
                  {project.summary}
                </p>

                <div className={styles.projectBottom}>
                  <span className={styles.status}>
                    {project.status}
                  </span>

                  <span className={styles.caseStudy}>
                    Case study
                    <span aria-hidden="true">↗</span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className={styles.index}>
          <div
            className={styles.indexHeader}
            aria-hidden="true"
          >
            <span>NO.</span>
            <span>PROJECT</span>
            <span>DISCIPLINE</span>
            <span>STATUS</span>
            <span />
          </div>

          {projects.map(project => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className={styles.indexRow}
            >
              <span className={styles.indexNumber}>
                {String(
                  archive.findIndex(
                    item => item.id === project.id
                  ) + 1
                ).padStart(2, '0')}
              </span>

              <div className={styles.indexTitle}>
                <h3>{project.title}</h3>
                <p>{project.subtitle}</p>
              </div>

              <span className={styles.indexCategory}>
                {project.kind}
              </span>

              <span className={styles.indexStatus}>
                {project.status}
              </span>

              <span
                className={styles.indexArrow}
                aria-hidden="true"
              >
                ↗
              </span>
            </Link>
          ))}
        </div>
      )}

      {featured && (
        <div className={styles.featuredFooter}>
          <span>
            A selection from an ongoing archive.
          </span>

          <Link href="/work">
            All {archive.length} projects 
          </Link>
        </div>
      )}
    </section>
  );
}
