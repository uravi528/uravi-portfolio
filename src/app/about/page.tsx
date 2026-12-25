
import Link from 'next/link';

import {
  IdentityPortrait,
  CameraPortrait,
} from '@/components/Identity';

import styles from './about.module.css';

const interests = [
  {
    title: 'Cybersecurity',
    question: 'What happens when we stop trusting by default?',
    description:
      'Exploring how systems work, where they become vulnerable, and how we can defend them.',
    href: '/projects/windows-pki',
    symbol: '01',
  },
  {
    title: 'Digital investigations',
    question: 'What traces do we leave behind?',
    description:
      'Understanding digital evidence, reconstructing activity and learning when not to draw a conclusion.',
    href: '/projects/digital-investigations',
    symbol: '02',
  },
  {
    title: 'Artificial intelligence',
    question: 'Can intelligence be manipulated?',
    description:
      'Exploring model behavior, evaluation, adversarial inputs and the security implications of AI.',
    href: '/projects/ai-model-evaluation',
    symbol: '03',
  },
  {
    title: 'Creative technology',
    question: 'Can an interface make you feel something?',
    description:
      'Experimenting with storytelling, interactive experiences and technology beyond its conventional uses.',
    href: '/projects/undefined-thread',
    symbol: '04',
  },
  {
    title: 'Photography',
    question: 'What do we overlook when we stop looking?',
    description:
      'Documenting people, perspectives and moments through HUEMAN.',
    href: '/projects/hueman-gallery',
    symbol: '05',
  },
  {
    title: 'Community',
    question: 'Who are we actually building for?',
    description:
      'Creating meaningful experiences and practical tools that make everyday responsibilities easier.',
    href: '/projects/community-portal',
    symbol: '06',
  },
];

const experiences = [
  {
    period: 'February – October 2026',
    organization: 'Handshake AI',
    role: 'AI Model Testing Intern',
    description:
      'My first professional experience in AI introduced me to multimodal testing, model evaluation and structured assessment.',
    reflection:
      'I became interested in the difference between an answer that sounds correct and one that actually is. It opened another direction for me within cybersecurity: understanding how AI systems can fail, be manipulated and evaluated.',
    skills: [
      'AI evaluation',
      'Multimodal testing',
      'Rubric-based assessment',
    ],
  },
  {
    period: 'Expected graduation · May 2027',
    organization: 'SUNY Canton',
    role: 'B.S. Cybersecurity',
    description:
      'Studying cybersecurity remotely has given me the independence to explore technology beyond my coursework.',
    reflection:
      'Digital forensics especially changed how I approach technical problems. Understanding evidence, preserving its integrity and explaining it to someone without a technical background are equally important.',
    skills: [
      'GPA 3.88',
      'President’s Honor List',
      'Digital forensics',
      'Networking',
      'Cryptology',
      'Ethical hacking',
    ],
  },
  {
    period: 'March 2023 – February 2024',
    organization: 'AigoLearning',
    role: 'Assistant Instructor',
    description:
      'Introduced younger learners to algorithms, logic and computational thinking through Scratch.',
    reflection:
      'Watching students turn their own ideas into interactive projects reminded me that curiosity can be more valuable than immediately knowing the correct answer.',
    skills: [
      'Scratch',
      'Algorithms',
      'Mentorship',
    ],
  },
  {
    period: 'May – August 2023',
    organization: 'Serenemind',
    role: 'Instructor',
    description:
      'Conducted over 20 individual code reviews and helped beginner students understand programming and web development.',
    reflection:
      'Understanding something and explaining it are two different skills. Teaching helped me recognize that the best explanation sometimes has very little technical terminology.',
    skills: [
      'Code review',
      'Teaching',
      'Technical communication',
    ],
  },
];

const ongoing = [
  {
    title: 'Independent projects',
    description:
      'Building, breaking, researching and documenting. Usually starting with a question I cannot stop thinking about.',
    href: '/work',
  },
  {
    title: 'Community leadership',
    description:
      'Coordinating teams, organizing programs and creating tools that serve a purpose.',
    href: '/projects/community-portal',
  },
  {
    title: 'HUEMAN / MIXOFUS',
    description:
      'Exploring the human experience through photography, storytelling and technology.',
    href: '/projects/hueman-gallery',
  },
];

export default function AboutPage() {
  return (
    <main className={styles.about}>

      <header className={styles.header}>
        <h1>
          Human, in a
          <em> digital world.</em>
        </h1>
      </header>

      <section className={styles.introduction}>
        <div className={styles.portrait}>
          <IdentityPortrait />
        </div>

        <div className={styles.introText}>
          <h2>Hi, I&apos;m Uravi.</h2>

          <p>
            I&apos;m a cybersecurity student who has
            never been particularly good at limiting
            her curiosity to one subject.
          </p>

          <p>
            I like understanding how things work,
            why they work the way they do, and
            what happens when we look at them
            differently.
          </p>

          <p>
            Sometimes that means investigating
            digital evidence. Sometimes it means
            building something, picking up my
            camera, or writing down a question
            I cannot stop thinking about.
          </p>

          <p className={styles.personalStatement}>
            I want to create work that has
            its purpose.
          </p>

          <div className={styles.quickFacts}>
            <div>
              <small>Currently</small>
              <strong>Cybersecurity senior</strong>
            </div>

            <div>
              <small>Graduating</small>
              <strong>May 2027</strong>
            </div>

            <div>
              <small>Based in</small>
              <strong>New York</strong>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.interests}>
        <h2>
          Things I&apos;m
          <span> curious about.</span>
        </h2>

        <div className={styles.interestList}>
          {interests.map(interest => (
            <details
              className={styles.interest}
              key={interest.title}
            >
              <summary>
                <span className={styles.interestTitle}>
                  {interest.title}
                </span>

                <span className={styles.interestQuestion}>
                  {interest.question}
                </span>

                <span
                  className={styles.plus}
                  aria-hidden="true"
                />
              </summary>

              <div className={styles.interestContent}>
                <p>{interest.description}</p>

                <Link href={interest.href}>
                  See what I&apos;ve explored
                </Link>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.experience}>
        <h2>The things that shaped me.</h2>

        <div className={styles.timeline}>
          {experiences.map(item => (
            <details
              className={styles.timelineItem}
              key={item.organization}
            >
              <summary>
                <div className={styles.timelineDate}>
                  {item.period}
                </div>

                <div className={styles.timelineHeading}>
                  <h3>{item.organization}</h3>
                  <p>{item.role}</p>
                </div>

                <span
                  className={styles.plus}
                  aria-hidden="true"
                />
              </summary>

              <div className={styles.timelineContent}>
                <p>{item.description}</p>

                <h4>What stayed with me</h4>

                <p>{item.reflection}</p>

                <div className={styles.skills}>
                  {item.skills.map(skill => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            </details>
          ))}
        </div>

        <div className={styles.ongoing}>
          <h3>Outside the formal timeline.</h3>

          {ongoing.map(item => (
            <Link
              href={item.href}
              key={item.title}
              className={styles.ongoingItem}
            >
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.outside}>
        <div>
          <h2>Outside the terminal.</h2>

          <p>
            Photography has taught me to notice
            things I might otherwise overlook.
          </p>

          <p>
            In a way, it is not all that different
            from cybersecurity. Both have made me
            more curious about details, perspectives
            and the things that are not immediately
            visible.
          </p>

          <Link href="/projects/hueman-gallery">
            Another way of seeing
          </Link>
        </div>

        <CameraPortrait />
      </section>

      <section className={styles.closing}>
        <h2>Still becoming.</h2>

        <p>
          I want to continue exploring cybersecurity
          through meaningful investigations, hands-on
          research and projects that connect technology
          with real human problems.
        </p>

        <p>
          This archive is a record of who I am
          becoming. After all, documenting everything
          is one of the first things we learn
          in this field.
        </p>

        <div className={styles.links}>
          <Link href="/work">My work</Link>
          <Link href="/notes">My notebook</Link>
          <Link href="/contact">Let&apos;s talk</Link>
        </div>
      </section>

    </main>
  );
}
