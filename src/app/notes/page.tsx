
import Link from 'next/link';
import publishedNotes from '../../data/published-notes.json';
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

const notes: Note[] = publishedNotes;

const researchQueue = [
  {
    title: 'What makes digital evidence trustworthy?',
    category: 'Digital forensics',
    question:
      'How can investigators establish integrity, reconstruct timelines and distinguish evidence from assumptions?',
  },
  {
    title: 'Can an AI system recognize manipulation?',
    category: 'AI security',
    question:
      'How can systems distinguish legitimate instructions from prompt injection attempts?',
  },
  {
    title: 'What happens when identity becomes digital?',
    category: 'Identity and access',
    question:
      'How do systems establish identity, and what happens when their assumptions are incorrect?',
  },
  {
    title: 'How much can a network reveal?',
    category: 'Network security',
    question:
      'What can network metadata tell us without examining the contents of communications?',
  },
  {
    title: 'How do everyday devices become attack surfaces?',
    category: 'Cybersecurity',
    question:
      'What security assumptions do we make about charging cables, wireless connections and connected devices?',
  },
  {
    title: 'What makes security usable?',
    category: 'Human-centered security',
    question:
      'How can protective controls become part of everyday routines without creating unnecessary barriers?',
  },
  {
    title: 'Can a browser become an investigation workspace?',
    category: 'Digital investigations',
    question:
      'How could browser-based tools make forensic learning more accessible while preserving isolation and privacy?',
  },
  {
    title: 'Where does anonymity end?',
    category: 'Privacy',
    question:
      'How do metadata, behavioral patterns and digital traces affect online anonymity?',
  },
  {
    title: 'How do systems recover from failure?',
    category: 'Infrastructure',
    question:
      'What makes a recovery strategy effective beyond simply maintaining backups?',
  },
  {
    title: 'Can an interface influence trust?',
    category: 'Creative technology',
    question:
      'How do visual design, language and interaction shape the way people trust digital systems?',
  },
  {
    title: 'What happens beyond the screen?',
    category: 'Interactive storytelling',
    question:
      'Can digital experiences encourage people to reflect on their choices, identity and relationship with technology?',
  },
];

export default function NotesPage() {
  return (
    <div className={styles.notebook}>
      <header className={styles.header}>
        <h1>
          Notebook<span>.</span>
        </h1>

        <p>
          Things I&apos;m learning, questions
          I&apos;m exploring, and thoughts
          I want to remember.
        </p>
      </header>

      <section className={styles.entries}>
        <h2>Written down.</h2>

        {notes.map(note => (
          <details
            key={note.id}
            className={styles.entry}
          >
            <summary>
              <div className={styles.entryMeta}>
                <span>{note.date}</span>
                <span>{note.format}</span>
              </div>

              <div className={styles.entryHeading}>
                <h3>{note.title}</h3>
                <p>{note.summary}</p>
              </div>

              <span
                className={styles.plus}
                aria-hidden="true"
              />
            </summary>

            <div className={styles.entryContent}>
              {note.sections.map((section, index) => (
                <section key={index}>
                  <h4>{section.title}</h4>

                  <p>{section.text}</p>

                  {section.code && (
                    <pre>
                      <code>{section.code}</code>
                    </pre>
                  )}
                </section>
              ))}

              {note.takeaway && (
                <blockquote>
                  {note.takeaway}
                </blockquote>
              )}

              {note.related && (
                <Link
                  href={note.related}
                  className={styles.related}
                >
                  Related project
                </Link>
              )}

              {note.references &&
                note.references.length > 0 && (
                  <div className={styles.references}>
                    <h4>Further reading</h4>

                    {note.references.map(reference => (
                      <a
                        key={reference.url}
                        href={reference.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {reference.title}
                      </a>
                    ))}
                  </div>
                )}
            </div>
          </details>
        ))}
      </section>

      <section className={styles.questions}>
        <h2>
          Things I&apos;m still
          <em> wondering about.</em>
        </h2>

        <p className={styles.questionsIntro}>
          Not everything has an answer yet.
          These are questions I&apos;d like
          to explore.
        </p>

        <div className={styles.questionList}>
          {researchQueue.map(item => (
            <details
              className={styles.question}
              key={item.title}
            >
              <summary>
                <span>{item.title}</span>

                <span
                  className={styles.plus}
                  aria-hidden="true"
                />
              </summary>

              <div className={styles.questionContent}>
                <small>{item.category}</small>
                <p>{item.question}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <p>Always a work in progress.</p>

        <Link href="/work">
          Explore my projects
        </Link>
      </footer>
    </div>
  );
}
