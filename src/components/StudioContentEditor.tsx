
'use client';

import { useState } from 'react';
import styles from './StudioContentEditor.module.css';

type Collection = 'projects' | 'notes';

type Entry = {
  id: string;
  title: string;
  [key: string]: unknown;
};

export default function StudioContentEditor() {
  const [collection, setCollection] =
    useState<Collection>('projects');

  const [entries, setEntries] = useState<Entry[]>([]);
  const [sha, setSha] = useState<string | null>(null);
  const [selected, setSelected] = useState('');
  const [draft, setDraft] = useState('');
  const [loaded, setLoaded] = useState(false);
  const [busy, setBusy] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [message, setMessage] = useState('');
  const [commitUrl, setCommitUrl] = useState('');

  async function load(next: Collection) {
    if (dirty && !window.confirm(
      'Discard unpublished changes?'
    )) return;

    setBusy(true);
    setMessage('');
    setCommitUrl('');
    setLoaded(false);
    setCollection(next);

    try {
      const response = await fetch(
        `/api/studio/content?collection=${next}`,
        { cache: 'no-store' }
      );

      const result = await response.json();

      if (!response.ok || !Array.isArray(result.data)) {
        throw new Error(
          result.error || 'Unable to load content'
        );
      }

      setEntries(result.data);
      setSha(result.sha);
      setSelected('');
      setDraft('');
      setDirty(false);
      setLoaded(true);
      setMessage(`${result.data.length} entries loaded.`);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : 'Unable to load content'
      );
    } finally {
      setBusy(false);
    }
  }

  function selectEntry(entry: Entry) {
    if (dirty && !window.confirm(
      'Discard unpublished changes?'
    )) return;

    setSelected(entry.id);
    setDraft(JSON.stringify(entry, null, 2));
    setDirty(false);
    setMessage('');
  }

  function createEntry() {
    if (dirty && !window.confirm(
      'Discard unpublished changes?'
    )) return;

    const id = `entry-${Date.now()}`;

    const entry = collection === 'notes'
      ? {
          id,
          title: 'Untitled note',
          category: 'Technology',
          format: 'Reflection',
          date: new Date().toISOString().slice(0, 10),
          summary: '',
          tags: [],
          sections: [{ title: 'Introduction', text: '' }],
          takeaway: '',
        }
      : {
          id,
          title: 'Untitled project',
          subtitle: '',
          kind: 'Technology',
          date: String(new Date().getFullYear()),
          status: 'Ongoing',
          summary: '',
          detail: '',
          tools: '',
          role: '',
          environment: '',
          featured: false,
          sections: [],
          technical: [],
          accessibility: '',
          confidentiality: '',
          reflection: [],
          lessons: [],
          limitations: [],
          next: [],
        };

    setSelected('');
    setDraft(JSON.stringify(entry, null, 2));
    setDirty(true);
    setMessage('Complete the entry before publishing.');
  }

  async function publish(next: Entry[]) {
    if (!window.confirm(
      'Publish this content to the public website? ' +
      'This creates a GitHub commit and may trigger a deployment.'
    )) return;

    setBusy(true);
    setMessage('');
    setCommitUrl('');

    try {
      const response = await fetch(
        '/api/studio/content',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            collection,
            expectedSha: sha,
            confirmed: true,
            data: next,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        const issues = Array.isArray(result.issues)
          ? result.issues.map(
              (issue: {
                path: string;
                message: string;
              }) => `${issue.path}: ${issue.message}`
            ).join('\n')
          : '';

        throw new Error(
          `${result.error || 'Publishing failed'}\n${issues}`
        );
      }

      setEntries(next);
      setSha(result.sha);
      setDirty(false);
      setSelected('');
      setDraft('');
      setCommitUrl(result.url);
      setMessage(
        'Published to GitHub. Vercel deployment is pending.'
      );
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : 'Publishing failed'
      );
    } finally {
      setBusy(false);
    }
  }

  function saveEntry() {
    try {
      const entry = JSON.parse(draft) as Entry;

      if (
        !entry ||
        typeof entry.id !== 'string' ||
        typeof entry.title !== 'string'
      ) {
        throw new Error('An ID and title are required.');
      }

      if (selected && entry.id !== selected) {
        throw new Error(
          'Existing entry IDs cannot be changed.'
        );
      }

      if (
        !selected &&
        entries.some(item => item.id === entry.id)
      ) {
        throw new Error('This entry ID already exists.');
      }

      const next = selected
        ? entries.map(item =>
            item.id === selected ? entry : item
          )
        : [...entries, entry];

      void publish(next);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : 'Invalid content'
      );
    }
  }

  function deleteEntry() {
    if (!selected) return;

    if (collection === 'projects') {
      setMessage(
        'Project deletion is disabled to preserve existing links.'
      );
      return;
    }

    if (!window.confirm('Remove this published note?')) {
      return;
    }

    void publish(
      entries.filter(entry => entry.id !== selected)
    );
  }

  return (
    <section className={styles.editor}>
      <header className={styles.header}>
        <span>STUDIO / PUBLISHING</span>
        <h1>Manage the archive.</h1>
        <p>
          Edit public content and publish directly
          to your portfolio repository.
        </p>
      </header>

      <div className={styles.warning}>
        Published content is public. Never include
        credentials, private records or personal journal
        entries. GitHub retains commit history.
      </div>

      <div className={styles.toolbar}>
        <button
          disabled={busy}
          onClick={() => load('projects')}
          aria-pressed={collection === 'projects'}
        >
          Projects
        </button>

        <button
          disabled={busy}
          onClick={() => load('notes')}
          aria-pressed={collection === 'notes'}
        >
          Field Notes
        </button>

        <button
          disabled={busy}
          onClick={() => load(collection)}
        >
          Reload
        </button>

        <button
          disabled={busy || !loaded}
          onClick={createEntry}
        >
          + New entry
        </button>
      </div>

      {busy && <p role="status">Working...</p>}

      {message && (
        <div className={styles.message} role="status">
          {message}
        </div>
      )}

      {commitUrl && (
        <a
          href={commitUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          View published commit ↗
        </a>
      )}

      {loaded && (
        <div className={styles.layout}>
          <aside className={styles.entries}>
            <h2>{entries.length} entries</h2>

            {entries.map(entry => (
              <button
                key={entry.id}
                disabled={busy}
                aria-pressed={selected === entry.id}
                onClick={() => selectEntry(entry)}
              >
                <strong>{entry.title}</strong>
                <small>{entry.id}</small>
              </button>
            ))}
          </aside>

          <div className={styles.workspace}>
            {draft ? (
              <>
                <div className={styles.editorHeading}>
                  <h2>Content editor</h2>
                  <span>
                    {dirty ? 'Unpublished changes' : 'Saved'}
                  </span>
                </div>

                <label htmlFor="content-json">
                  Entry content
                </label>

                <textarea
                  id="content-json"
                  spellCheck={false}
                  disabled={busy}
                  value={draft}
                  onChange={event => {
                    setDraft(event.target.value);
                    setDirty(true);
                  }}
                />

                <div className={styles.actions}>
                  <button
                    disabled={busy || !dirty}
                    onClick={saveEntry}
                  >
                    Publish changes
                  </button>

                  {selected && collection === 'notes' && (
                    <button
                      disabled={busy}
                      onClick={deleteEntry}
                    >
                      Delete note
                    </button>
                  )}
                </div>
              </>
            ) : (
              <p>
                Select an entry or create a new one.
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
