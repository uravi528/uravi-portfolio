
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { archive } from '@/data/archive';
import styles from './ArchiveV2.module.css';

export function Art({ id }: { id: string }) {
  return (
    <div className={`${styles.art} ${styles[id] || ''}`}>

      {id === 'nyikm-bot' ? (
        <div className={styles.botArt}>
          <div className={styles.artHeader}>
            NYIKM / SYSTEM ARCHITECTURE
          </div>

          <div className={styles.diagram}>
            <div>Telegram Bot API</div>
            <span>↕</span>
            <div>Google Apps Script</div>
            <span>↕</span>
            <div>Google Sheets</div>
          </div>

          <div className={styles.artFooter}>
            AUTOMATION / SYSTEM DESIGN
          </div>
        </div>

      ) : id === 'undefined-thread' ? (
        <div className={styles.threadArt}>
          <svg
            viewBox="0 0 400 260"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <path
              d="M-20 180 C80 -80 300 350 245 70
                 S40 10 130 180 S360 0 420 110"
              stroke="#a52838"
              fill="none"
              strokeWidth="1.5"
            />
            <path
              d="M0 70 C130 240 180 -30 400 210"
              stroke="#a52838"
              fill="none"
              strokeWidth="0.8"
            />
          </svg>

          <div className={styles.threadTitle}>
            <small>AN INTERACTIVE NARRATIVE</small>
            <span>an undefined</span>
            <em>thread.</em>
          </div>
        </div>

      ) : id === 'hueman-gallery' ? (
        <div className={styles.huemanArt}>
          <img
            src="/identity/camera.webp"
            alt="Photography self-portrait"
            loading="lazy"
          />
          <div>HUEMAN / MIXOFUS</div>
        </div>

      ) : id === 'network-analysis' ? (
        <div className={styles.networkArt}>
          <div className={styles.artHeader}>
            NETWORK BEHAVIOR ANALYSIS
          </div>

          <small>300 records / protocol distribution</small>

          {[
            { name: 'TCP', value: 70.33 },
            { name: 'UDP', value: 23.67 },
            { name: 'ICMP', value: 6 }
          ].map(({ name, value }) => (
            <div className={styles.protocol} key={name}>
              <div>
                <span>{name}</span>
                <span>{value}%</span>
              </div>

              <div className={styles.track}>
                <i style={{ width: `${value}%` }} />
              </div>
            </div>
          ))}

          <div className={styles.artFooter}>
            TRAFFIC / PATTERNS / ANALYSIS
          </div>
        </div>

      ) : (
        <div className={styles.genericArt}>
          <span>UP / PROJECT ARCHIVE</span>

          <div className={styles.archiveSymbol}>
            {'{ }'}
          </div>

          <small>
            {id.replace(/-/g, ' ').toUpperCase()}
          </small>
        </div>
      )}

      <span className={styles.previewLabel}>
        PROJECT ILLUSTRATION
      </span>
    </div>
  );
}

export function ArchiveV2({
  featured = false
}: {
  featured?: boolean
}) {
  const [view, setView] = useState('Grid');
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const categories = [
    'All',
    ...Array.from(new Set(archive.map(item => item.kind)))
  ];

  const projects = archive.filter(item => {
    const matchesCategory =
      filter === 'All' || item.kind === filter;

    const matchesSearch = [
      item.title,
      item.summary,
      item.kind
    ].join(' ').toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const displayed = featured
    ? projects.slice(0, 4)
    : projects;

  return (
    <section className={styles.archive}>

      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>
            {featured ? 'SELECTED WORK' : 'UP / PROJECT ARCHIVE'}
          </p>

          <h2>
            Things I&apos;ve built,
            <br />
            <em>broken & figured out.</em>
          </h2>

          <p className={styles.description}>
            An ongoing collection of investigations,
            experiments and ideas brought to life.
          </p>
        </div>

        {featured && (
          <Link href="/work" className={styles.allWork}>
            Explore the archive ↗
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
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

            <div className={styles.viewToggle}>
              {['Grid', 'Index'].map(option => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={view === option}
                  onClick={() => setView(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.filters}>
            {categories.map(category => (
              <button
                type="button"
                key={category}
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <p className={styles.resultCount} aria-live="polite">
            {projects.length} PROJECTS FOUND
          </p>

        </div>
      )}

      <div className={
        view === 'Grid' ? styles.grid : styles.index
      }>
        {displayed.map((project, index) => (
          <Link
            href={`/projects/${project.id}`}
            className={styles.project}
            key={project.id}
          >
            {view === 'Grid' && (
              <Art id={project.id} />
            )}

            <div className={styles.projectBody}>

              <div className={styles.projectMeta}>
                <span>
                  {String(index + 1).padStart(2, '0')}
                  {' / '}
                  {project.kind}
                </span>
                <span>{project.date}</span>
              </div>

              <div className={styles.projectTitle}>
                <h3>{project.title}</h3>
                <span aria-hidden="true">↗</span>
              </div>

              <p>{project.summary}</p>

              <span className={styles.caseStudy}>
                View case study
              </span>

            </div>
          </Link>
        ))}
      </div>

      {displayed.length === 0 && (
        <div className={styles.empty}>
          <h3>No matching projects.</h3>
          <button onClick={() => {
            setSearch('');
            setFilter('All');
          }}>
            Reset filters
          </button>
        </div>
      )}

    </section>
  );
}
