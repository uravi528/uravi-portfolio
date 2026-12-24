
'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'framer-motion';
import styles from './notes.module.css';

type Note = {
  id: string;
  title: string;
  category: string;
  format: string;
  date: string;
  summary: string;
  tags: string[];
  sections: {
    title: string;
    text: string;
    code?: string;
  }[];
  takeaway: string;
  related?: string;
  references?: {
    title: string;
    url: string;
  }[];
};

const notes: Note[] = [
  {
    id: '001',
    title: 'What a file leaves behind.',
    category: 'Cybersecurity',
    format: 'Lab notes',
    date: 'December 2026',
    summary:
      'A file is more than its visible contents. What can its surrounding artifacts tell us, and where should an investigation stop drawing conclusions?',
    tags: [
      'Digital forensics',
      'SHA-256',
      'PowerShell',
      'Evidence',
    ],
    sections: [
      {
        title: 'The question',
        text:
          'I wanted to understand how ordinary system activity could become useful evidence. Rather than starting with a specialized forensic application, I explored the information already available through the operating system.',
      },
      {
        title: 'The experiment',
        text:
          'In a controlled local file-transfer exercise, I examined command history, file timestamps, network connections and file integrity. Each artifact offered a different perspective on the same activity.',
        code: `Get-FileHash ".\\Downloads\\Retrieved.txt" -Algorithm SHA256

Get-History

Get-NetTCPConnection -LocalPort 8765`,
      },
      {
        title: 'What surprised me',
        text:
          'A matching hash answers a very specific question about file contents. It does not tell me who transferred the file, why they transferred it or whether the activity was authorized. Those questions require additional evidence.',
      },
      {
        title: 'Where this goes next',
        text:
          'I want to explore how investigators preserve artifacts, establish timelines and communicate uncertainty without losing the meaning of their findings.',
      },
    ],
    takeaway:
      'Evidence becomes more meaningful when its limitations are understood.',
    related: '/projects/digital-investigations',
    references: [
      {
        title: 'NIST — Guide to Integrating Forensic Techniques into Incident Response',
        url: 'https://csrc.nist.gov/pubs/sp/800/86/final',
      },
      {
        title: 'Microsoft — Get-FileHash',
        url: 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-filehash',
      },
    ],
  },
  {
    id: '002',
    title: 'Why does encryption need trust?',
    category: 'Cybersecurity',
    format: 'Technical exploration',
    date: 'December 2026',
    summary:
      'HTTPS is often described as a secure connection. Configuring certificates made me question what that actually means.',
    tags: [
      'PKI',
      'HTTPS',
      'Identity',
      'Infrastructure',
    ],
    sections: [
      {
        title: 'Beyond the padlock',
        text:
          'It is easy to associate HTTPS with safety. But an encrypted connection and a trustworthy identity are not exactly the same thing.',
      },
      {
        title: 'Learning through configuration',
        text:
          'Working with IIS, self-signed certificates and HTTPS bindings helped me understand how a server presents its identity and how a client evaluates that identity.',
      },
      {
        title: 'A distinction worth remembering',
        text:
          'A certificate can support authentication of a server. It does not guarantee that the website is harmless or that the organization operating it deserves my trust.',
      },
      {
        title: 'The bigger question',
        text:
          'This experience made me more interested in identity management and the systems that determine who or what is trusted.',
      },
    ],
    takeaway:
      'Trust is something a system must establish, not something encryption automatically provides.',
    related: '/projects/windows-pki',
    references: [
      {
        title: 'RFC 8446 — The TLS 1.3 Protocol',
        url: 'https://www.rfc-editor.org/rfc/rfc8446',
      },
    ],
  },
  {
    id: '003',
    title: 'Can a system define who you are?',
    category: 'Creative technology',
    format: 'Reflection',
    date: 'December 2026',
    summary:
      'An interactive story became a way to explore the relationship between identity, choice and the systems that interpret our behavior.',
    tags: [
      'Electronic literature',
      'Identity',
      'Human interaction',
      'Twine',
    ],
    sections: [
      {
        title: 'Where the thought began',
        text:
          'While developing an undefined thread, I became interested in the contradiction between not wanting to define something and creating a system that gradually defines the reader.',
      },
      {
        title: 'The invisible connection',
        text:
          'The red thread represents a connection that may not be immediately visible. Its significance develops as the reader moves through the experience.',
      },
      {
        title: 'Technology as expression',
        text:
          'Disappearing choices, unexpected transitions and changing interfaces allowed the system itself to become part of the narrative rather than simply displaying it.',
      },
      {
        title: 'A question beyond the story',
        text:
          'What happens when the systems we interact with begin interpreting us through our choices? How much of that interpretation actually represents who we are?',
      },
    ],
    takeaway:
      'Technology can be a medium for asking questions, not just answering them.',
    related: '/projects/undefined-thread',
  },
  {
    id: '004',
    title: 'Building for people, not features.',
    category: 'Technology',
    format: 'Development reflection',
    date: 'December 2026',
    summary:
      'Developing a community application taught me that a technically functional feature is not necessarily a useful one.',
    tags: [
      'Accessibility',
      'Automation',
      'Human-centered design',
      'Development',
    ],
    sections: [
      {
        title: 'The original problem',
        text:
          'Information already existed in spreadsheets, but accessing it was not always convenient for the people who needed it. I wanted to make that experience simpler.',
      },
      {
        title: 'When the project grew',
        text:
          'The application expanded from its original purpose into reminders, individual goals and additional tools. I enjoyed discovering what was possible, but that did not mean every feature was necessary.',
      },
      {
        title: 'A different perspective',
        text:
          'As the developer, I understood how everything worked. Someone opening the application for the first time did not share that understanding. Documentation and introduction became part of the experience.',
      },
      {
        title: 'What I would change',
        text:
          'I would spend more time understanding existing user routines, sketching workflows and testing a smaller initial version before expanding its functionality.',
      },
    ],
    takeaway:
      'A feature has value when it serves a person, not simply because it exists.',
    related: '/projects/community-portal',
  },
  {
    id: '005',
    title: 'Knowing when not to draw a conclusion.',
    category: 'Cybersecurity',
    format: 'Research reflection',
    date: 'December 2026',
    summary:
      'A network analysis project reminded me that interpreting data responsibly sometimes means acknowledging what it cannot tell us.',
    tags: [
      'Networking',
      'Data analysis',
      'Research',
      'Critical thinking',
    ],
    sections: [
      {
        title: 'Working with observations',
        text:
          'My network behavior project combined live connectivity diagnostics with a separate supplied dataset of 300 traffic records.',
      },
      {
        title: 'What the numbers showed',
        text:
          'TCP represented 211 records, UDP represented 71 and ICMP represented 18. The dataset also showed changes in recorded byte volume across time intervals.',
      },
      {
        title: 'What the numbers did not show',
        text:
          'Protocol counts alone could not establish which applications generated the traffic. Changes in recorded volume did not independently prove congestion or malicious activity.',
      },
    ],
    takeaway:
      'The strength of a conclusion should never exceed the strength of its evidence.',
    related: '/projects/network-analysis',
  },
];

const researchQueue = [
  {
    title: 'How do everyday devices become attack surfaces?',
    category: 'Hardware security',
    question:
      'What trust assumptions do we make when connecting chargers, cables and accessories?',
  },
  {
    title: 'How do attackers manipulate AI systems?',
    category: 'AI security',
    question:
      'How do prompt injection and untrusted inputs affect the behavior of AI-powered applications?',
  },
  {
    title: 'What does realistic SOC training look like?',
    category: 'Security operations',
    question:
      'How can controlled simulations help develop alert triage and investigation skills?',
  },
  {
    title: 'What can I build with a home network?',
    category: 'Infrastructure',
    question:
      'How can switches, isolated networks and virtual machines support a safe learning environment?',
  },
  {
    title: 'What does a photograph reveal beyond its image?',
    category: 'Digital forensics',
    question:
      'How can image metadata support investigations, and what privacy concerns does it introduce?',
  },
  {
    title: 'How much of our digital footprint is intentional?',
    category: 'Privacy',
    question:
      'What information do ordinary online activities expose, and how can people manage that exposure?',
  },
  {
    title: 'What happens when a system fails?',
    category: 'Resilience',
    question:
      'How do backup strategies and hot, warm and cold recovery sites support continuity?',
  },
  {
    title: 'How can technology make information more accessible?',
    category: 'Human-centered design',
    question:
      'How can interfaces reduce friction without compromising privacy or user autonomy?',
  },
  {
    title: 'How do VPNs and network isolation actually work?',
    category: 'Networking',
    question:
      'How can controlled networking experiments explain routing, tunneling and trust boundaries?',
  },
  {
    title: 'What makes an investigation useful to another person?',
    category: 'Digital investigations',
    question:
      'How can technical findings be communicated clearly to a nontechnical audience?',
  },
  {
    title: 'What can authorized security testing teach me?',
    category: 'Security research',
    question:
      'How can isolated labs and explicitly authorized environments support responsible experimentation?',
  },
];

const categories = [
  'All notes',
  'Cybersecurity',
  'Technology',
  'Creative technology',
];

function readingTime(note: Note) {
  const content = [
    note.summary,
    note.takeaway,
    ...note.sections.map(
      section => section.title + ' ' + section.text
    ),
  ].join(' ');

  return Math.max(
    1,
    Math.ceil(content.split(/\s+/).length / 200)
  );
}

function NoteIllustration({ id }: { id: string }) {
  const reduced = useReducedMotion();

  return (
    <div className={styles.illustration} aria-hidden="true">
      <svg viewBox="0 0 340 180" fill="none">
        {id === '001' && (
          <>
            <rect
              x="25"
              y="25"
              width="105"
              height="130"
              rx="3"
              stroke="currentColor"
            />

            {[52, 70, 88, 106, 124].map(y => (
              <path
                key={y}
                d={`M42 ${y} H110`}
                stroke="currentColor"
                opacity=".4"
              />
            ))}

            <motion.path
              d="M130 90 H190"
              stroke="#a51e35"
              strokeDasharray="4 4"
              initial={{ pathLength: reduced ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: reduced ? 0 : 1 }}
            />

            <rect
              x="190"
              y="55"
              width="125"
              height="70"
              rx="3"
              stroke="currentColor"
            />

            <text
              x="252"
              y="83"
              textAnchor="middle"
              fill="currentColor"
              fontSize="12"
            >
              SHA-256
            </text>

            <text
              x="252"
              y="103"
              textAnchor="middle"
              fill="#a51e35"
              fontSize="10"
            >
              FILE INTEGRITY
            </text>
          </>
        )}

        {id === '002' && (
          <>
            {[45, 170, 295].map((x, index) => (
              <g key={x}>
                <circle
                  cx={x}
                  cy="85"
                  r="32"
                  stroke="currentColor"
                />

                <text
                  x={x}
                  y="89"
                  textAnchor="middle"
                  fill="currentColor"
                  fontSize="10"
                >
                  {['CA', 'SERVER', 'CLIENT'][index]}
                </text>
              </g>
            ))}

            <motion.path
              d="M77 85 H138 M202 85 H263"
              stroke="#a51e35"
              strokeWidth="2"
              initial={{ pathLength: reduced ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: reduced ? 0 : 1 }}
            />

            <text
              x="170"
              y="145"
              textAnchor="middle"
              fill="currentColor"
              fontSize="10"
            >
              ESTABLISHING TRUST
            </text>
          </>
        )}

        {id === '003' && (
          <>
            <motion.path
              d="M-10 90 C90 -20 100 190 170 90 S250 -10 350 90"
              stroke="#a51e35"
              strokeWidth="1.8"
              initial={{ pathLength: reduced ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: reduced ? 0 : 2 }}
            />

            <rect
              x="132"
              y="25"
              width="76"
              height="130"
              stroke="currentColor"
            />

            <rect
              x="141"
              y="34"
              width="58"
              height="112"
              stroke="currentColor"
              opacity=".4"
            />

            <text
              x="170"
              y="85"
              textAnchor="middle"
              fill="currentColor"
              fontSize="12"
            >
              YOU
            </text>

            <text
              x="170"
              y="104"
              textAnchor="middle"
              fill="#a51e35"
              fontSize="11"
            >
              ?
            </text>
          </>
        )}

        {id === '004' && (
          <>
            <circle
              cx="170"
              cy="90"
              r="34"
              stroke="#a51e35"
            />

            <text
              x="170"
              y="94"
              textAnchor="middle"
              fill="currentColor"
              fontSize="12"
            >
              PEOPLE
            </text>

            {[
              { x: 48, y: 35, label: 'ACCESS' },
              { x: 292, y: 35, label: 'TRUST' },
              { x: 48, y: 145, label: 'CHOICE' },
              { x: 292, y: 145, label: 'PURPOSE' },
            ].map(node => (
              <g key={node.label}>
                <path
                  d={`M170 90 L${node.x} ${node.y}`}
                  stroke="currentColor"
                  opacity=".35"
                />

                <rect
                  x={node.x - 37}
                  y={node.y - 14}
                  width="74"
                  height="28"
                  fill="var(--note-paper)"
                  stroke="currentColor"
                />

                <text
                  x={node.x}
                  y={node.y + 4}
                  textAnchor="middle"
                  fill="currentColor"
                  fontSize="9"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </>
        )}

        {id === '005' && (
          <>
            {[
              { label: 'TCP', value: 211 },
              { label: 'UDP', value: 71 },
              { label: 'ICMP', value: 18 },
            ].map((bar, index) => (
              <g key={bar.label}>
                <text
                  x="15"
                  y={42 + index * 50}
                  fill="currentColor"
                  fontSize="11"
                >
                  {bar.label}
                </text>

                <motion.rect
                  x="70"
                  y={25 + index * 50}
                  height="25"
                  fill={index === 0 ? '#a51e35' : 'currentColor'}
                  opacity={index === 0 ? 1 : 0.35}
                  initial={{
                    width: reduced ? bar.value : 0,
                  }}
                  animate={{ width: bar.value }}
                  transition={{
                    duration: reduced ? 0 : 0.8,
                  }}
                />

                <text
                  x={80 + bar.value}
                  y={42 + index * 50}
                  fill="currentColor"
                  fontSize="10"
                >
                  {bar.value}
                </text>
              </g>
            ))}
          </>
        )}
      </svg>

      <span>FIELD ILLUSTRATION / {id}</span>
    </div>
  );
}

export default function NotesPage() {
  const [category, setCategory] = useState('All notes');
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);
  const [view, setView] = useState<'journal' | 'research'>(
    'journal'
  );

  const reduced = useReducedMotion();

  const filtered = useMemo(() => {
    const query = search.toLowerCase().trim();

    return notes.filter(note => {
      const categoryMatches =
        category === 'All notes' ||
        note.category === category;

      const searchable = [
        note.title,
        note.summary,
        note.category,
        note.format,
        ...note.tags,
        ...note.sections.map(section => section.text),
      ]
        .join(' ')
        .toLowerCase();

      return categoryMatches && searchable.includes(query);
    });
  }, [category, search]);

  const filteredResearch = useMemo(() => {
    const query = search.toLowerCase().trim();

    return researchQueue.filter(item =>
      [item.title, item.category, item.question]
        .join(' ')
        .toLowerCase()
        .includes(query)
    );
  }, [search]);

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>
            UP / FIELD NOTES / ONGOING
          </span>

          <h1>
            Things I&apos;m still
            <em> figuring out.</em>
          </h1>

          <p>
            A collection of questions, discoveries,
            experiments and thoughts that stayed with me.
            Not everything begins with an answer.
          </p>
        </div>

        <div
          className={styles.heroArtwork}
          aria-hidden="true"
        >
          <svg viewBox="0 0 240 240" fill="none">
            {[25, 45, 65, 85, 105].map(radius => (
              <circle
                key={radius}
                cx="120"
                cy="120"
                r={radius}
                stroke="currentColor"
                opacity=".15"
              />
            ))}

            <motion.path
              d="M20 170 C40 10 200 230 220 60"
              stroke="#a51e35"
              strokeWidth="1.5"
              initial={{ pathLength: reduced ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: reduced ? 0 : 2 }}
            />

            <text
              x="120"
              y="132"
              textAnchor="middle"
              fill="currentColor"
              fontFamily="Georgia"
              fontSize="60"
              fontStyle="italic"
            >
              ?
            </text>
          </svg>

          <span>THE ART OF ASKING QUESTIONS.</span>
        </div>
      </header>

      <div className={styles.journalBar}>
        <div>
          <span>THE JOURNAL</span>
          <strong>{notes.length} entries</strong>
        </div>

        <div>
          <span>RESEARCH QUEUE</span>
          <strong>{researchQueue.length} questions</strong>
        </div>

        <div>
          <span>STATUS</span>
          <strong>Always evolving</strong>
        </div>
      </div>

      <section
        className={styles.controls}
        aria-label="Journal controls"
      >
        <div className={styles.controlRow}>
          <div className={styles.viewToggle}>
            <button
              type="button"
              aria-pressed={view === 'journal'}
              onClick={() => setView('journal')}
            >
              Journal
            </button>

            <button
              type="button"
              aria-pressed={view === 'research'}
              onClick={() => setView('research')}
            >
              Research queue
            </button>
          </div>

          <input
            type="search"
            aria-label="Search field notes"
            placeholder="Find a thought..."
            value={search}
            onChange={event =>
              setSearch(event.target.value)
            }
            className={styles.search}
          />
        </div>

        {view === 'journal' && (
          <div
            className={styles.filters}
            aria-label="Filter notes by category"
          >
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
        )}
      </section>

      {view === 'journal' ? (
        <section className={styles.journal}>
          <div className={styles.sectionHeader}>
            <h2>From my notebook.</h2>

            <span aria-live="polite">
              {filtered.length} entries
            </span>
          </div>

          {filtered.length === 0 && (
            <div className={styles.empty}>
              <h3>No notes found.</h3>
              <p>Try a different search or category.</p>

              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setCategory('All notes');
                }}
              >
                Clear filters
              </button>
            </div>
          )}

          <div className={styles.entries}>
            {filtered.map(note => {
              const isOpen = expanded === note.id;

              return (
                <article
                  key={note.id}
                  className={styles.entry}
                >
                  <div className={styles.entryTop}>
                    <div className={styles.entryContent}>
                      <div className={styles.entryMeta}>
                        <span>NOTE / {note.id}</span>
                        <span>{note.date}</span>
                        <span>
                          {readingTime(note)} min read
                        </span>
                      </div>

                      <p className={styles.entryFormat}>
                        {note.category} / {note.format}
                      </p>

                      <h3>{note.title}</h3>

                      <p className={styles.summary}>
                        {note.summary}
                      </p>

                      <div className={styles.tags}>
                        {note.tags.map(tag => (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => {
                              setCategory('All notes');
                              setSearch(tag);
                            }}
                          >
                            {tag}
                          </button>
                        ))}
                      </div>

                      <button
                        type="button"
                        className={styles.readButton}
                        aria-expanded={isOpen}
                        aria-controls={`note-${note.id}`}
                        onClick={() =>
                          setExpanded(
                            isOpen ? null : note.id
                          )
                        }
                      >
                        {isOpen
                          ? 'Close notebook'
                          : 'Read the entry'}

                        <span aria-hidden="true">
                          {isOpen ? '−' : '↘'}
                        </span>
                      </button>
                    </div>

                    <NoteIllustration id={note.id} />
                  </div>

                  <div id={`note-${note.id}`}>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          className={styles.fullNote}
                          initial={{
                            opacity: reduced ? 1 : 0,
                            height: reduced ? 'auto' : 0,
                          }}
                          animate={{
                            opacity: 1,
                            height: 'auto',
                          }}
                          exit={{
                            opacity: reduced ? 1 : 0,
                            height: reduced ? 'auto' : 0,
                          }}
                          transition={{
                            duration: reduced ? 0 : 0.3,
                          }}
                        >
                          <div className={styles.noteBody}>
                            {note.sections.map(
                              (section, index) => (
                                <section
                                  className={styles.noteSection}
                                  key={section.title}
                                >
                                  <span>
                                    {String(
                                      index + 1
                                    ).padStart(2, '0')}
                                  </span>

                                  <div>
                                    <h4>{section.title}</h4>
                                    <p>{section.text}</p>

                                    {section.code && (
                                      <pre
                                        className={
                                          styles.code
                                        }
                                      >
                                        <code>
                                          {section.code}
                                        </code>
                                      </pre>
                                    )}
                                  </div>
                                </section>
                              )
                            )}

                            <blockquote
                              className={styles.takeaway}
                            >
                              <span>
                                SOMETHING TO REMEMBER
                              </span>
                              <p>{note.takeaway}</p>
                            </blockquote>

                            {note.references && (
                              <div
                                className={styles.references}
                              >
                                <h4>Further reading</h4>

                                {note.references.map(ref => (
                                  <a
                                    key={ref.url}
                                    href={ref.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    {ref.title} ↗
                                  </a>
                                ))}
                              </div>
                            )}

                            {note.related && (
                              <Link
                                href={note.related}
                                className={styles.related}
                              >
                                Explore the related project ↗
                              </Link>
                            )}

                            <p className={styles.signature}>
                              — Uravi
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ) : (
        <section className={styles.research}>
          <div className={styles.sectionHeader}>
            <h2>Questions without answers. Yet.</h2>
            <span aria-live="polite">
              {filteredResearch.length} questions
            </span>
          </div>

          <p className={styles.researchIntro}>
            These are directions I want to explore.
            They represent curiosity, not completed
            research or claims of expertise.
          </p>

          {filteredResearch.length === 0 && (
            <div className={styles.empty}>
              <h3>No matching questions.</h3>

              <button
                type="button"
                onClick={() => setSearch('')}
              >
                Clear search
              </button>
            </div>
          )}

          <div className={styles.researchGrid}>
            {filteredResearch.map((item, index) => (
              <motion.article
                key={item.title}
                className={styles.researchCard}
                initial={{
                  opacity: reduced ? 1 : 0,
                  y: reduced ? 0 : 10,
                }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduced ? 0 : 0.3,
                  delay: reduced ? 0 : index * 0.035,
                }}
              >
                <div className={styles.researchMeta}>
                  <span>
                    Q / {String(
                      researchQueue.indexOf(item) + 1
                    ).padStart(2, '0')}
                  </span>

                  <span>TO EXPLORE</span>
                </div>

                <p className={styles.entryFormat}>
                  {item.category}
                </p>

                <h3>{item.title}</h3>

                <p>{item.question}</p>
              </motion.article>
            ))}
          </div>
        </section>
      )}

      <footer className={styles.footer}>
        <div>
          <span>AN OPEN NOTEBOOK.</span>

          <h2>Curiosity is a work in progress.</h2>

          <p>
            These notes reflect my understanding at the
            time of writing. As I learn more, my
            perspectives may change and rather evolve.
          </p>
        </div>

        <Link href="/contact">
          Share a thought with me ↗
        </Link>
      </footer>
    </main>
  );
}
