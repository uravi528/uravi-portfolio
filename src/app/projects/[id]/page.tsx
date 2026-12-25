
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
  purpose: string;
  caption: string;
  highlights: {
    value: string;
    label: string;
  }[];
  takeaway: string;
  limitation: string;
};

const stories: Record<string, Story> = {
  'community-portal': {
    intro:
      'From searching spreadsheets to simply asking a bot.',
    purpose:
      'I built a Telegram bot that connects existing community records to a personalized conversation. Members could check attendance, set goals and receive reminders without repeatedly asking the team.',
    caption:
      'Interactive demonstration using fictional records.',
    highlights: [
      {
        value: 'Self-service',
        label: 'Personal attendance and progress'
      },
      {
        value: 'Automation',
        label: 'Scheduled reminders and reports'
      },
      {
        value: 'Existing data',
        label: 'Integrated directly with Google Sheets'
      }
    ],
    takeaway:
      'Building more features does not necessarily make something more useful.',
    limitation:
      'Adoption was not formally measured. Identity verification, session enforcement and credential management need strengthening.'
  },

  'undefined-thread': {
    intro:
      'A story that questions the person reading it.',
    purpose:
      'I created an interactive narrative where choices disappear, endings change and the interface becomes part of the story. A recurring red thread connects the experience through uncertainty, identity and graduation.',
    caption:
      'An interactive narrative created with Twine.',
    highlights: [
      {
        value: 'You',
        label: 'The reader becomes the protagonist'
      },
      {
        value: 'Choices',
        label: 'An unpredictable narrative'
      },
      {
        value: 'Beyond',
        label: 'A story beyond its apparent ending'
      }
    ],
    takeaway:
      'An interface can tell a story without saying a word.',
    limitation:
      'The experimental interactions need broader accessibility and usability testing.'
  },

  'digital-investigations': {
    intro:
      'What can a single file tell us?',
    purpose:
      'I simulated a local file transfer and examined its digital traces using PowerShell. Comparing hashes, timestamps, command history and network connections helped me understand how individual artifacts contribute to an investigation.',
    caption:
      'A controlled forensic exercise, not a real compromise.',
    highlights: [
      {
        value: 'SHA-256',
        label: 'File integrity'
      },
      {
        value: 'Metadata',
        label: 'File activity and timestamps'
      },
      {
        value: 'History',
        label: 'Observed system actions'
      }
    ],
    takeaway:
      'Evidence tells us something. Not everything.',
    limitation:
      'A matching hash does not establish intent or identity. The exercise used a controlled local environment.'
  },

  'windows-pki': {
    intro:
      'Understanding the trust behind a browser padlock.',
    purpose:
      'Through certificate configuration and HTTPS binding exercises, I explored how web servers present their identities and how browsers determine whether those identities should be trusted.',
    caption:
      'Educational certificate inspection simulation.',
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
        value: 'PKI',
        label: 'Certificates and digital trust'
      }
    ],
    takeaway:
      'Encryption and trust are not the same thing.',
    limitation:
      'This was a controlled configuration exercise, not a production PKI deployment.'
  },

  'network-analysis': {
    intro:
      'Understanding network behavior without packet capture.',
    purpose:
      'I combined basic network diagnostics with a separate supplied traffic dataset to study connectivity, protocol distribution and traffic volume. The challenge was interpreting patterns without making unsupported assumptions.',
    caption:
      'Interactive exploration of the supplied dataset.',
    highlights: [
      {
        value: '300',
        label: 'Traffic records examined'
      },
      {
        value: '70.33%',
        label: 'TCP records'
      },
      {
        value: '23.67%',
        label: 'UDP records'
      }
    ],
    takeaway:
      'Finding a pattern is not the same as finding its cause.',
    limitation:
      'The dataset does not establish application behavior, congestion, packet contents or malicious activity.'
  },

  'ai-model-evaluation': {
    intro:
      'Learning to question the intelligence.',
    purpose:
      'My professional experience in AI model testing taught me to evaluate responses against specific requirements, examining accuracy, instruction adherence and clarity rather than trusting confident language.',
    caption:
      'An independently created fictional evaluation example.',
    highlights: [
      {
        value: 'Accuracy',
        label: 'Is the information correct?'
      },
      {
        value: 'Instructions',
        label: 'Was the request followed?'
      },
      {
        value: 'Clarity',
        label: 'Is the answer understandable?'
      }
    ],
    takeaway:
      'A convincing answer is not necessarily a correct one.',
    limitation:
      'The public demonstration is original and does not reproduce confidential employer materials.'
  },

  'hueman-gallery': {
    intro:
      'Where photography meets technology.',
    purpose:
      'Alongside our photography work, I developed a dedicated digital platform for HUEMAN. It brings our visual stories together in a space we can shape ourselves using React, TypeScript, Supabase and Vercel.',
    caption:
      'An independent photography and digital platform.',
    highlights: [
      {
        value: 'Photography',
        label: 'People and their stories'
      },
      {
        value: 'Development',
        label: 'Our own website'
      },
      {
        value: 'Experience',
        label: 'A more personal digital space'
      }
    ],
    takeaway:
      'Technology should never overshadow the person.',
    limitation:
      'The platform is evolving. Planned client and security features are not presented as completed work.'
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

export default async function ProjectPage({
  params
}: PageProps) {
  const { id } = await params;
  const project = getProject(id);

  if (!project) {
    notFound();
  }

  const story = stories[id] ?? {
    intro: project.subtitle,
    purpose: project.summary,
    caption: '',
    highlights: [],
    takeaway: project.lessons[0] ?? '',
    limitation: ''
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
    <div
      className={styles.projectPage}
      data-project={id}
    >
      <div className={styles.topBar}>
        <Link href="/work">All work</Link>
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
            <dd>{tools.join(' · ')}</dd>
          </div>

          <div>
            <dt>Status</dt>
            <dd>{project.status}</dd>
          </div>
        </dl>
      </header>

      <article className={styles.content}>
        <section className={styles.showcase}>
          <div className={styles.preview}>
            <ProjectPreview id={id} />
          </div>

          {story.caption && (
            <p className={styles.caption}>
              {story.caption}
            </p>
          )}
        </section>

        <section className={styles.context}>
          <h2>What I did.</h2>
          <p>{story.purpose}</p>
        </section>

        {story.highlights.length > 0 && (
          <section
            className={styles.highlights}
            aria-label="Project highlights"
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

        <section className={styles.evidence}>
          <h2>Behind the scenes.</h2>
          <ProjectEvidence id={id} />
        </section>

        <section className={styles.takeaway}>
          <p>What stayed with me</p>
          <h2>{story.takeaway}</h2>
        </section>

        <section className={styles.documentation}>
          <details className={styles.expandable}>
            <summary>
              <span>Technical notes</span>

              <span
                className={styles.expandIcon}
                aria-hidden="true"
              />
            </summary>

            <div className={styles.expandedContent}>
              <p>{project.environment}</p>

              {project.technical
                .filter(item =>
                  item.name?.trim() &&
                  item.description?.trim()
                )
                .map((item, index) => (
                  <div key={index}>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                  </div>
                ))}
            </div>
          </details>

          <details className={styles.expandable}>
            <summary>
              <span>Limitations and privacy</span>

              <span
                className={styles.expandIcon}
                aria-hidden="true"
              />
            </summary>

            <div className={styles.expandedContent}>
              <p>{story.limitation}</p>

              {project.confidentiality && (
                <p>{project.confidentiality}</p>
              )}

              {project.accessibility && (
                <p>{project.accessibility}</p>
              )}
            </div>
          </details>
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

        <Link href="/work">Browse all work</Link>
      </footer>
    </div>
  );
}
