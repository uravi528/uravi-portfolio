
'use client';

import { useState } from 'react';
import styles from './ProjectDemos.module.css';

/* =========================================
   SHARED COMPONENTS
   ========================================= */

function DemoHeader({
  label,
  title,
  description
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <header className={styles.demoHeader}>
      <span className={styles.eyebrow}>{label}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </header>
  );
}

function DemoNotice({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.notice}>
      <span aria-hidden="true">ⓘ</span>
      <p>{children}</p>
    </div>
  );
}

/* =========================================
   01. COMMUNITY PORTAL
   ========================================= */

type PortalState = {
  chatId: string;
  name: string;
  stage: string;
  book: string;
  frequency: string;
  reminder: string;
  readingSessions: number;
};

const initialPortal: PortalState = {
  chatId: 'DEMO-001',
  name: 'Alex',
  stage: 'menu',
  book: '',
  frequency: '',
  reminder: '',
  readingSessions: 0
};

type Message = {
  sender: 'bot' | 'user';
  text: string;
};

function CommunityPortalDemo() {
  const [state, setState] =
    useState<PortalState>(initialPortal);

  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text:
        'Welcome, Uravi! What would you like to explore today?'
    }
  ]);

  const [input, setInput] = useState('');
  const [showBackend, setShowBackend] = useState(false);

  function respond(
    userText: string,
    botText: string,
    updates: Partial<PortalState> = {}
  ) {
    setMessages(previous => [
      ...previous,
      {
        sender: 'user',
        text: userText
      },
      {
        sender: 'bot',
        text: botText
      }
    ]);

    setState(previous => ({
      ...previous,
      ...updates
    }));
  }

  function reset() {
    setState({ ...initialPortal });
    setInput('');

    setMessages([
      {
        sender: 'bot',
        text: 'Welcome, Uravi! How can I help you today?'
      }
    ]);
  }

  function handleMenu(action: string) {
    if (action === 'Dashboard') {
      respond(
        action,
        'You attended 24 of 26 eligible sessions. Your participation is 92%. Keep going at your own pace!',
        { stage: 'menu' }
      );
    }

    if (action === 'Attendance') {
      respond(
        action,
        'Session 026: Attended\nSession 025: Missed\nSession 024: Attended\n\nThese are fictional attendance records.',
        { stage: 'menu' }
      );
    }

    if (action === 'Reading goal') {
      respond(
        action,
        'Let’s create a personal reading goal. What would you like to read?',
        { stage: 'book' }
      );
    }

    if (action === 'Log reading') {
      respond(
        action,
        'Your reading session has been recorded. Progress is about consistency, not perfection.',
        {
          stage: 'menu',
          readingSessions: state.readingSessions + 1
        }
      );
    }

    if (action === 'Privacy') {
      respond(
        action,
        'This shows stores fictional information only in your current browser component. It does not connect to the live bot, a database or any community records.',
        { stage: 'privacy' }
      );
    }

    if (action === 'Virtual participation') {
      respond(
        action,
        'Remote participation has a separate workflow so members can track their own progress independently.',
        { stage: 'virtual' }
      );
    }
  }

  function submitBook() {
    const book = input.trim();

    if (!book) return;

    respond(
      book,
      'How often would you like to read?',
      {
        book,
        stage: 'frequency'
      }
    );

    setInput('');
  }

  function chooseFrequency(frequency: string) {
    respond(
      frequency,
      'When would you like to receive a reminder?',
      {
        frequency,
        stage: 'reminder'
      }
    );
  }

  function chooseReminder(reminder: string) {
    respond(
      reminder,
      `Your goal is ready!\n\nBook: ${state.book}\nFrequency: ${state.frequency}\nReminder: ${reminder}\n\nYou can adjust your goals whenever you need to.`,
      {
        reminder,
        stage: 'menu'
      }
    );
  }

  return (
    <div className={styles.demo}>
      <DemoHeader
        label="01 / INTERACTIVE SYSTEM SIMULATION"
        title="Beyond the spreadsheet."
        description="Explore a fictional member experience and examine how conversation state changes behind the interface."
      />

      <div className={styles.portalLayout}>
        <div className={styles.phone}>
          <div className={styles.phoneTop}>
            <div className={styles.avatar}>CP</div>

            <div>
              <strong>Community Portal</strong>
              <span>Interactive simulation</span>
            </div>

            <span className={styles.onlineDot} />
          </div>

          <div
            className={styles.messages}
            role="log"
            aria-label="Simulated conversation"
            aria-live="polite"
          >
            {messages.map((message, index) => (
              <div
                key={index}
                className={
                  message.sender === 'bot'
                    ? styles.botMessage
                    : styles.userMessage
                }
              >
                {message.text}
              </div>
            ))}
          </div>

          <div className={styles.phoneControls}>
            {state.stage === 'menu' && (
              <div className={styles.menuGrid}>
                {[
                  'Dashboard',
                  'Attendance',
                  'Reading goal',
                  'Log reading',
                  'Virtual participation',
                  'Privacy'
                ].map(action => (
                  <button
                    key={action}
                    type="button"
                    onClick={() => handleMenu(action)}
                  >
                    {action}
                  </button>
                ))}
              </div>
            )}

            {state.stage === 'book' && (
              <form
                className={styles.inputRow}
                onSubmit={event => {
                  event.preventDefault();
                  submitBook();
                }}
              >
                <input
                  aria-label="Book title"
                  placeholder="Enter a fictional book title"
                  value={input}
                  maxLength={100}
                  onChange={event =>
                    setInput(event.target.value)
                  }
                />

                <button type="submit">
                  Send
                </button>
              </form>
            )}

            {state.stage === 'frequency' && (
              <div className={styles.menuGrid}>
                {[
                  'Every day',
                  'Weekdays',
                  'Once a week'
                ].map(option => (
                  <button
                    key={option}
                    type="button"
                    onClick={() =>
                      chooseFrequency(option)
                    }
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}

            {state.stage === 'reminder' && (
              <div className={styles.menuGrid}>
                {[
                  '8:00 AM',
                  '12:00 PM',
                  '8:00 PM',
                  'No reminder'
                ].map(option => (
                  <button
                    key={option}
                    type="button"
                    onClick={() =>
                      chooseReminder(option)
                    }
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}

            {state.stage === 'privacy' && (
              <div className={styles.menuGrid}>
                <button
                  type="button"
                  onClick={() =>
                    respond(
                      'Export my data',
                      JSON.stringify(state, null, 2)
                    )
                  }
                >
                  View demo data
                </button>

                <button
                  type="button"
                  onClick={reset}
                >
                  Clear demo data
                </button>
              </div>
            )}

            {state.stage === 'virtual' && (
              <button
                type="button"
                onClick={() =>
                  respond(
                    'Check in',
                    'Your fictional check-in has been acknowledged.',
                    { stage: 'menu' }
                  )
                }
              >
                Simulate check-in
              </button>
            )}

            {state.stage !== 'menu' && (
              <button
                className={styles.textButton}
                type="button"
                onClick={() =>
                  respond(
                    'Main menu',
                    'What would you like to explore?',
                    { stage: 'menu' }
                  )
                }
              >
                ← Main menu
              </button>
            )}
          </div>
        </div>

        <div className={styles.backend}>
          <span className={styles.eyebrow}>
            BEHIND THE INTERFACE
          </span>

          <h4>What the system remembers</h4>

          <p>
            A multi step conversation requires the
            application to understand which stage a
            user is currently navigating.
          </p>

          <dl className={styles.stateList}>
            <div>
              <dt>Demo user</dt>
              <dd>{state.name}</dd>
            </div>

            <div>
              <dt>Conversation stage</dt>
              <dd>{state.stage}</dd>
            </div>

            <div>
              <dt>Reading goal</dt>
              <dd>{state.book || 'Not configured'}</dd>
            </div>

            <div>
              <dt>Frequency</dt>
              <dd>{state.frequency || 'Not configured'}</dd>
            </div>

            <div>
              <dt>Reminder</dt>
              <dd>{state.reminder || 'Not configured'}</dd>
            </div>

            <div>
              <dt>Logged sessions</dt>
              <dd>{state.readingSessions}</dd>
            </div>
          </dl>

          <button
            type="button"
            className={styles.actionButton}
            aria-expanded={showBackend}
            onClick={() =>
              setShowBackend(previous => !previous)
            }
          >
            {showBackend
              ? 'Hide simulated state'
              : 'Inspect simulated JSON state'}
          </button>

          {showBackend && (
            <pre className={styles.code}>
              {JSON.stringify(state, null, 2)}
            </pre>
          )}

          <button
            type="button"
            className={styles.textButton}
            onClick={reset}
          >
            Reset simulation
          </button>
        </div>
      </div>

      <DemoNotice>
        All information is fictional. This simulation
        illustrates conversation state and user workflows.
        It does not connect to Telegram, Google Sheets
        or the original application. Reminder selections
        do not schedule real notifications.
      </DemoNotice>
    </div>
  );
}

/* =========================================
   02. AN UNDEFINED THREAD
   ========================================= */

function ThreadExperience() {
  const [started, setStarted] = useState(false);
  const [version, setVersion] = useState(0);

  const storyUrl = '/story/index.html';

  return (
    <div className={styles.demo}>
      <DemoHeader
        label="02 / EXPERIMENTAL ELECTRONIC LITERATURE"
        title="Enter the thread."
        description="An interactive narrative in which the relationship between the reader and the system becomes part of the story."
      />

      {!started ? (
        <div className={styles.threadCover}>
          <svg
            viewBox="0 0 600 350"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <path
              d="M-20 180 C150 -100 500 450 350 80
                 S40 20 170 230 S500 -30 650 180"
              fill="none"
              stroke="#c93445"
              strokeWidth="1.4"
            />

            <path
              d="M0 90 C200 400 350 -100 600 280"
              fill="none"
              stroke="#c93445"
              strokeWidth="0.7"
            />
          </svg>

          <div className={styles.threadContent}>
            <span>FEBRUARY — BEYOND</span>

            <h4>
              an undefined
              <em>thread.</em>
            </h4>

            <p>
              Not every connection needs to be visible.
            </p>

            <button
              type="button"
              onClick={() => setStarted(true)}
            >
              Begin the experience
            </button>

            <a
              href={storyUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in a separate tab ↗
            </a>
          </div>
        </div>
      ) : (
        <div className={styles.storyPlayer}>
          <div className={styles.playerToolbar}>
            <span>AN UNDEFINED THREAD</span>

            <div>
              <button
                type="button"
                onClick={() =>
                  setVersion(previous => previous + 1)
                }
              >
                Restart
              </button>

              <a
                href={storyUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Full-screen tab ↗
              </a>

              <button
                type="button"
                onClick={() => setStarted(false)}
              >
                Close
              </button>
            </div>
          </div>

          <iframe
            key={version}
            title="an undefined thread interactive narrative"
            src={storyUrl}
            sandbox="allow-scripts"
            className={styles.storyFrame}
          />

          <p className={styles.fallback}>
            If the embedded story does not load,
            {' '}
            <a
              href={storyUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              open the original story directly.
            </a>
          </p>
        </div>
      )}

      <DemoNotice>
        This experimental narrative includes changing
        interfaces, unexpected transitions and visual
        effects. Some interactions may involve sound
        or motion.
      </DemoNotice>
    </div>
  );
}

/* =========================================
   03. DIGITAL INVESTIGATIONS
   ========================================= */

const evidence = [
  {
    id: 'E-001',
    name: 'Command history',
    type: 'PowerShell artifact',
    command:
      'Get-History | Format-Table Id, CommandLine -Wrap',
    output:
      'Invoke-WebRequest -Uri "http://127.0.0.1:8765/sample.txt" -OutFile ".\\Downloads\\sample.txt"',
    finding:
      'A recorded command indicates a request to retrieve a file from a local HTTP server.',
    limitation:
      'Command history alone does not establish who physically entered the command or whether the request succeeded.'
  },
  {
    id: 'E-002',
    name: 'HTTP server log',
    type: 'Application log',
    command: 'Inspect local HTTP server output',
    output:
      '127.0.0.1 - "GET /sample.txt HTTP/1.1" 200 -',
    finding:
      'The server recorded a successful HTTP response for the requested resource.',
    limitation:
      'The response status does not independently establish that the complete file was saved by the client.'
  },
  {
    id: 'E-003',
    name: 'File integrity',
    type: 'SHA-256 comparison',
    command:
      'Get-FileHash .\\Downloads\\sample.txt -Algorithm SHA256',
    output:
      'Source digest:    [DEMO HASH A]\nRetrieved digest: [DEMO HASH A]\nComparison:      MATCH',
    finding:
      'Matching cryptographic hashes provide strong evidence that the compared file contents are identical.',
    limitation:
      'A matching hash does not establish intent, authorization or the identity of the person responsible.'
  },
  {
    id: 'E-004',
    name: 'File timestamps',
    type: 'Filesystem metadata',
    command:
      'Get-Item .\\Downloads\\sample.txt | Select-Object Name, Length, CreationTime, LastWriteTime',
    output:
      'Name: sample.txt\nLength: 128 bytes\nCreationTime: 14:03:12\nLastWriteTime: 14:03:12',
    finding:
      'Filesystem metadata can contribute to a timeline of observed activity.',
    limitation:
      'Timestamps can be modified, affected by copying behavior or interpreted incorrectly without additional context.'
  },
  {
    id: 'E-005',
    name: 'Network connection',
    type: 'TCP metadata',
    command:
      'Get-NetTCPConnection -LocalPort 8765',
    output:
      'LocalAddress: 127.0.0.1\nLocalPort: 8765\nState: Listen\nOwningProcess: [DEMO PID]',
    finding:
      'The output illustrates how a local listening endpoint can be associated with a process.',
    limitation:
      'A listening socket does not prove that a file was transferred or identify its contents.'
  }
];

function EvidenceExplorer() {
  const [selected, setSelected] = useState(0);

  const [reviewed, setReviewed] = useState<string[]>([]);

  const artifact = evidence[selected];

  function markReviewed() {
    setReviewed(previous =>
      previous.includes(artifact.id)
        ? previous
        : [...previous, artifact.id]
    );
  }

  return (
    <div className={styles.demo}>
      <DemoHeader
        label="03 / DIGITAL FORENSICS WORKSTATION"
        title="Follow the evidence."
        description="Examine reconstructed artifacts from a controlled local file-transfer exercise. Consider what each artifact can and cannot establish."
      />

      <div className={styles.workstation}>
        <aside className={styles.evidenceSidebar}>
          <span className={styles.eyebrow}>
            CASE / DFIR-010
          </span>

          {evidence.map((item, index) => (
            <button
              type="button"
              key={item.id}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              <small>{item.id}</small>

              <strong>{item.name}</strong>

              <span>
                {reviewed.includes(item.id)
                  ? '✓ Reviewed'
                  : item.type}
              </span>
            </button>
          ))}
        </aside>

        <div className={styles.evidenceMain}>
          <div className={styles.panelTop}>
            <span>{artifact.id}</span>
            <span>{artifact.type}</span>
          </div>

          <h4>{artifact.name}</h4>

          <span className={styles.eyebrow}>
            EXAMINATION COMMAND
          </span>

          <pre className={styles.code}>
            {artifact.command}
          </pre>

          <span className={styles.eyebrow}>
            RECONSTRUCTED OUTPUT
          </span>

          <pre className={styles.terminal}>
            {artifact.output}
          </pre>

          <div className={styles.finding}>
            <strong>What this tells us</strong>
            <p>{artifact.finding}</p>
          </div>

          <div className={styles.caution}>
            <strong>What this does not prove</strong>
            <p>{artifact.limitation}</p>
          </div>

          <button
            type="button"
            className={styles.actionButton}
            onClick={markReviewed}
            disabled={reviewed.includes(artifact.id)}
          >
            {reviewed.includes(artifact.id)
              ? 'Evidence reviewed'
              : 'Mark evidence as reviewed'}
          </button>
        </div>
      </div>

      <div className={styles.progressPanel}>
        <div>
          <strong>Investigation progress</strong>

          <span aria-live="polite">
            {reviewed.length} of {evidence.length}
            {' '}artifacts reviewed
          </span>
        </div>

        <progress
          max={evidence.length}
          value={reviewed.length}
          aria-label="Evidence review progress"
        />

        {reviewed.length === evidence.length && (
          <div className={styles.finding}>
            <strong>Investigation conclusion</strong>

            <p>
              Together, these illustrative artifacts
              support a reconstruction of a local file
              retrieval. They do not establish
              malicious intent, unauthorized activity
              or human attribution.
            </p>
          </div>
        )}

        <button
          type="button"
          className={styles.textButton}
          onClick={() => {
            setReviewed([]);
            setSelected(0);
          }}
        >
          Reset investigation
        </button>
      </div>

      <DemoNotice>
        Commands reflect the types of artifacts examined
        during the original laboratory exercise. Output
        values are reconstructed fictional examples,
        not original forensic evidence.
      </DemoNotice>
    </div>
  );
}

/* =========================================
   04. CERTIFICATE INSPECTOR
   ========================================= */

const certificates = [
  {
    name: 'Trusted certificate',
    subject: 'demo.example.test',
    issuer: 'Example Trusted CA',
    validity: 'Within validity period',
    issuerTrusted: true,
    hostnameMatches: true,
    dateValid: true,
    explanation:
      'The simulated certificate passes the three illustrated validation checks.'
  },
  {
    name: 'Self-signed certificate',
    subject: 'demo.example.test',
    issuer: 'demo.example.test',
    validity: 'Within validity period',
    issuerTrusted: false,
    hostnameMatches: true,
    dateValid: true,
    explanation:
      'The certificate may support encryption, but the client does not trust its issuer.'
  },
  {
    name: 'Expired certificate',
    subject: 'demo.example.test',
    issuer: 'Example Trusted CA',
    validity: 'Expired',
    issuerTrusted: true,
    hostnameMatches: true,
    dateValid: false,
    explanation:
      'The issuer is trusted, but the certificate is outside its permitted validity period.'
  },
  {
    name: 'Hostname mismatch',
    subject: 'different.example.test',
    issuer: 'Example Trusted CA',
    validity: 'Within validity period',
    issuerTrusted: true,
    hostnameMatches: false,
    dateValid: true,
    explanation:
      'The certificate does not identify the hostname that the client requested.'
  }
];

function CertificateInspector() {
  const [selected, setSelected] = useState(0);

  const certificate = certificates[selected];

  const checks = [
    {
      name: 'Trusted issuer',
      passed: certificate.issuerTrusted
    },
    {
      name: 'Hostname matches',
      passed: certificate.hostnameMatches
    },
    {
      name: 'Valid date range',
      passed: certificate.dateValid
    }
  ];

  const trusted = checks.every(check => check.passed);

  return (
    <div className={styles.demo}>
      <DemoHeader
        label="04 / PUBLIC KEY INFRASTRUCTURE"
        title="Would you trust this certificate?"
        description="Explore how issuer trust, hostname validation and certificate validity affect a simplified TLS trust decision."
      />

      <div className={styles.options}>
        {certificates.map((item, index) => (
          <button
            type="button"
            key={item.name}
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className={styles.certificate}>
        <div className={styles.certificateHeader}>
          <span className={styles.eyebrow}>
            SIMULATED X.509 CERTIFICATE
          </span>

          <span
            className={
              trusted
                ? styles.statusGood
                : styles.statusWarning
            }
          >
            {trusted
              ? '✓ Checks passed'
              : '⚠ Validation failed'}
          </span>
        </div>

        <h4>{certificate.subject}</h4>

        <dl className={styles.stateList}>
          <div>
            <dt>Requested hostname</dt>
            <dd>demo.example.test</dd>
          </div>

          <div>
            <dt>Certificate identity</dt>
            <dd>{certificate.subject}</dd>
          </div>

          <div>
            <dt>Issuer</dt>
            <dd>{certificate.issuer}</dd>
          </div>

          <div>
            <dt>Validity</dt>
            <dd>{certificate.validity}</dd>
          </div>
        </dl>

        <div className={styles.validationChecks}>
          {checks.map(check => (
            <div key={check.name}>
              <span>{check.name}</span>

              <strong
                className={
                  check.passed
                    ? styles.statusGood
                    : styles.statusWarning
                }
              >
                {check.passed ? '✓ Pass' : '✕ Fail'}
              </strong>
            </div>
          ))}
        </div>

        <div
          className={
            trusted ? styles.finding : styles.caution
          }
          aria-live="polite"
        >
          <strong>Validation result</strong>
          <p>{certificate.explanation}</p>
        </div>
      </div>

      <DemoNotice>
        This is an educational simulation, not a real
        certificate parser or TLS validator. Actual
        validation involves additional cryptographic,
        policy and certificate chain checks. A valid
        certificate does not guarantee that a website
        is harmless (something I DEFINITLY took back with me).
      </DemoNotice>
    </div>
  );
}

/* =========================================
   05. NETWORK BEHAVIOR ANALYSIS
   ========================================= */

const protocolData = [
  {
    name: 'TCP',
    count: 211,
    bytes: 171574,
    description:
      'TCP represented the largest share of supplied traffic records.'
  },
  {
    name: 'UDP',
    count: 71,
    bytes: 55025,
    description:
      'UDP represented approximately one quarter of the records.'
  },
  {
    name: 'ICMP',
    count: 18,
    bytes: 16656,
    description:
      'ICMP represented the smallest share of the supplied records.'
  }
];

const intervals = [
  { time: '09:00', bytes: 23265 },
  { time: '09:05', bytes: 23266 },
  { time: '09:10', bytes: 25421 },
  { time: '09:15', bytes: 20617 },
  { time: '09:20', bytes: 27352 },
  { time: '09:25', bytes: 24184 },
  { time: '09:30', bytes: 27000 },
  { time: '09:35', bytes: 24786 },
  { time: '09:40', bytes: 26473 },
  { time: '09:45', bytes: 20891 }
];

function NetworkVisualizer() {
  const [view, setView] =
    useState<'protocol' | 'volume'>('protocol');

  const [metric, setMetric] =
    useState<'count' | 'bytes'>('count');

  const [selected, setSelected] = useState(0);

  const total = protocolData.reduce(
    (sum, item) => sum + item[metric],
    0
  );

  const maximum = Math.max(
    ...intervals.map(item => item.bytes)
  );

  return (
    <div className={styles.demo}>
      <DemoHeader
        label="05 / NETWORK DATA ANALYSIS"
        title="Reading between the records."
        description="Explore aggregate findings from the supplied 300-record coursework dataset."
      />

      <div className={styles.statsGrid}>
        <div>
          <span>RECORDS</span>
          <strong>300</strong>
        </div>

        <div>
          <span>PROTOCOLS</span>
          <strong>3</strong>
        </div>

        <div>
          <span>INTERVALS</span>
          <strong>10</strong>
        </div>
      </div>

      <div className={styles.options}>
        <button
          type="button"
          aria-pressed={view === 'protocol'}
          onClick={() => setView('protocol')}
        >
          Protocol distribution
        </button>

        <button
          type="button"
          aria-pressed={view === 'volume'}
          onClick={() => setView('volume')}
        >
          Recorded volume over time
        </button>
      </div>

      {view === 'protocol' ? (
        <div className={styles.chartPanel}>
          <div className={styles.options}>
            <button
              type="button"
              aria-pressed={metric === 'count'}
              onClick={() => setMetric('count')}
            >
              Record count
            </button>

            <button
              type="button"
              aria-pressed={metric === 'bytes'}
              onClick={() => setMetric('bytes')}
            >
              Recorded bytes
            </button>
          </div>

          {protocolData.map((item, index) => {
            const percent =
              (item[metric] / total) * 100;

            return (
              <button
                type="button"
                key={item.name}
                className={styles.protocolRow}
                aria-pressed={selected === index}
                onClick={() => setSelected(index)}
              >
                <div>
                  <strong>{item.name}</strong>

                  <span>
                    {item[metric].toLocaleString()}
                    {' · '}
                    {percent.toFixed(2)}%
                  </span>
                </div>

                <div className={styles.barTrack}>
                  <div
                    className={styles.barFill}
                    style={{
                      width: `${percent}%`
                    }}
                  />
                </div>
              </button>
            );
          })}

          <div
            className={styles.finding}
            aria-live="polite"
          >
            <strong>
              {protocolData[selected].name}
            </strong>

            <p>
              {protocolData[selected].description}
              {' '}
              The protocol label does not independently
              identify the application responsible.
            </p>
          </div>
        </div>
      ) : (
        <div className={styles.chartPanel}>
          <div className={styles.volumeChart}>
            {intervals.map(item => (
              <div
                className={styles.volumeColumn}
                key={item.time}
              >
                <span>{item.bytes.toLocaleString()}</span>

                <div className={styles.volumeTrack}>
                  <div
                    className={styles.volumeBar}
                    style={{
                      height:
                        `${(item.bytes / maximum) * 100}%`
                    }}
                  />
                </div>

                <small>{item.time}</small>
              </div>
            ))}
          </div>

          <div className={styles.finding}>
            <strong>Highest recorded interval</strong>

            <p>
              09:20–09:25 contained 27,352 recorded
              bytes. Each interval contained 30
              records, so the differences reflect
              recorded transfer sizes rather than
              changes in record count.
            </p>
          </div>

          <details className={styles.dataDetails}>
            <summary>View accessible data table</summary>

            <table>
              <thead>
                <tr>
                  <th scope="col">Interval start</th>
                  <th scope="col">Recorded bytes</th>
                </tr>
              </thead>

              <tbody>
                {intervals.map(item => (
                  <tr key={item.time}>
                    <td>{item.time}</td>
                    <td>{item.bytes.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        </div>
      )}

      <DemoNotice>
        These are coursework findings, not
        live packet captures. The dataset cannot
        establish application identity, actual link
        utilization, congestion or malicious activity.
      </DemoNotice>
    </div>
  );
}

/* =========================================
   06. AI MODEL EVALUATION
   ========================================= */

const criteria = [
  {
    name: 'Instruction adherence',
    question:
      'Did the response follow the requested one-sentence format?',
    correct: 'fail',
    explanation:
      'The response contains two sentences instead of one.'
  },
  {
    name: 'Technical accuracy',
    question:
      'Does the response correctly explain multifactor authentication?',
    correct: 'fail',
    explanation:
      'Two passwords belong to the same knowledge factor. MFA requires different authentication factor types.'
  },
  {
    name: 'Language clarity',
    question:
      'Is the language straightforward for a beginner?',
    correct: 'pass',
    explanation:
      'The wording is simple and understandable, despite its technical inaccuracy.'
  }
];

function AIEvaluationDemo() {
  const [answers, setAnswers] =
    useState<Record<string, string>>({});

  const [submitted, setSubmitted] = useState(false);

  const completed =
    Object.keys(answers).length === criteria.length;

  const score = criteria.filter(
    criterion =>
      answers[criterion.name] === criterion.correct
  ).length;

  return (
    <div className={styles.demo}>
      <DemoHeader
        label="06 / AI EVALUATION WORKSTATION"
        title="Evaluate the intelligence."
        description="Assess an original fictional model response using separate dimensions of quality."
      />

      <div className={styles.promptPanel}>
        <span className={styles.eyebrow}>
          USER PROMPT
        </span>

        <p>
          Explain multifactor authentication in
          exactly one sentence, using simple language.
        </p>
      </div>

      <div className={styles.responsePanel}>
        <span className={styles.eyebrow}>
          FICTIONAL MODEL RESPONSE
        </span>

        <p>
          Multifactor authentication (MFA) means using two
          passwords to protect your account. It makes
          your account more secure.
        </p>
      </div>

      <form
        onSubmit={event => {
          event.preventDefault();

          if (completed) {
            setSubmitted(true);
          }
        }}
      >
        <div className={styles.rubric}>
          {criteria.map(criterion => (
            <fieldset
              key={criterion.name}
              className={styles.criterion}
              disabled={submitted}
            >
              <legend>{criterion.name}</legend>

              <p>{criterion.question}</p>

              <div className={styles.radioOptions}>
                {['pass', 'fail'].map(option => (
                  <label key={option}>
                    <input
                      type="radio"
                      name={criterion.name}
                      value={option}
                      checked={
                        answers[criterion.name] === option
                      }
                      onChange={() =>
                        setAnswers(previous => ({
                          ...previous,
                          [criterion.name]: option
                        }))
                      }
                    />

                    {option === 'pass' ? 'Pass' : 'Fail'}
                  </label>
                ))}
              </div>

              {submitted && (
                <div
                  className={
                    answers[criterion.name] ===
                    criterion.correct
                      ? styles.finding
                      : styles.caution
                  }
                >
                  <strong>
                    Expected assessment:
                    {' '}
                    {criterion.correct.toUpperCase()}
                  </strong>

                  <p>{criterion.explanation}</p>
                </div>
              )}
            </fieldset>
          ))}
        </div>

        {!submitted && (
          <button
            type="submit"
            className={styles.actionButton}
            disabled={!completed}
          >
            Submit evaluation
          </button>
        )}
      </form>

      {submitted && (
        <div
          className={styles.evaluationResult}
          aria-live="polite"
        >
          <span className={styles.eyebrow}>
            EVALUATION RESULT
          </span>

          <strong>{score} / {criteria.length}</strong>

          <p>
            Different dimensions of quality must be
            assessed independently. A clear answer
            can still be incorrect or fail to follow
            instructions.
          </p>

          <button
            type="button"
            className={styles.actionButton}
            onClick={() => {
              setAnswers({});
              setSubmitted(false);
            }}
          >
            Try again
          </button>
        </div>
      )}

      <DemoNotice>
        This exercise was independently created for
        the portfolio. It does not reproduce Handshake
        AI tasks, proprietary rubrics, internal model
        outputs or confidential evaluation workflows.
      </DemoNotice>
    </div>
  );
}

/* =========================================
   07. HUEMAN
   ========================================= */

const clientJourney = [
  {
    name: 'Discover',
    description:
      'Explore photography stories and the people behind HUEMAN.',
    technology:
      'Public galleries, responsive storytelling and curated media.'
  },
  {
    name: 'Connect',
    description:
      'Express interest in a photography experience.',
    technology:
      'Planned inquiry forms and availability workflows.'
  },
  {
    name: 'Collaborate',
    description:
      'Share creative ideas and discuss the upcoming shoot.',
    technology:
      'Planned personalized client planning tools.'
  },
  {
    name: 'Capture',
    description:
      'Experience the photography session itself.',
    technology:
      'Photography, image organization and editing workflows.'
  },
  {
    name: 'Revisit',
    description:
      'Return to photographs and meaningful memories.',
    technology:
      'Client galleries and planned secure media delivery improvements.'
  }
];

function HuemanExperience() {
  const [selected, setSelected] = useState(0);

  const step = clientJourney[selected];

  return (
    <div className={styles.demo}>
      <DemoHeader
        label="07 / PHOTOGRAPHY AND CREATIVE TECHNOLOGY"
        title="The human experience."
        description="An exploration of the intended photography client journey, from the first connection to revisiting the stories."
      />

      <div className={styles.huemanCover}>
        <span>MIXOFUS</span>

        <h4>hu<em>e</em>man.</h4>

        <p>
          There is always a human behind it.
        </p>

        <a
          href="https://hueman-gallery.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore HUEMAN ↗
        </a>
      </div>

      <div className={styles.journey}>
        {clientJourney.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            <span>
              {String(index + 1).padStart(2, '0')}
            </span>

            {item.name}
          </button>
        ))}
      </div>

      <div
        className={styles.journeyDetail}
        aria-live="polite"
      >
        <span className={styles.eyebrow}>
          CLIENT EXPERIENCE / {selected + 1}
        </span>

        <h4>{step.name}</h4>

        <p>{step.description}</p>

        <div className={styles.finding}>
          <strong>Technology supporting the experience</strong>
          <p>{step.technology}</p>
        </div>
      </div>

      <DemoNotice>
        This journey represents the intended direction
        of HUEMAN. Expanded booking, client planning
        and Studio functionality remain in development
        until implemented and verified.
      </DemoNotice>
    </div>
  );
}

/* =========================================
   PROJECT ROUTER
   ========================================= */

export default function ProjectPreview({
  id
}: {
  id: string;
}) {
  switch (id) {
    case 'community-portal':
      return <CommunityPortalDemo />;

    case 'undefined-thread':
      return <ThreadExperience />;

    case 'digital-investigations':
      return <EvidenceExplorer />;

    case 'windows-pki':
      return <CertificateInspector />;

    case 'network-analysis':
      return <NetworkVisualizer />;

    case 'ai-model-evaluation':
      return <AIEvaluationDemo />;

    case 'hueman-gallery':
      return <HuemanExperience />;

    default:
      return null;
  }
}
