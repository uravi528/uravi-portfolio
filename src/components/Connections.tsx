
'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './Connections.module.css';

const nodes = [
  {
    name: 'Automation',
    theme: 'Technology that serves people.',
    id: 'community-portal',
    x: 22,
    y: 22,
  },
  {
    name: 'Digital trust',
    theme: 'Understanding identity and trust.',
    id: 'windows-pki',
    x: 78,
    y: 22,
  },
  {
    name: 'Investigations',
    theme: 'Finding meaning in digital evidence.',
    id: 'digital-investigations',
    x: 12,
    y: 53,
  },
  {
    name: 'AI',
    theme: 'Questioning intelligent systems.',
    id: 'ai-model-evaluation',
    x: 88,
    y: 53,
  },
  {
    name: 'Storytelling',
    theme: 'Technology as a form of expression.',
    id: 'undefined-thread',
    x: 22,
    y: 83,
  },
  {
    name: 'Photography',
    theme: 'Seeing beyond the obvious.',
    id: 'hueman-gallery',
    x: 78,
    y: 83,
  },
  {
    name: 'Networks',
    theme: 'Understanding how systems connect.',
    id: 'network-analysis',
    x: 50,
    y: 10,
  },
];

export default function Connections() {
  const [active, setActive] = useState(0);
  const [isolated, setIsolated] = useState<string[]>([]);

  const selected = nodes[active];
  const disconnected = isolated.includes(selected.id);

  function toggleNode(id: string) {
    setIsolated(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    );
  }

  return (
    <section
      className={styles.section}
      aria-labelledby="connections-heading"
    >
      <header className={styles.header}>
        <h2 id="connections-heading">
          Nothing exists in <em>isolation.</em>
        </h2>

        <p>
          Different interests. Different projects.
          Connected by curiosity.
        </p>
      </header>

      <div className={styles.map}>
        <svg
          viewBox="0 0 1000 600"
          preserveAspectRatio="none"
          className={styles.lines}
          aria-hidden="true"
        >
          {nodes.map((node, index) => {
            const offline = isolated.includes(node.id);

            const path = `M500 300 Q${node.x * 10} 300 ${node.x * 10} ${node.y * 6}`;

            return (
              <g key={node.id}>
                <path
                  d={path}
                  className={[
                    styles.connection,
                    offline ? styles.disconnected : '',
                    active === index ? styles.active : '',
                  ].join(' ')}
                />

                {!offline && (
                  <path
                    d={path}
                    className={styles.signal}
                    style={{
                      animationDelay: `${index * -.7}s`,
                    }}
                  />
                )}
              </g>
            );
          })}
        </svg>

        <div className={styles.center}>
          <span>Curiosity</span>
          <small>UP.</small>
        </div>

        {nodes.map((node, index) => (
          <button
            key={node.id}
            type="button"
            className={[
              styles.node,
              active === index ? styles.selected : '',
              isolated.includes(node.id)
                ? styles.offline
                : '',
            ].join(' ')}
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
            }}
            aria-pressed={active === index}
            aria-label={`${node.name}, ${
              isolated.includes(node.id)
                ? 'disconnected'
                : 'connected'
            }`}
            onClick={() => setActive(index)}
          >
            <span className={styles.dot} />
            {node.name}
          </button>
        ))}
      </div>

      <div className={styles.details}>
        <div aria-live="polite">
          <small>
            {disconnected ? 'Disconnected' : 'Connected'}
          </small>

          <h3>{selected.name}</h3>

          <p>{selected.theme}</p>

          <Link href={`/projects/${selected.id}`}>
            Explore project
          </Link>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            onClick={() => toggleNode(selected.id)}
          >
            {disconnected
              ? 'Reconnect node'
              : 'Isolate node'}
          </button>

          <button
            type="button"
            disabled={isolated.length === 0}
            onClick={() => setIsolated([])}
          >
            Restore all connections
          </button>

          <small aria-live="polite">
            {nodes.length - isolated.length} of {nodes.length}
            {' '}connections active
          </small>
        </div>
      </div>
    </section>
  );
}
