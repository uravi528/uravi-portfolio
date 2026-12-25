
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { archive, getProject } from '@/data/archive';
import ProjectPreview from '@/components/ProjectPreview';
import ProjectEvidence from '@/components/ProjectEvidence';
import styles from './project.module.css';

type PageProps = {
  params: Promise<{ id: string }>;
};

type Story = {
  intro: string;
  question: string;
  context: string;
  demoTitle: string;
  demoCaption: string;
  highlights: {
    value: string;
    label: string;
  }[];
  steps: string[];
  takeaway: string;
};

const stories: Record<string, Story> = {
  'community-portal': {
    intro:
      'My first bot started with a spreadsheet and a question I kept hearing.',
    question:
      'Why was finding information so difficult?',
    context:
      'Our team already had the information people needed. But finding it meant opening spreadsheets, searching through records or messaging someone from the team. I wanted to make that easier.',
    demoTitle: 'What if they could just ask?',
    demoCaption:
      'Try the bot using fictional community records.',
    highlights: [
      {
        value: 'One chat',
        label: 'Instead of searching through spreadsheets'
      },
      {
        value: 'Existing data',
        label: 'No additional database needed'
      },
      {
        value: 'Self-service',
        label: 'Information available without asking the team'
      }
    ],
    steps: [
      'Telegram',
      'Apps Script',
      'Google Sheets'
    ],
    takeaway:
      'I knew the system. They didn’t.'
  },

  'undefined-thread': {
    intro:
      'A story about connection, uncertainty and the strange feeling of being understood by something that doesn’t know you.',
    question:
      'What happens when the interface becomes part of the story?',
    context:
      'I wanted the reader to experience uncertainty rather than simply read about it. Choices disappear, endings change, and the story begins to question the person interacting with it.',
    demoTitle: 'Follow the thread.',
    demoCaption:
      'An interactive narrative built with Twine.',
    highlights: [
      {
        value: 'You',
        label: 'The reader becomes the protagonist'
      },
      {
        value: 'Choices',
        label: 'Not every decision leads where you expect'
      },
      {
        value: 'Beyond',
        label: 'The story continues past its apparent ending'
      }
    ],
    steps: [
      'February',
      'March',
      'April',
      'May',
      'Graduation',
      'Beyond'
    ],
    takeaway:
      'An interface can tell a story without saying a word.'
  },

  'digital-investigations': {
    intro:
      'Exploring the evidence left behind by ordinary digital activity.',
    question:
      'What does a file leave behind?',
    context:
      'I simulated a local file transfer and examined the traces it created. Instead of relying on a single artifact, I compared command histories, file metadata, network connections and hashes.',
    demoTitle: 'Follow the evidence.',
    demoCaption:
      'A controlled investigation demonstration, not a real-world compromise.',
    highlights: [
      {
        value: 'SHA-256',
        label: 'Comparing file contents'
      },
      {
        value: 'Metadata',
        label: 'Understanding file activity'
      },
      {
        value: 'History',
        label: 'Reconstructing observed actions'
      }
    ],
    steps: [
      'Activity',
      'Collect',
      'Verify',
      'Compare',
      'Report'
    ],
    takeaway:
      'Evidence tells us something. Not everything.'
  },

  'windows-pki': {
    intro:
      'Learning what happens behind the little lock in a browser.',
    question:
      'Encryption is one thing. But who are we trusting?',
    context:
      'Through certificate and HTTPS configuration exercises, I explored how a browser establishes trust in a server and why an encrypted connection alone does not establish identity.',
    demoTitle: 'Would you trust this certificate?',
    demoCaption:
      'An educational certificate inspection exercise.',
    highlights: [
      {
        value: '443',
        label: 'HTTPS server binding'
      },
      {
        value: 'TLS',
        label: 'Protected communication'
      },
      {
        value: 'Trust',
        label: 'Validating the server identity'
      }
    ],
    steps: [
      'Certificate',
      'Web server',
      'Browser validation',
      'Connection'
    ],
    takeaway:
      'A secure connection still needs a trusted identity.'
  },

  'network-analysis': {
    intro:
      'Understanding network behavior through observations, numbers and a little skepticism.',
    question:
      'How much can we learn without capturing packets?',
    context:
      'I used basic network diagnostics and a separate supplied traffic dataset to examine connectivity, protocol distribution and traffic volume. The challenge was understanding what those observations could actually support.',
    demoTitle: 'Look closer at the traffic.',
    demoCaption:
      'Explore findings from the supplied dataset.',
    highlights: [
      {
        value: '300',
        label: 'Traffic records examined'
      },
      {
        value: '70.33%',
        label: 'Records using TCP'
      },
      {
        value: '23.67%',
        label: 'Records using UDP'
      }
    ],
    steps: [
      'Observe',
      'Organize',
      'Visualize',
      'Interpret'
    ],
    takeaway:
      'Finding a pattern is not the same as finding its cause.'
  },

  'ai-model-evaluation': {
    intro:
      'My first professional experience with AI taught me to question its answers.',
    question:
      'What makes an AI response good?',
    context:
      'During my time working in AI model testing, I learned to examine responses against specific requirements instead of judging them by how confident or polished they sounded.',
    demoTitle: 'You be the evaluator.',
    demoCaption:
      'An independently created example using fictional evaluation material.',
    highlights: [
      {
        value: 'Accuracy',
        label: 'Is the information correct?'
      },
      {
        value: 'Instructions',
        label: 'Did it actually follow the request?'
      },
      {
        value: 'Clarity',
        label: 'Can someone understand the answer?'
      }
    ],
    steps: [
      'Prompt',
      'Response',
      'Evaluate',
      'Explain'
    ],
    takeaway:
      'A convincing answer is not necessarily a correct one.'
  },

  'hueman-gallery': {
    intro:
      'A place where my interest in technology meets my love for photography.',
    question:
      'How do we preserve the human behind a photograph?',
    context:
      'HUEMAN began as a photography project. Building its digital experience gave me another way to think about storytelling, presentation and how people connect with their own memories.',
    demoTitle: 'The human experience.',
    demoCaption:
      'Photography, storytelling and an evolving digital platform.',
    highlights: [
      {
        value: 'People',
        label: 'At the center of every story'
      },
      {
        value: 'Photography',
        label: 'Preserving moments'
      },
      {
        value: 'Technology',
        label: 'Supporting the creative process'
      }
    ],
    steps: [
      'Capture',
      'Curate',
      'Share'
    ],
    takeaway:
      'The technology should never overshadow the person.'
  }
};

export function generateStaticParams() {
  return archive.map(project => ({
    id: project.id
  }));
}

export async function generateMetadata({
  params
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const project = getProject(id);

  if (!project) {
    return { title: 'Project not found' };
  }

  return {
    title: `${project.title} | Uravi Patel`,
    description: project.summary
  };
}

function Expandable({
  title,
  children
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <details className={styles.expandable}>
      <summary>
        <span>{title}</span>
        <span
          className={styles.expandIcon}
          aria-hidden="true"
        />
      </summary>

      <div className={styles.expandedContent}>
        {children}
      </div>
    </details>
  );
}

export default async function ProjectPage({
  params
}: PageProps) {
  const { id } = await params;
  const project = getProject(id);

  if (!project) {
    notFound();
  }

  const story: Story = stories[id] ?? {
    intro: project.subtitle,
    question: 'About this project',
    context: project.summary,
    demoTitle: 'Explore the project',
    demoCaption: '',
    highlights: [],
    steps: [],
    takeaway: project.lessons[0] ?? ''
  };

  const index = archive.findIndex(
    item => item.id === id
  );

  const nextProject =
    archive[(index + 1) % archive.length];

  const tools = project.tools
    .split('·')
    .map(tool => tool.trim())
    .filter(Boolean);

  return (
    <main
      className={styles.projectPage}
      data-project={id}
    >
      <a
        href="#case-study-content"
        className={styles.skipLink}
      >
        Skip to project
      </a>

      <div className={styles.topBar}>
        <Link href="/work">
          All work
        </Link>

        <span>{project.date}</span>
      </div>

      <header className={styles.hero}>
        <div className={styles.heroMain}>
          <p className={styles.category}>
            {project.kind}
          </p>

          <h1>{project.title}</h1>

          <p className={styles.intro}>
            {story.intro}
          </p>

          {project.external && (
            <a
              href={project.external}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.projectLink}
            >
              Visit project
            </a>
          )}
        </div>

        <dl className={styles.metadata}>
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>

          <div>
            <dt>Tools</dt>
            <dd>
              {tools.map(tool => (
                <span key={tool}>{tool}</span>
              ))}
            </dd>
          </div>

          <div>
            <dt>Status</dt>
            <dd>{project.status}</dd>
          </div>
        </dl>
      </header>

      <article
        id="case-study-content"
        tabIndex={-1}
        className={styles.content}
      >
        <section className={styles.showcase}>
          <div className={styles.preview}>
            <ProjectPreview id={id} />
          </div>

          <p className={styles.caption}>
            {story.demoCaption}
          </p>
        </section>

        <section
          className={`${styles.context} ${styles.reveal}`}
        >
          <h2>{story.question}</h2>

          <p>{story.context}</p>
        </section>

        {story.highlights.length > 0 && (
          <section
            aria-label="Project highlights"
            className={`${styles.highlights} ${styles.reveal}`}
          >
            {story.highlights.map(item => (
              <div
                className={styles.highlight}
                key={item.value}
              >
                <strong>{item.value}</strong>
                <p>{item.label}</p>
              </div>
            ))}
          </section>
        )}

        {story.steps.length > 0 && (
          <section
            className={`${styles.workflow} ${styles.reveal}`}
          >
            <h2>
              {id === 'undefined-thread'
                ? 'Through the months'
                : 'A closer look'}
            </h2>

            <ol className={styles.steps}>
              {story.steps.map(step => (
                <li key={step}>
                  <span className={styles.stepDot} />
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <p className={styles.caption}>
              Simplified conceptual overview
            </p>
          </section>
        )}

        <section
          className={`${styles.evidence} ${styles.reveal}`}
        >
          <h2>Behind the scenes</h2>

          <ProjectEvidence id={id} />
        </section>

        <section
          className={`${styles.takeaway} ${styles.reveal}`}
        >
          <p>Something that stayed with me</p>

          <h2>{story.takeaway}</h2>
        </section>

        <section
          className={`${styles.reflection} ${styles.reveal}`}
        >
          <h2>A personal note.</h2>

          {project.reflection
            .slice(0, 1)
            .map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}

          {project.reflection.length > 1 && (
            <Expandable title="More thoughts">
              {project.reflection
                .slice(1)
                .map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
            </Expandable>
          )}

          <span className={styles.signature}>
            Uravi
          </span>
        </section>

        <section className={styles.documentation}>
          <h2>For the curious.</h2>

          <Expandable title="The development process">
            <p>{project.detail}</p>

            {project.sections.map(section => (
              <div key={section.title}>
                <h3>{section.title}</h3>

                <p>{section.text}</p>

                {section.points && (
                  <ul>
                    {section.points.map(point => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </Expandable>

          <Expandable title="Technical details">
            <p>{project.environment}</p>

            {project.technical.map(item => (
              <div key={item.name}>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </Expandable>

          <Expandable title="Accessibility and privacy">
            <h3>Accessibility</h3>
            <p>{project.accessibility}</p>

            <h3>Confidentiality</h3>
            <p>{project.confidentiality}</p>
          </Expandable>

          <Expandable title="What I learned">
            <ul>
              {project.lessons.map(lesson => (
                <li key={lesson}>{lesson}</li>
              ))}
            </ul>
          </Expandable>

          <Expandable title="Limitations">
            <ul>
              {project.limitations.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Expandable>

          <Expandable title="Ideas for the future">
            <ul>
              {project.next.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              These are proposed improvements,
              not completed features.
            </p>
          </Expandable>
        </section>
      </article>

      <footer className={styles.footer}>
        {nextProject && nextProject.id !== id && (
          <Link
            href={`/projects/${nextProject.id}`}
            className={styles.nextProject}
          >
            <span>Up next</span>
            <h2>{nextProject.title}</h2>
          </Link>
        )}

        <Link href="/work">
          Browse all work
        </Link>
      </footer>
    </main>
  );
}
