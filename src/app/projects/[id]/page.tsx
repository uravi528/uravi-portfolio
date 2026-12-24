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
    return {
      title: 'Project not found'
    };
  }

  return {
    title: `${project.title} | Uravi Patel`,
    description: project.summary
  };
}

const architectures: Record<
  string,
  {
    title: string;
    description: string;
    nodes: {
      name: string;
      detail: string;
    }[];
  }
> = {
  'community-portal': {
    title: 'From conversation to information',
    description:
      'A simplified representation of the application architecture. No private infrastructure identifiers are displayed.',
    nodes: [
      {
        name: 'Community member',
        detail: 'Telegram messages and inline interactions'
      },
      {
        name: 'Telegram Bot API',
        detail: 'HTTPS webhook and message delivery'
      },
      {
        name: 'Google Apps Script',
        detail: 'Request routing, state and application logic'
      },
      {
        name: 'Google Sheets',
        detail: 'Existing records and individual preferences'
      },
      {
        name: 'Scheduled triggers',
        detail: 'Reminders, reporting and automated workflows'
      }
    ]
  },

  'undefined-thread': {
    title: 'The structure of uncertainty',
    description:
      'A conceptual view of the narrative progression. The actual experience contains branching interactions and unexpected transitions.',
    nodes: [
      {
        name: 'February',
        detail: 'Entering the experience'
      },
      {
        name: 'March',
        detail: 'The narrative develops'
      },
      {
        name: 'April',
        detail: 'Connections and uncertainty'
      },
      {
        name: 'May',
        detail: 'Approaching a transition'
      },
      {
        name: 'Graduation',
        detail: 'An apparent conclusion'
      },
      {
        name: 'Beyond',
        detail: 'The experience continues'
      }
    ]
  },

  'digital-investigations': {
    title: 'From activity to evidence',
    description:
      'A conceptual investigation workflow emphasizing corroboration and responsible interpretation.',
    nodes: [
      {
        name: 'Simulated activity',
        detail: 'Controlled local file transfer'
      },
      {
        name: 'Artifact collection',
        detail: 'Files, histories, timestamps and connections'
      },
      {
        name: 'Integrity verification',
        detail: 'SHA-256 file-content comparisons'
      },
      {
        name: 'Corroboration',
        detail: 'Compare observations across artifacts'
      },
      {
        name: 'Investigation report',
        detail: 'Findings, uncertainty and limitations'
      }
    ]
  },

  'windows-pki': {
    title: 'How digital trust is established',
    description:
      'A simplified certificate trust model. This diagram is educational and does not represent a production certificate authority.',
    nodes: [
      {
        name: 'Certificate authority',
        detail: 'Trusted certificate issuer'
      },
      {
        name: 'Server certificate',
        detail: 'Public key and server identity'
      },
      {
        name: 'Web server',
        detail: 'HTTPS binding and protected private key'
      },
      {
        name: 'Client validation',
        detail: 'Identity, validity and issuer trust'
      },
      {
        name: 'TLS connection',
        detail: 'Authenticated and encrypted communication'
      }
    ]
  },

  'network-analysis': {
    title: 'Observations before conclusions',
    description:
      'Live diagnostic observations and the supplied traffic dataset were separate sources of evidence.',
    nodes: [
      {
        name: 'Live diagnostics',
        detail: 'ipconfig, ping and traceroute'
      },
      {
        name: 'Supplied dataset',
        detail: '300 independent traffic records'
      },
      {
        name: 'Data organization',
        detail: 'Protocol counts and recorded byte volumes'
      },
      {
        name: 'Visualization',
        detail: 'Excel charts and interval comparisons'
      },
      {
        name: 'Interpretation',
        detail: 'Supported findings and evidence limitations'
      }
    ]
  },

  'ai-model-evaluation': {
    title: 'An evaluation workflow',
    description:
      'An independently designed educational model of AI evaluation, not a reproduction of proprietary professional workflows.',
    nodes: [
      {
        name: 'Task requirements',
        detail: 'Identify the intended outcome'
      },
      {
        name: 'Model response',
        detail: 'Examine the generated output'
      },
      {
        name: 'Evaluation criteria',
        detail: 'Assess separate dimensions of quality'
      },
      {
        name: 'Critical analysis',
        detail: 'Identify errors and inconsistencies'
      },
      {
        name: 'Evaluation rationale',
        detail: 'Communicate the assessment clearly'
      }
    ]
  },

  'hueman-gallery': {
    title: 'Technology supporting creativity',
    description:
      'A conceptual platform architecture combining existing gallery infrastructure with planned client and Studio functionality.',
    nodes: [
      {
        name: 'Public experience',
        detail: 'Photography stories and discovery'
      },
      {
        name: 'Client experience',
        detail: 'Galleries and planned collaboration tools'
      },
      {
        name: 'React application',
        detail: 'TypeScript interfaces and workflows'
      },
      {
        name: 'Supabase',
        detail: 'Application data, authentication and media'
      },
      {
        name: 'Photographer Studio',
        detail: 'Planned content and client management'
      }
    ]
  }
};

function Architecture({ id }: { id: string }) {
  const architecture = architectures[id];

  if (!architecture) return null;

  return (
    <figure className={styles.architecture}>
      <figcaption className={styles.diagramHeading}>
        <span>CONCEPTUAL DIAGRAM</span>
        <h3>{architecture.title}</h3>
        <p>{architecture.description}</p>
      </figcaption>

      <ol className={styles.flow}>
        {architecture.nodes.map((node, index) => (
          <li
            className={styles.flowItem}
            key={node.name}
          >
            <span className={styles.nodeNumber}>
              {String(index + 1).padStart(2, '0')}
            </span>

            <div className={styles.nodeContent}>
              <strong>{node.name}</strong>
              <span>{node.detail}</span>
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}

function SectionLabel({
  number,
  children
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <div className={styles.sectionLabel}>
      <span>{number}</span>
      <span>{children}</span>
    </div>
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

  const projectIndex = archive.findIndex(
    item => item.id === id
  );

  const nextProject =
    archive[(projectIndex + 1) % archive.length];

  const relatedProjects = archive
    .filter(item => item.id !== id)
    .sort(
      (a, b) =>
        Number(b.kind === project.kind) -
        Number(a.kind === project.kind)
    )
    .slice(0, 3);

  const projectNumber = String(
    projectIndex + 1
  ).padStart(2, '0');

 
const chapters = [
  {
    id: 'overview',
    label: 'Overview'
  },
  {
    id: 'development',
    label: 'The process'
  },
  {
    id: 'architecture',
    label: 'Architecture'
  },
  {
    id: 'experience',
    label: 'Explore the project'
  },
  {
    id: 'technical',
    label: 'Technical details'
  },
  {
    id: 'evidence',
    label: 'Development evidence'
  },
  {
    id: 'responsibility',
    label: 'Design & responsibility'
  },
  {
    id: 'reflection',
    label: 'Personal reflection'
  },
  {
    id: 'lessons',
    label: 'What I learned'
  },
  {
    id: 'limitations',
    label: 'Limitations'
  },
  {
    id: 'next',
    label: 'What comes next'
  }
];


  return (
    <main className={styles.projectPage}>
      <a
        href="#case-study-content"
        className={styles.skipLink}
      >
        Skip to case study
      </a>

      <div className={styles.topBar}>
        <Link
          href="/work"
          className={styles.backLink}
        >
          <span aria-hidden="true">←</span>
          Back to archive
        </Link>

        <span className={styles.archiveIndex}>
          UP / WORK / {projectNumber}
        </span>
      </div>

      <header className={styles.hero}>
        <div className={styles.heroMain}>
          <p className={styles.eyebrow}>
            {project.kind} / {project.date}
          </p>

          <p className={styles.projectSubtitle}>
            {project.subtitle}
          </p>

          <h1>{project.title}</h1>

          <p className={styles.heroSummary}>
            {project.summary}
          </p>

          <div className={styles.heroActions}>
            <a
              href="#development"
              className={styles.primaryLink}
            >
              Read the case study
              <span aria-hidden="true">↓</span>
            </a>

            {project.external ? (
              <a
                href={project.external}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondaryLink}
              >
                Visit project
                <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <a
                href="#experience"
                className={styles.secondaryLink}
              >
                Explore project
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>

        <div
          className={styles.heroNumber}
          aria-hidden="true"
        >
          {projectNumber}
        </div>
      </header>

      <dl className={styles.metadata}>
        <div>
          <dt>MY ROLE</dt>
          <dd>{project.role}</dd>
        </div>

        <div>
          <dt>ENVIRONMENT</dt>
          <dd>{project.environment}</dd>
        </div>

        <div>
          <dt>STATUS</dt>
          <dd>{project.status}</dd>
        </div>

        <div>
          <dt>DISCIPLINE</dt>
          <dd>{project.kind}</dd>
        </div>
      </dl>

      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <nav
            className={styles.chapterNav}
            aria-label="Case study chapters"
          >
            <p>IN THIS CASE STUDY</p>

            {chapters.map((chapter, index) => (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
              >
                <span>
                  {String(index + 1).padStart(2, '0')}
                </span>

                {chapter.label}
              </a>
            ))}
          </nav>
        </aside>

        <article
          id="case-study-content"
          className={styles.content}
          tabIndex={-1}
        >
          <section
            id="overview"
            className={styles.section}
          >
            <SectionLabel number="01">
              THE OVERVIEW
            </SectionLabel>

            <h2>Where it began.</h2>

            <p className={styles.lead}>
              {project.detail}
            </p>

            <div className={styles.tools}>
              {project.tools.split('·').map(tool => (
                <span key={tool.trim()}>
                  {tool.trim()}
                </span>
              ))}
            </div>
          </section>

          <section
            id="development"
            className={styles.section}
          >
            <SectionLabel number="02">
              THE PROCESS
            </SectionLabel>

            <h2>Behind the project.</h2>

            <div className={styles.storyChapters}>
              {project.sections.map(
                (section, index) => (
                  <section
                    key={section.title}
                    className={styles.storyChapter}
                  >
                    <span
                      className={styles.chapterNumber}
                    >
                      {String(index + 1).padStart(
                        2,
                        '0'
                      )}
                    </span>

                    <div>
                      <h3>{section.title}</h3>

                      <p>{section.text}</p>

                      {section.points && (
                        <ul
                          className={styles.pointList}
                        >
                          {section.points.map(point => (
                            <li key={point}>
                              {point}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </section>
                )
              )}
            </div>
          </section>

          <section
            id="architecture"
            className={styles.section}
          >
            <SectionLabel number="03">
              UNDER THE HOOD
            </SectionLabel>

            <h2>How it comes together.</h2>

            <Architecture id={project.id} />
          </section>

          <section
            id="experience"
            className={styles.section}
          >
            <SectionLabel number="04">
              INTERACTIVE EXPERIENCE
            </SectionLabel>

            <h2>Explore it yourself.</h2>

            <p>
              {id === 'undefined-thread'
                ? 'Experience the interactive narrative and explore its relationship between reader, story and interface.'
                : 'Explore an educational representation of the project. Demonstrations are separate from private or production systems.'}
            </p>

            <div className={styles.preview}>
              <ProjectPreview id={project.id} />
            </div>
          </section>

          <section
            id="technical"
            className={styles.section}
          >
            <SectionLabel number="05">
              TECHNICAL BREAKDOWN
            </SectionLabel>

            <h2>The technology behind it.</h2>

            <div className={styles.technicalGrid}>
              {project.technical.map(
                (item, index) => (
                  <div
                    className={styles.technicalCard}
                    key={item.name}
                  >
                    <span>
                      TECH /{' '}
                      {String(index + 1).padStart(
                        2,
                        '0'
                      )}
                    </span>

                    <h3>{item.name}</h3>

                    <p>{item.description}</p>
                  </div>
                )
              )}
            </div>
          </section>

         
<section
  id="evidence"
  className={styles.section}
>
  <SectionLabel number="06">
    DEVELOPMENT EVIDENCE
  </SectionLabel>

  <ProjectEvidence id={project.id} />
</section>

<section
  id="responsibility"
  className={styles.section}
>

            <SectionLabel number="07">
              DESIGN & RESPONSIBILITY
            </SectionLabel>

            <h2>Thinking beyond functionality.</h2>

            <div
              className={styles.responsibilityGrid}
            >
              <div
                className={styles.responsibilityCard}
              >
                <span>01 / HUMAN-CENTERED DESIGN</span>

                <h3>Accessibility</h3>

                <p>{project.accessibility}</p>
              </div>

              <div
                className={styles.responsibilityCard}
              >
                <span>02 / INFORMATION RESPONSIBILITY</span>

                <h3>Confidentiality</h3>

                <p>{project.confidentiality}</p>
              </div>
            </div>
          </section>

          <section
            id="reflection"
            className={styles.section}
          >
            <SectionLabel number="08">
              A PERSONAL NOTE
            </SectionLabel>

            <div className={styles.reflection}>
              <span className={styles.noteLabel}>
                FROM MY NOTEBOOK
              </span>

              <h2>Looking back.</h2>

              {project.reflection.map(
                (paragraph, index) => (
                  <p key={index}>
                    {paragraph}
                  </p>
                )
              )}

              <div className={styles.signature}>
                — Uravi
              </div>
            </div>
          </section>

          <section
            id="lessons"
            className={styles.section}
          >
            <SectionLabel number="09">
              TAKEAWAYS
            </SectionLabel>

            <h2>What stayed with me.</h2>

            <ol className={styles.lessonList}>
              {project.lessons.map(
                (lesson, index) => (
                  <li key={lesson}>
                    <span>
                      {String(index + 1).padStart(
                        2,
                        '0'
                      )}
                    </span>

                    <p>{lesson}</p>
                  </li>
                )
              )}
            </ol>
          </section>

          <section
            id="limitations"
            className={styles.section}
          >
            <SectionLabel number="10">
              TRANSPARENCY
            </SectionLabel>

            <h2>What this project does not claim.</h2>

            <p>
              Understanding the limitations of a
              project is part of understanding
              the project itself.
            </p>

            <ul className={styles.limitations}>
              {project.limitations.map(
                limitation => (
                  <li key={limitation}>
                    {limitation}
                  </li>
                )
              )}
            </ul>
          </section>

          <section
            id="next"
            className={styles.section}
          >
            <SectionLabel number="11">
              CONTINUING THE JOURNEY
            </SectionLabel>

            <h2>
              If I were to take this further.
            </h2>

            <div className={styles.roadmap}>
              {project.next.map(
                (item, index) => (
                  <div
                    key={item}
                    className={styles.roadmapItem}
                  >
                    <span
                      className={styles.roadmapNumber}
                    >
                      {String(index + 1).padStart(
                        2,
                        '0'
                      )}
                    </span>

                    <p>{item}</p>
                  </div>
                )
              )}
            </div>

            <p className={styles.futureNote}>
              These are proposed improvements
              and future research directions,
              not claims of completed functionality.
            </p>
          </section>
        </article>
      </div>

      <section className={styles.related}>
        <p className={styles.eyebrow}>
          CONTINUE EXPLORING
        </p>

        <h2>Other things I&apos;ve explored.</h2>

        <div className={styles.relatedGrid}>
          {relatedProjects.map(item => (
            <Link
              href={`/projects/${item.id}`}
              key={item.id}
              className={styles.relatedCard}
            >
              <span>
                {item.kind} / {item.date}
              </span>

              <h3>{item.title}</h3>

              <p>{item.summary}</p>

              <span
                className={styles.relatedArrow}
                aria-hidden="true"
              >
                ↗
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Link
        href={`/projects/${nextProject.id}`}
        className={styles.nextProject}
      >
        <div>
          <span>NEXT IN THE ARCHIVE</span>

          <h2>{nextProject.title}</h2>
        </div>

        <span aria-hidden="true">→</span>
      </Link>

      <footer className={styles.footer}>
        <span>
          An evolving archive of curiosity,
          creativity, and purpose.
        </span>

        <Link href="/work">
          All projects ↗
        </Link>
      </footer>
    </main>
  );
}
