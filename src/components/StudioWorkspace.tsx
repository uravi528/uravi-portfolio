
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  LayoutDashboard,
  FolderOpen,
  NotebookPen,
  BookOpen,
  FlaskConical,
  Images,
  History,
  Settings,
  LogOut,
  ArrowUpRight,
  Plus,
  Search,
  Download,
  Trash2,
  Save,
  Menu,
  X,
  Github,
  LockKeyhole,
  CheckCircle2,
} from 'lucide-react';
import { archive } from '@/data/archive';
import styles from './StudioWorkspace.module.css';

type Props = {
  ownerName: string;
  ownerImage: string | null;
  logoutAction: () => Promise<void>;
};

type Tab =
  | 'Overview'
  | 'Projects'
  | 'Field Notes'
  | 'Private journal'
  | 'Research log'
  | 'Media library'
  | 'Publishing history'
  | 'Settings';

type JournalEntry = {
  id: string;
  title: string;
  body: string;
  date: string;
  updated: string;
};

type Draft = {
  id: string;
  title: string;
  body: string;
  updated: string;
};

type ResearchStatus =
  | 'Planned'
  | 'Researching'
  | 'Testing'
  | 'Documented';

type WorkspaceData = {
  journal: JournalEntry[];
  drafts: Draft[];
  research: Record<string, ResearchStatus>;
};

const STORAGE_KEY = 'up-workspace-v1';

const emptyData: WorkspaceData = {
  journal: [],
  drafts: [],
  research: {},
};

const navigation = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Projects', icon: FolderOpen },
  { label: 'Field Notes', icon: NotebookPen },
  { label: 'Private journal', icon: BookOpen },
  { label: 'Research log', icon: FlaskConical },
  { label: 'Media library', icon: Images },
  { label: 'Publishing history', icon: History },
  { label: 'Settings', icon: Settings },
] as const;

const researchTopics = [
  'AI security',
  'Authorized testing',
  'SOC training',
  'Browser labs',
  'Wi-Fi and VPN',
  'Home lab',
  'Keylogger behavior',
  'Digital privacy',
  'OSINT',
  'Firewalls',
  'Network isolation',
  'Recovery sites',
  'Kali Linux',
  'IoT security',
  'Digital investigations',
  'Creative technology',
  'Accessible design',
];

const researchStatuses: ResearchStatus[] = [
  'Planned',
  'Researching',
  'Testing',
  'Documented',
];

const repository =
  'https://github.com/uravi528/uravi-portfolio';

function isText(value: unknown): value is string {
  return typeof value === 'string';
}

function isJournalEntry(
  value: unknown
): value is JournalEntry {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const entry = value as Record<string, unknown>;

  return [
    'id',
    'title',
    'body',
    'date',
    'updated',
  ].every(key => isText(entry[key]));
}

function isDraft(value: unknown): value is Draft {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const draft = value as Record<string, unknown>;

  return [
    'id',
    'title',
    'body',
    'updated',
  ].every(key => isText(draft[key]));
}

function parseWorkspace(raw: string): WorkspaceData {
  const parsed = JSON.parse(raw);

  if (
    !parsed ||
    !Array.isArray(parsed.journal) ||
    !Array.isArray(parsed.drafts) ||
    !parsed.research ||
    typeof parsed.research !== 'object'
  ) {
    throw new Error('Invalid workspace data');
  }

  if (
    !parsed.journal.every(isJournalEntry) ||
    !parsed.drafts.every(isDraft)
  ) {
    throw new Error('Invalid workspace entries');
  }

  const research: Record<string, ResearchStatus> = {};

  for (const topic of researchTopics) {
    const status = parsed.research[topic];

    if (researchStatuses.includes(status)) {
      research[topic] = status;
    }
  }

  return {
    journal: parsed.journal,
    drafts: parsed.drafts,
    research,
  };
}

function formatDate(value: string) {
  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? 'Unknown date'
    : date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
}

export default function StudioWorkspace({
  ownerName,
  ownerImage,
  logoutAction,
}: Props) {
  const [tab, setTab] = useState<Tab>('Overview');
  const [data, setData] =
    useState<WorkspaceData>(emptyData);

  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const [query, setQuery] = useState('');

  const [editingId, setEditingId] =
    useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        setData(parseWorkspace(saved));
      }

      setReady(true);
    } catch {
      setNotice(
        'Saved workspace could not be loaded. Export or recover the original data before resetting it.'
      );
    }
  }, []);

  function persist(next: WorkspaceData) {
    if (!ready) {
      setNotice('Workspace storage is unavailable.');
      return false;
    }

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(next)
      );

      setData(next);
      setNotice('Saved on this device.');
      return true;
    } catch {
      setNotice(
        'Unable to save. Your browser storage may be full or unavailable.'
      );
      return false;
    }
  }

  function resetEditor() {
    setEditingId(null);
    setTitle('');
    setBody('');
  }

  function navigate(next: Tab) {
    if (
      next !== tab &&
      (tab === 'Private journal' ||
        tab === 'Field Notes') &&
      (title.trim() || body.trim())
    ) {
      if (
        !window.confirm(
          'Leave this editor? Unsaved changes will be discarded.'
        )
      ) {
        return;
      }
    }

    setTab(next);
    setMenuOpen(false);
    setQuery('');
    setNotice('');
    resetEditor();
  }

  function saveJournal() {
    if (!body.trim()) return;

    const now = new Date().toISOString();

    const existing = data.journal.find(
      entry => entry.id === editingId
    );

    const entry: JournalEntry = {
      id: existing?.id || crypto.randomUUID(),
      title: title.trim() || 'Untitled reflection',
      body: body.trim(),
      date: existing?.date || now,
      updated: now,
    };

    const next = {
      ...data,
      journal: [
        entry,
        ...data.journal.filter(
          item => item.id !== entry.id
        ),
      ],
    };

    if (persist(next)) resetEditor();
  }

  function saveDraft() {
    if (!title.trim() || !body.trim()) return;

    const draft: Draft = {
      id: editingId || crypto.randomUUID(),
      title: title.trim(),
      body: body.trim(),
      updated: new Date().toISOString(),
    };

    const next = {
      ...data,
      drafts: [
        draft,
        ...data.drafts.filter(
          item => item.id !== draft.id
        ),
      ],
    };

    if (persist(next)) resetEditor();
  }

  function openEntry(
    entry: JournalEntry | Draft
  ) {
    if (
      (title.trim() || body.trim()) &&
      !window.confirm(
        'Discard unsaved editor changes?'
      )
    ) {
      return;
    }

    setEditingId(entry.id);
    setTitle(entry.title);
    setBody(entry.body);
    setNotice('');
  }

  function deleteEntry(
    id: string,
    collection: 'journal' | 'drafts'
  ) {
    if (
      !window.confirm(
        'Permanently delete this local entry?'
      )
    ) {
      return;
    }

    const next = {
      ...data,
      [collection]: data[collection].filter(
        entry => entry.id !== id
      ),
    };

    if (persist(next) && editingId === id) {
      resetEditor();
    }
  }

  function downloadFile(
    filename: string,
    content: string,
    type: string
  ) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = filename;

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(
      () => URL.revokeObjectURL(url),
      1000
    );
  }

  function exportWorkspace() {
    downloadFile(
      `uravi-studio-${new Date()
        .toISOString()
        .slice(0, 10)}.json`,
      JSON.stringify(data, null, 2),
      'application/json'
    );

    setNotice(
      'Workspace exported. Keep this file private.'
    );
  }

  async function importWorkspace(file: File) {
    if (file.size > 5_000_000) {
      setNotice('Backup exceeds the 5 MB limit.');
      return;
    }

    try {
      const imported = parseWorkspace(
        await file.text()
      );

      if (
        !window.confirm(
          'Replace your current local workspace with this backup?'
        )
      ) {
        return;
      }

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(imported)
      );

      setData(imported);
      setReady(true);
      resetEditor();
      setNotice('Workspace restored.');
    } catch {
      setNotice(
        'Unable to import this backup. Check the file format and available storage.'
      );
    }
  }

  function exportDraft(draft: Draft) {
    downloadFile(
      `${draft.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .slice(0, 80) || 'note'}.md`,
      `# ${draft.title}\n\n${draft.body}`,
      'text/markdown'
    );
  }

  const completedResearch = researchTopics.filter(
    topic => data.research[topic] === 'Documented'
  ).length;

  const normalizedQuery = query.toLowerCase().trim();

  const filteredProjects = archive.filter(
    project =>
      `${project.title} ${project.kind} ${project.summary}`
        .toLowerCase()
        .includes(normalizedQuery)
  );

  const filteredJournal = data.journal.filter(
    entry =>
      `${entry.title} ${entry.body}`
        .toLowerCase()
        .includes(normalizedQuery)
  );

  const filteredDrafts = data.drafts.filter(
    entry =>
      `${entry.title} ${entry.body}`
        .toLowerCase()
        .includes(normalizedQuery)
  );

  return (
    <main className={styles.workspace}>
      <header className={styles.mobileHeader}>
        <Link href="/">UP / STUDIO</Link>

        <button
          type="button"
          aria-label="Toggle Studio navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <aside
        className={`${styles.sidebar} ${
          menuOpen ? styles.sidebarOpen : ''
        }`}
      >
        <Link
          href="/"
          className={styles.brand}
        >
          UP / STUDIO
        </Link>

        <div className={styles.owner}>
          {ownerImage ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={ownerImage}
              alt=""
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className={styles.avatar}>UP</div>
          )}

          <div>
            <strong>{ownerName}</strong>
            <small>Portfolio owner</small>
          </div>
        </div>

        <span className={styles.navLabel}>
          WORKSPACE
        </span>

        <nav
          className={styles.navigation}
          aria-label="Studio navigation"
        >
          {navigation.map(item => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                type="button"
                aria-current={
                  tab === item.label
                    ? 'page'
                    : undefined
                }
                className={
                  tab === item.label
                    ? styles.active
                    : ''
                }
                onClick={() => navigate(item.label)}
              >
                <Icon size={17} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className={styles.sidebarBottom}>
          <div className={styles.secureLabel}>
            <LockKeyhole size={13} />
            Owner-only access
          </div>

          <Link href="/">
            View portfolio
            <ArrowUpRight size={14} />
          </Link>

          <form action={logoutAction}>
            <button type="submit">
              <LogOut size={16} />
              Sign out
            </button>
          </form>
        </div>
      </aside>

      <div className={styles.main}>
        <div className={styles.topbar}>
          <span>Workspace / {tab}</span>

          <span className={styles.localBadge}>
            <span />
            Local workspace
          </span>
        </div>

        {notice && (
          <div
            className={styles.notice}
            role="status"
          >
            {notice}
          </div>
        )}

        {tab === 'Overview' && (
          <>
            <header className={styles.hero}>
              <span className={styles.eyebrow}>
                YOUR PERSONAL WORKSPACE
              </span>

              <h1>Hello, Uravi.</h1>

              <p>
                What are we figuring out today?
              </p>

              <span className={styles.today}>
                {new Date().toLocaleDateString(
                  'en-US',
                  {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  }
                )}
              </span>
            </header>

            <div className={styles.stats}>
              {[
                {
                  value: archive.length,
                  label: 'Case studies',
                },
                {
                  value: data.drafts.length,
                  label: 'Local note drafts',
                },
                {
                  value: data.journal.length,
                  label: 'Journal entries',
                },
                {
                  value: `${completedResearch}/${researchTopics.length}`,
                  label: 'Research documented',
                },
              ].map(stat => (
                <div
                  className={styles.stat}
                  key={stat.label}
                >
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>

            <section className={styles.panel}>
              <h2>Quick actions</h2>

              <div className={styles.quickActions}>
                {[
                  {
                    label: 'Write a new note',
                    tab: 'Field Notes' as Tab,
                    icon: NotebookPen,
                  },
                  {
                    label: 'Explore case studies',
                    tab: 'Projects' as Tab,
                    icon: FolderOpen,
                  },
                  {
                    label: 'Record today’s thoughts',
                    tab: 'Private journal' as Tab,
                    icon: BookOpen,
                  },
                  {
                    label: 'Update research progress',
                    tab: 'Research log' as Tab,
                    icon: FlaskConical,
                  },
                ].map(action => {
                  const Icon = action.icon;

                  return (
                    <button
                      key={action.label}
                      onClick={() =>
                        navigate(action.tab)
                      }
                    >
                      <Icon size={20} />
                      {action.label}
                      <ArrowUpRight size={15} />
                    </button>
                  );
                })}
              </div>
            </section>

            <section className={styles.panel}>
              <h2>Recently written</h2>

              {data.journal.length === 0 ? (
                <p className={styles.muted}>
                  Nothing recorded yet. Start with
                  something you learned today.
                </p>
              ) : (
                data.journal.slice(0, 4).map(entry => (
                  <button
                    className={styles.recentEntry}
                    key={entry.id}
                    onClick={() => {
                      navigate('Private journal');
                      openEntry(entry);
                    }}
                  >
                    <strong>{entry.title}</strong>
                    <small>
                      {formatDate(entry.updated)}
                    </small>
                  </button>
                ))
              )}
            </section>

            <section className={styles.panel}>
              <span className={styles.eyebrow}>
                A LITTLE REMINDER
              </span>

              <h2>
                Not everything needs to become
                something public.
              </h2>

              <p className={styles.muted}>
                Some ideas are worth exploring
                simply because you are curious.
              </p>
            </section>
          </>
        )}

        {tab === 'Projects' && (
          <>
            <header className={styles.sectionHeader}>
              <span className={styles.eyebrow}>
                CONTENT / CASE STUDIES
              </span>

              <h1>Projects</h1>

              <p>
                Your existing portfolio archive.
              </p>
            </header>

            <div className={styles.search}>
              <Search size={18} />
              <input
                aria-label="Search projects"
                placeholder="Search projects..."
                value={query}
                onChange={event =>
                  setQuery(event.target.value)
                }
              />
            </div>

            <div className={styles.projectGrid}>
              {filteredProjects.map(project => (
                <article
                  className={styles.projectCard}
                  key={project.id}
                >
                  <div className={styles.projectMeta}>
                    <span>{project.kind}</span>
                    <span>{project.status}</span>
                  </div>

                  <h2>{project.title}</h2>
                  <p>{project.summary}</p>

                  <div className={styles.cardActions}>
                    <Link
                      href={`/projects/${project.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View case study
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {filteredProjects.length === 0 && (
              <p className={styles.muted}>
                No matching projects.
              </p>
            )}

            <a
              className={styles.secondaryButton}
              href={`${repository}/edit/main/src/data/archive.ts`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={16} />
              Edit archive on GitHub
              <ArrowUpRight size={14} />
            </a>
          </>
        )}

        {(tab === 'Private journal' ||
          tab === 'Field Notes') && (
          <>
            <header className={styles.sectionHeader}>
              <span className={styles.eyebrow}>
                {tab === 'Private journal'
                  ? 'PERSONAL / REFLECTIONS'
                  : 'CONTENT / WRITING'}
              </span>

              <h1>{tab}</h1>

              <p>
                {tab === 'Private journal'
                  ? 'A space for thoughts that do not need an audience.'
                  : 'Explore ideas and prepare your next published note.'}
              </p>
            </header>

            <div className={styles.storageWarning}>
              Saved in this browser only. Not
              encrypted, synchronized or published.
              Avoid storing confidential information.
            </div>

            <div className={styles.editorLayout}>
              <section className={styles.editor}>
                <div className={styles.editorToolbar}>
                  <span>
                    {editingId
                      ? 'Editing entry'
                      : 'New entry'}
                  </span>

                  <button
                    onClick={() => {
                      if (
                        (!title && !body) ||
                        window.confirm(
                          'Discard unsaved changes?'
                        )
                      ) {
                        resetEditor();
                      }
                    }}
                  >
                    <Plus size={15} />
                    New
                  </button>
                </div>

                <input
                  className={styles.titleInput}
                  aria-label="Entry title"
                  placeholder="Untitled"
                  maxLength={180}
                  value={title}
                  onChange={event =>
                    setTitle(event.target.value)
                  }
                />

                <textarea
                  className={styles.bodyInput}
                  aria-label="Entry content"
                  placeholder="Start with a thought..."
                  rows={18}
                  maxLength={100000}
                  value={body}
                  onChange={event =>
                    setBody(event.target.value)
                  }
                />

                <div className={styles.editorFooter}>
                  <small>
                    {
                      body.trim().split(/\s+/)
                        .filter(Boolean).length
                    } words
                  </small>

                  <button
                    className={styles.primaryButton}
                    disabled={
                      !ready ||
                      !body.trim() ||
                      (tab === 'Field Notes' &&
                        !title.trim())
                    }
                    onClick={
                      tab === 'Private journal'
                        ? saveJournal
                        : saveDraft
                    }
                  >
                    <Save size={16} />
                    {tab === 'Private journal'
                      ? 'Save entry'
                      : 'Save draft'}
                  </button>
                </div>
              </section>

              <section className={styles.entryList}>
                <h2>
                  {tab === 'Private journal'
                    ? 'Your entries'
                    : 'Your drafts'}
                </h2>

                <div className={styles.search}>
                  <Search size={15} />

                  <input
                    aria-label="Search entries"
                    placeholder="Search..."
                    value={query}
                    onChange={event =>
                      setQuery(event.target.value)
                    }
                  />
                </div>

                {(tab === 'Private journal'
                  ? filteredJournal
                  : filteredDrafts
                ).map(entry => (
                  <article
                    key={entry.id}
                    className={styles.entryCard}
                  >
                    <button
                      className={styles.entryTitle}
                      onClick={() => openEntry(entry)}
                    >
                      <strong>{entry.title}</strong>
                      <small>
                        {formatDate(entry.updated)}
                      </small>
                    </button>

                    <p>{entry.body.slice(0, 100)}</p>

                    <div className={styles.entryActions}>
                      {tab === 'Field Notes' && (
                        <button
                          aria-label={`Export ${entry.title}`}
                          onClick={() =>
                            exportDraft(entry)
                          }
                        >
                          <Download size={15} />
                        </button>
                      )}

                      <button
                        aria-label={`Delete ${entry.title}`}
                        onClick={() =>
                          deleteEntry(
                            entry.id,
                            tab === 'Private journal'
                              ? 'journal'
                              : 'drafts'
                          )
                        }
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </article>
                ))}

                {(tab === 'Private journal'
                  ? filteredJournal
                  : filteredDrafts
                ).length === 0 && (
                  <p className={styles.muted}>
                    No matching entries.
                  </p>
                )}
              </section>
            </div>

            {tab === 'Field Notes' && (
              <a
                className={styles.secondaryButton}
                href={`${repository}/edit/main/src/app/notes/page.tsx`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={16} />
                Manage published notes on GitHub
                <ArrowUpRight size={14} />
              </a>
            )}
          </>
        )}

        {tab === 'Research log' && (
          <>
            <header className={styles.sectionHeader}>
              <span className={styles.eyebrow}>
                LEARNING / EXPLORATION
              </span>

              <h1>Research log</h1>

              <p>
                Curiosity, experimentation and
                documenting what you discover.
              </p>
            </header>

            <section className={styles.panel}>
              <div className={styles.progressHeader}>
                <h2>Research progress</h2>

                <span>
                  {completedResearch} of{' '}
                  {researchTopics.length} documented
                </span>
              </div>

              <progress
                className={styles.progress}
                value={completedResearch}
                max={researchTopics.length}
                aria-label="Research completion"
              />

              <div className={styles.researchRows}>
                {researchTopics.map((topic, index) => (
                  <label
                    className={styles.researchRow}
                    key={topic}
                  >
                    <span className={styles.researchNumber}>
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <strong>{topic}</strong>

                    <select
                      disabled={!ready}
                      value={
                        data.research[topic] ||
                        'Planned'
                      }
                      onChange={event =>
                        persist({
                          ...data,
                          research: {
                            ...data.research,
                            [topic]:
                              event.target
                                .value as ResearchStatus,
                          },
                        })
                      }
                    >
                      {researchStatuses.map(status => (
                        <option key={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </label>
                ))}
              </div>
            </section>
          </>
        )}

        {tab === 'Media library' && (
          <>
            <header className={styles.sectionHeader}>
              <span className={styles.eyebrow}>
                CONTENT / VISUAL EVIDENCE
              </span>

              <h1>Media library</h1>

              <p>
                Project screenshots, illustrations
                and portfolio assets.
              </p>
            </header>

            <div className={styles.projectGrid}>
              {[
                {
                  title: 'Project evidence',
                  path: 'public/projects',
                },
                {
                  title: 'Identity photographs',
                  path: 'public/identity',
                },
                {
                  title: 'Interactive literature',
                  path: 'public/story',
                },
                {
                  title: 'All public assets',
                  path: 'public',
                },
              ].map(folder => (
                <article
                  key={folder.path}
                  className={styles.projectCard}
                >
                  <Images size={26} />

                  <h2>{folder.title}</h2>

                  <p>{folder.path}</p>

                  <a
                    href={`${repository}/tree/main/${folder.path}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Browse assets
                    <ArrowUpRight size={14} />
                  </a>
                </article>
              ))}
            </div>

            <div className={styles.storageWarning}>
              Repository assets may be publicly
              accessible. Never upload credentials,
              private records or unredacted evidence.
            </div>
          </>
        )}

        {tab === 'Publishing history' && (
          <>
            <header className={styles.sectionHeader}>
              <span className={styles.eyebrow}>
                CONTENT / VERSION CONTROL
              </span>

              <h1>Publishing history</h1>

              <p>
                Follow the evolution of your archive.
              </p>
            </header>

            <section className={styles.panel}>
              <Github size={28} />

              <h2>GitHub commit history</h2>

              <p className={styles.muted}>
                Published changes are versioned
                through your existing repository.
                Review commits and deployment
                results before considering a
                change live.
              </p>

              <a
                className={styles.secondaryButton}
                href={`${repository}/commits/main/`}
                target="_blank"
                rel="noopener noreferrer"
              >
                View commit history
                <ArrowUpRight size={14} />
              </a>

              <a
                className={styles.secondaryButton}
                href="https://vercel.com/dashboard"
                target="_blank"
                rel="noopener noreferrer"
              >
                Review deployments
                <ArrowUpRight size={14} />
              </a>
            </section>
          </>
        )}

        {tab === 'Settings' && (
          <>
            <header className={styles.sectionHeader}>
              <span className={styles.eyebrow}>
                WORKSPACE / PREFERENCES
              </span>

              <h1>Settings</h1>

              <p>
                Manage access, local data and backups.
              </p>
            </header>

            <section className={styles.panel}>
              <h2>Account security</h2>

              <div className={styles.securityRow}>
                <CheckCircle2 size={19} />

                <div>
                  <strong>Owner authenticated</strong>
                  <p>
                    Access authorized through GitHub
                    and server-side identity checks.
                  </p>
                </div>
              </div>

              <a
                className={styles.secondaryButton}
                href="https://github.com/settings/security"
                target="_blank"
                rel="noopener noreferrer"
              >
                Manage GitHub security
                <ArrowUpRight size={14} />
              </a>
            </section>

            <section className={styles.panel}>
              <h2>Workspace backups</h2>

              <p className={styles.muted}>
                Journal entries, note drafts and
                research progress are stored in
                this browser. Export backups to
                preserve your work.
              </p>

              <button
                className={styles.secondaryButton}
                disabled={!ready}
                onClick={exportWorkspace}
              >
                <Download size={16} />
                Export workspace
              </button>

              <label className={styles.importLabel}>
                Import workspace backup

                <input
                  type="file"
                  accept=".json,application/json"
                  onChange={event => {
                    const file =
                      event.target.files?.[0];

                    if (file) {
                      void importWorkspace(file);
                    }

                    event.target.value = '';
                  }}
                />
              </label>
            </section>

            <section className={styles.panel}>
              <h2>Local data</h2>

              <p className={styles.muted}>
                Signing out does not erase local
                browser data. On a shared device,
                export your work and clear it
                before leaving.
              </p>

              <button
                className={styles.dangerButton}
                onClick={() => {
                  if (
                    !window.confirm(
                      'Delete all local journal entries, drafts and research progress? This cannot be undone without a backup.'
                    )
                  ) {
                    return;
                  }

                  try {
                    localStorage.removeItem(
                      STORAGE_KEY
                    );

                    setData(emptyData);
                    setReady(true);
                    resetEditor();
                    setNotice(
                      'Local workspace cleared.'
                    );
                  } catch {
                    setNotice(
                      'Unable to clear browser storage.'
                    );
                  }
                }}
              >
                <Trash2 size={16} />
                Clear local workspace
              </button>
            </section>
          </>
        )}

        <footer className={styles.footer}>
          UP / STUDIO
          <span>
            An archive that is never quite finished.
          </span>
        </footer>
      </div>
    </main>
  );
}
