
'use client';

import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'framer-motion';
import styles from './ProjectEvidence.module.css';

type EvidenceItem = {
  title: string;
  type: string;
  description: string;
  observation: string;
  limitation: string;
  image?: string;
  code?: string;
};

type EvidenceCollection = {
  theme: string;
  label: string;
  title: string;
  introduction: string;
  items: EvidenceItem[];
  metrics?: { value: string; label: string }[];
};

const collections: Record<string, EvidenceCollection> = {
  'community-portal': {
    theme: 'engineering',
    label: 'ENGINEERING RECORD',
    title: 'A system beyond my screen.',
    introduction:
      'A collection of development decisions, operational observations and lessons from maintaining a real community application.',
    metrics: [
      { value: '1,039', label: 'Seven-day executions' },
      { value: '14', label: 'Configured triggers' },
      { value: '16.84%', label: 'Reported error rate' },
      { value: '3', label: 'OAuth scopes requested' },
    ],
    items: [
      {
        title: 'Getting time right',
        type: 'SOURCE CODE',
        description:
          'Reminder preferences needed to be translated from human-readable AM/PM values into execution hours.',
        observation:
          'The function normalizes stored time values and handles midnight and noon separately.',
        limitation:
          'Hour matching alone does not guarantee exact delivery times or correct timezone handling.',
        image: '/projects/community-portal/reminder-logic.webp',
        code: `// Selected scheduling logic
let stored24 = storedHour;

if (isPM && storedHour !== 12)
  stored24 = storedHour + 12;

if (isAM && storedHour === 12)
  stored24 = 0;

return stored24 === currentHour;`,
      },
      {
        title: 'From spreadsheet to application',
        type: 'PROJECT STRUCTURE',
        description:
          'The application was built around an existing spreadsheet rather than introducing another database.',
        observation:
          'Google Apps Script provides the connection between stored information, application logic and the messaging interface.',
        limitation:
          'Fixed spreadsheet structures introduce maintenance dependencies as the application grows.',
        image: '/projects/community-portal/project-ownership.webp',
      },
      {
        title: 'Observing the system',
        type: 'DEPLOYMENT TELEMETRY',
        description:
          'The deployment dashboard provides a view of script executions and reported errors.',
        observation:
          'A December 2026 snapshot recorded 1,039 executions over seven days with a 16.84% reported error rate.',
        limitation:
          'Executions are not unique users, successful interactions or a measure of adoption.',
        image: '/projects/community-portal/deployment-metrics.webp',
      },
      {
        title: 'Running without me',
        type: 'SCHEDULED AUTOMATION',
        description:
          'Time-based triggers support reminders, summaries and administrative reports.',
        observation:
          'The captured configuration contains 14 triggers, with different reported execution error rates.',
        limitation:
          'Configured triggers are not necessarily healthy. Failed executions require further investigation.',
        image: '/projects/community-portal/scheduled-triggers.webp',
      },
      {
        title: 'Questioning permissions',
        type: 'SECURITY REVIEW',
        description:
          'The application requests authorization to communicate with external services and interact with spreadsheets.',
        observation:
          'The spreadsheet permission is broad, making least privilege an important consideration.',
        limitation:
          'An OAuth scope inventory is not a complete security assessment.',
        image: '/projects/community-portal/oauth-scopes.webp',
      },
    ],
  },

  'undefined-thread': {
    theme: 'notebook',
    label: 'CREATIVE DEVELOPMENT NOTEBOOK',
    title: 'Before the reader ever enters.',
    introduction:
      'Fragments of a creative process in which narrative, visual language and interactive behavior gradually became interconnected.',
    items: [
      {
        title: 'Mapping the invisible',
        type: 'NARRATIVE ARCHITECTURE',
        description:
          'The story developed through interconnected passages rather than a single linear sequence.',
        observation:
          'The Twine passage map reveals alternate paths, interruptions, consequences and returning connections.',
        limitation:
          'A passage map describes structure, but cannot fully communicate the emotional experience of reading.',
        image: '/projects/undefined-thread/story-map.webp',
      },
      {
        title: 'Giving the story a language',
        type: 'VISUAL DEVELOPMENT',
        description:
          'A restrained palette of paper, ink and red became part of the narrative itself.',
        observation:
          'Custom CSS variables establish a consistent visual system throughout the experience.',
        limitation:
          'Visual consistency does not independently establish readability or accessibility.',
        image: '/projects/undefined-thread/story-css.webp',
        code: `:root {
  --paper: #f4efe6;
  --paper-light: #fffdf7;
  --ink: #292521;
  --muted: #81766c;
  --red: #a51e35;
  --red-light: #ed8994;
  --line: #cbbeb0;
}`,
      },
      {
        title: 'Making the story respond',
        type: 'INTERACTION DEVELOPMENT',
        description:
          'JavaScript extends the narrative beyond static passages and conventional choices.',
        observation:
          'The source includes SugarCube state access, SVG support and a reduced-motion preference check.',
        limitation:
          'The presence of a reduced-motion check does not prove every interaction is accessible.',
        image: '/projects/undefined-thread/story-js.webp',
        code: `const V = () => State.variables;

const NS =
  "http://www.w3.org/2000/svg";

const reduced = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);`,
      },
      {
        title: 'The space between choices',
        type: 'PASSAGE DEVELOPMENT',
        description:
          'Individual passages combine narrative fragments with conditional and interactive behavior.',
        observation:
          'The passage editor connects writing with the technical implementation of the story.',
        limitation:
          'A single passage represents only one fragment of the complete narrative.',
        image: '/projects/undefined-thread/story-passage.webp',
      },
    ],
  },

  'digital-investigations': {
    theme: 'investigation',
    label: 'DIGITAL EVIDENCE RECORD',
    title: 'Every artifact tells part of the story.',
    introduction:
      'An annotated reconstruction of evidence examined during controlled forensic exercises. Commands are representative of the lab workflow.',
    items: [
      {
        title: 'Recovering the command history',
        type: 'ARTIFACT 01',
        description:
          'PowerShell command history provides a record of commands entered during the simulated investigation.',
        observation:
          'Command history can support reconstruction of file retrieval and verification activity.',
        limitation:
          'A recorded command does not independently establish successful execution or identify the human operator.',
        code: `Get-History |
  Format-Table Id, CommandLine -Wrap

Get-Content (
  Get-PSReadLineOption
).HistorySavePath`,
      },
      {
        title: 'Establishing file integrity',
        type: 'ARTIFACT 02',
        description:
          'SHA-256 hashes allow comparison of retrieved files with their expected contents.',
        observation:
          'Matching digests provide strong evidence that compared file contents are identical.',
        limitation:
          'A hash does not establish intent, authorship or the complete history of a file.',
        code: `Get-FileHash `
          + `".\\Downloads\\Retrieved.txt" `
          + `-Algorithm SHA256`,
      },
      {
        title: 'Following the connection',
        type: 'ARTIFACT 03',
        description:
          'A controlled local HTTP transfer provides a setting for examining network connection metadata.',
        observation:
          'Local and remote addresses, connection state and process identifiers provide additional investigative context.',
        limitation:
          'Connection metadata does not reveal the complete transferred content.',
        code: `Get-NetTCPConnection -LocalPort 8765 |
  Format-Table LocalAddress,
    LocalPort, RemoteAddress,
    State, OwningProcess`,
      },
      {
        title: 'Reconstructing the timeline',
        type: 'ARTIFACT 04',
        description:
          'File creation, modification and access timestamps contribute to a timeline of activity.',
        observation:
          'Timestamps become more useful when correlated with command history and other artifacts.',
        limitation:
          'Timestamps can change and must not be treated as independently conclusive evidence.',
        code: `Get-Item ".\\Downloads\\Retrieved.txt" |
  Format-List Name, Length,
    CreationTime, LastWriteTime,
    LastAccessTime`,
      },
    ],
  },

  'windows-pki': {
    theme: 'trust',
    label: 'CONFIGURATION RECORD',
    title: 'How trust becomes technical.',
    introduction:
      'A walkthrough of certificate configuration and HTTPS concepts explored in a controlled lab environment.',
    items: [
      {
        title: 'Preparing the environment',
        type: 'SERVER CONFIGURATION',
        description:
          'The web server environment provides the foundation for configuring HTTPS.',
        observation:
          'Service availability and port conflicts must be considered before certificate binding.',
        limitation:
          'A functioning local web server is not equivalent to a hardened production deployment.',
        image: '/projects/windows-pki/server-configuration.webp',
      },
      {
        title: 'Creating the certificate',
        type: 'IDENTITY',
        description:
          'A self-signed certificate provides a controlled way to explore certificate-based server identity.',
        observation:
          'Certificate creation and certificate trust are separate concepts.',
        limitation:
          'A self-signed certificate is not automatically trusted by a client.',
        image: '/projects/windows-pki/certificate-creation.webp',
      },
      {
        title: 'Binding HTTPS',
        type: 'ENCRYPTED TRANSPORT',
        description:
          'HTTPS configuration associates a certificate with a web server binding.',
        observation:
          'Port 443 is the conventional HTTPS service port.',
        limitation:
          'Encryption alone does not establish that a server or its content is trustworthy.',
        image: '/projects/windows-pki/https-binding.webp',
      },
      {
        title: 'Understanding validation',
        type: 'TRUST VERIFICATION',
        description:
          'The client must evaluate the certificate and its trust relationship.',
        observation:
          'Certificate identity, validity and trust anchors influence validation.',
        limitation:
          'This educational walkthrough is not a live certificate validation tool.',
        image: '/projects/windows-pki/browser-validation.webp',
      },
    ],
  },

  'network-analysis': {
    theme: 'analytics',
    label: 'NETWORK OBSERVATION RECORD',
    title: 'Finding meaning in the numbers.',
    introduction:
      'Evidence and observations from a network behavior analysis project using diagnostic utilities and a supplied dataset.',
    metrics: [
      { value: '300', label: 'Dataset records' },
      { value: '211', label: 'TCP records' },
      { value: '71', label: 'UDP records' },
      { value: '18', label: 'ICMP records' },
    ],
    items: [
      {
        title: 'Understanding the environment',
        type: 'NETWORK CONFIGURATION',
        description:
          'Network configuration information establishes the context for connectivity testing.',
        observation:
          'Local configuration helps identify interfaces, addressing and gateway information.',
        limitation:
          'Configuration alone does not describe actual traffic behavior.',
        image: '/projects/network-analysis/network-configuration.webp',
        code: 'ipconfig /all',
      },
      {
        title: 'Testing reachability',
        type: 'CONNECTIVITY',
        description:
          'Ping and traceroute provide different perspectives on network reachability.',
        observation:
          'Intermediate timeouts do not necessarily indicate an unreachable destination.',
        limitation:
          'These utilities do not provide a complete packet-level investigation.',
        image: '/projects/network-analysis/connectivity.webp',
        code: `ping 8.8.8.8
tracert -4 8.8.8.8`,
      },
      {
        title: 'Comparing protocols',
        type: 'DATASET ANALYSIS',
        description:
          'The supplied dataset was grouped by protocol to understand its composition.',
        observation:
          'TCP accounts for 70.33%, UDP 23.67% and ICMP 6% of the 300 records.',
        limitation:
          'Protocol distribution alone cannot establish application identity or malicious activity.',
        image: '/projects/network-analysis/protocol-distribution.webp',
      },
      {
        title: 'Observing changes over time',
        type: 'TRAFFIC VOLUME',
        description:
          'Traffic volume was compared across time intervals.',
        observation:
          'Differences in recorded byte volume reveal variation within the dataset.',
        limitation:
          'The dataset does not establish actual link utilization or the cause of traffic changes.',
        image: '/projects/network-analysis/traffic-volume.webp',
      },
    ],
  },

  'ai-model-evaluation': {
    theme: 'evaluation',
    label: 'INDEPENDENT EVALUATION RECORD',
    title: 'Looking beyond a convincing answer.',
    introduction:
      'Original educational examples illustrating evaluation concepts without exposing confidential workplace materials.',
    items: [
      {
        title: 'Following instructions',
        type: 'EVALUATION CRITERION',
        description:
          'A response can sound convincing while failing a specific instruction.',
        observation:
          'A request for exactly one sentence can be evaluated separately from factual correctness.',
        limitation:
          'This fictional example is not an internal workplace task.',
        code: `Example instruction:
Explain MFA in exactly one sentence.

Example response:
MFA uses two passwords.
It makes your account more secure.

Instruction adherence: FAIL`,
      },
      {
        title: 'Checking factual accuracy',
        type: 'EVALUATION CRITERION',
        description:
          'Technical accuracy requires more than fluent language.',
        observation:
          'Two passwords represent the same authentication factor, rather than multifactor authentication.',
        limitation:
          'A single example does not establish overall model performance.',
        code: `Knowledge factor:
Something you know.

Possession factor:
Something you have.

Inherence factor:
Something you are.`,
      },
      {
        title: 'Separating clarity from correctness',
        type: 'EVALUATION CRITERION',
        description:
          'Clarity and factual accuracy should be considered independently.',
        observation:
          'An answer can be easy to understand while still containing incorrect information.',
        limitation:
          'These criteria are educational examples, not a reproduction of proprietary evaluation rubrics.',
      },
    ],
  },

  'hueman-gallery': {
    theme: 'photography',
    label: 'VISUAL DEVELOPMENT RECORD',
    title: 'There is always a human behind it.',
    introduction:
      'An evolving collection of photography, visual storytelling and the technology that supports the experience.',
    items: [
      {
        title: 'The photographer',
        type: 'VISUAL IDENTITY',
        description:
          'Photography offers another way of observing people, details and experiences.',
        observation:
          'The visual identity connects creative work with the broader portfolio.',
        limitation:
          'Private client photographs are not included without appropriate permission.',
        image: '/identity/camera.webp',
      },
      {
        title: 'Building a visual home',
        type: 'PLATFORM DEVELOPMENT',
        description:
          'HUEMAN brings photography and digital experiences together through a dedicated platform.',
        observation:
          'The public website provides a separate space for exploring the photography work.',
        limitation:
          'Planned platform features should not be interpreted as verified production functionality.',
        image: '/hueman.webp',
      },
    ],
  },
};

function EvidenceImage({
  src,
  title,
  onExpand,
}: {
  src: string;
  title: string;
  onExpand: () => void;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={styles.pendingImage}>
        <span>VISUAL RECORD</span>
        <p>Screenshot not yet available.</p>
        <small>
          The technical annotation remains available below.
        </small>
      </div>
    );
  }

  return (
    <button
      type="button"
      className={styles.imageButton}
      onClick={onExpand}
      aria-label={`Expand screenshot: ${title}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={`Development evidence: ${title}`}
        loading="lazy"
        onError={() => setFailed(true)}
      />

      <span className={styles.expandLabel}>
        Inspect image ↗
      </span>
    </button>
  );
}

function EvidenceLightbox({
  src,
  title,
  onClose,
}: {
  src: string;
  title: string;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousFocus =
      document.activeElement as HTMLElement | null;

    dialog?.showModal();

    return () => {
      dialog?.close();
      previousFocus?.focus();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={styles.lightbox}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className={styles.lightboxContent}>
        <div className={styles.lightboxHeader}>
          <h3>{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close screenshot"
            autoFocus
          >
            Close ×
          </button>
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={title} />
      </div>
    </dialog>
  );
}

function EvidenceDecoration({
  theme,
}: {
  theme: string;
}) {
  const reduced = useReducedMotion();

  if (theme === 'notebook') {
    return (
      <svg
        className={styles.decoration}
        viewBox="0 0 1000 500"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <motion.path
          d="M-50 80 C180 -40 90 400 350 180 S580 20 650 300 S850 520 1050 180"
          fill="none"
          stroke="#a51e35"
          strokeWidth="1.4"
          initial={{ pathLength: reduced ? 1 : 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: reduced ? 0 : 3 }}
        />
      </svg>
    );
  }

  if (
    theme === 'investigation' ||
    theme === 'engineering' ||
    theme === 'trust'
  ) {
    return (
      <svg
        className={styles.decoration}
        viewBox="0 0 1000 500"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {[80, 160, 240, 320, 400].map((y) => (
          <motion.path
            key={y}
            d={`M0 ${y} H180 L240 ${y + 30} H600 L660 ${y} H1000`}
            fill="none"
            stroke="currentColor"
            strokeWidth="0.7"
            opacity="0.15"
            initial={{ pathLength: reduced ? 1 : 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: reduced ? 0 : 1.8 }}
          />
        ))}
      </svg>
    );
  }

  return null;
}

export default function ProjectEvidence({
  id,
}: {
  id: string;
}) {
  const collection = collections[id];
  const [selected, setSelected] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const reduced = useReducedMotion();

  if (!collection) return null;

  const activeIndex = Math.min(
    selected,
    collection.items.length - 1
  );

  const item = collection.items[activeIndex];

  return (
    <section
      className={`${styles.evidence} ${styles[collection.theme]}`}
      aria-label="Project development evidence"
    >
      <EvidenceDecoration theme={collection.theme} />

      <header className={styles.header}>
        <span className={styles.eyebrow}>
          {collection.label}
        </span>

        <h2>{collection.title}</h2>

        <p>{collection.introduction}</p>
      </header>

      {collection.metrics && (
        <div className={styles.metrics}>
          {collection.metrics.map((metric, index) => (
            <motion.div
              className={styles.metric}
              key={metric.label}
              initial={{
                opacity: reduced ? 1 : 0,
                y: reduced ? 0 : 15,
              }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reduced ? 0 : 0.4,
                delay: reduced ? 0 : index * 0.1,
              }}
            >
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </motion.div>
          ))}
        </div>
      )}

      {id === 'community-portal' && (
        <p className={styles.metricNote}>
          December 2026 operational snapshot.
          Executions include automated tasks and
          do not represent unique users.
        </p>
      )}

      <div className={styles.workspace}>
        <nav
          className={styles.records}
          aria-label="Select an evidence record"
        >
          <span className={styles.recordHeading}>
            EXPLORE THE RECORDS
          </span>

          {collection.items.map((record, index) => (
            <motion.button
              type="button"
              key={record.title}
              className={styles.record}
              aria-pressed={activeIndex === index}
              onClick={() => {
                setSelected(index);
                setExpanded(false);
              }}
              whileHover={
                reduced ? undefined : { x: 4 }
              }
              whileTap={
                reduced ? undefined : { scale: 0.98 }
              }
            >
              <span className={styles.recordNumber}>
                {String(index + 1).padStart(2, '0')}
              </span>

              <span className={styles.recordText}>
                <small>{record.type}</small>
                <strong>{record.title}</strong>
              </span>

              <span
                className={styles.recordArrow}
                aria-hidden="true"
              >
                ↗
              </span>
            </motion.button>
          ))}
        </nav>

        <div className={styles.inspector}>
          <AnimatePresence mode="wait">
            <motion.article
              key={`${id}-${activeIndex}`}
              className={styles.document}
              initial={{
                opacity: reduced ? 1 : 0,
                y: reduced ? 0 : 12,
              }}
              animate={{ opacity: 1, y: 0 }}
              exit={{
                opacity: reduced ? 1 : 0,
                y: reduced ? 0 : -8,
              }}
              transition={{
                duration: reduced ? 0 : 0.25,
              }}
            >
              <div className={styles.documentHeader}>
                <span>{item.type}</span>
                <span>
                  {String(activeIndex + 1).padStart(2, '0')}
                  {' / '}
                  {String(collection.items.length).padStart(2, '0')}
                </span>
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              {item.image && (
                <EvidenceImage
                  key={item.image}
                  src={item.image}
                  title={item.title}
                  onExpand={() => setExpanded(true)}
                />
              )}

              {item.code && (
                <div className={styles.codeWindow}>
                  <div className={styles.codeHeader}>
                    <span aria-hidden="true">● ● ●</span>
                    <span>TECHNICAL EXCERPT</span>
                  </div>

                  <pre>
                    <code>{item.code}</code>
                  </pre>
                </div>
              )}

              <div className={styles.annotation}>
                <span>01 / WHAT THIS SHOWS</span>
                <p>{item.observation}</p>
              </div>

              <div className={styles.limitation}>
                <span>02 / WHAT IT DOES NOT PROVE</span>
                <p>{item.limitation}</p>
              </div>
            </motion.article>
          </AnimatePresence>

          <div className={styles.navigation}>
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => {
                setSelected(activeIndex - 1);
                setExpanded(false);
              }}
            >
              ← Previous
            </button>

            <span aria-live="polite">
              Record {activeIndex + 1} of{' '}
              {collection.items.length}
            </span>

            <button
              type="button"
              disabled={
                activeIndex === collection.items.length - 1
              }
              onClick={() => {
                setSelected(activeIndex + 1);
                setExpanded(false);
              }}
            >
              Next →
            </button>
          </div>
        </div>
      </div>

      <footer className={styles.footer}>
        <span>UP / DEVELOPMENT ARCHIVE</span>

        <p>
          Original evidence is presented where available.
          Technical reconstructions and educational
          examples are identified separately. Confidential
          information is excluded.
        </p>
      </footer>

      {expanded && item.image && (
        <EvidenceLightbox
          src={item.image}
          title={item.title}
          onClose={() => setExpanded(false)}
        />
      )}
    </section>
  );
}
