
import Link from 'next/link';
import styles from './about.module.css';

const experiences = [
  {
    number: '01',
    period: 'May 2023 — August 2023',
    organization: 'Serenemind',
    role: 'Instructor',
    category: 'Education / Communication',
    description:
      'Teaching programming was one of my earliest experiences of making technology accessible to someone else. I conducted over 20 individual code reviews and helped students understand concepts that initially felt intimidating. For them to be creating their own web design in their own way, expanded my own overview upon explaining technical things.',
    learning:
      'I learned that understanding something and being able to explain it are two entirely different skills. Sometimes the best explanation has very little technical terminology.',
    skills: [
      'Technical communication',
      'Code review',
      'Problem solving',
      'Teaching'
    ]
  },
  {
    number: '02',
    period: 'March 2023 — February 2024',
    organization: 'AigoLearning',
    role: 'Assistant Instructor',
    category: 'Education / Programming',
    description:
      'I introduced younger learners to computational thinking through Scratch, helping them understand algorithms, logic and the process of turning an idea into something interactive within Scratch.',
    learning:
      'Watching students experiment reminded me that curiosity is often more valuable than knowing the correct answer immediately.',
    skills: [
      'Algorithms',
      'Scratch',
      'Mentorship',
      'Computational thinking'
    ]
  },
  {
    number: '03',
    period: 'Undergraduate — May 2027 expected',
    organization: 'SUNY Canton',
    role: 'B.S. Cybersecurity',
    category: 'Education / Investigation',
    description:
      'Studying cybersecurity remotely gave me the independence to explore technology beyond my coursework. My studies introduced me to network fundamentals, cryptology, ethical hacking, digital forensics and web administration.',
    learning:
      'Digital forensics especially changed how I approach technical problems. Evidence is not enough on its own. Understanding its context, preserving its integrity and communicating what it means are equally important.',
    skills: [
      'Digital forensics',
      'Network analysis',
      'Cryptology',
      'Ethical hacking',
      'GPA: 3.88',
      'President’s Honor List'
    ]
  },
  {
    number: '04',
    period: 'February 2026 — October 2026',
    organization: 'Handshake AI',
    role: 'AI Model Testing Intern',
    category: 'Artificial Intelligence / Evaluation',
    description:
      'My first professional experience in AI introduced me to model evaluation, multimodal testing and structured assessment. I explored how models respond to different inputs and how evaluation frameworks help identify weaknesses and inconsistencies.',
    learning:
      'This experience made me increasingly interested in the security implications of artificial intelligence, particularly adversarial inputs, model behavior and the relationship between human judgment and automated systems.',
    skills: [
      'AI evaluation',
      'Multimodal testing',
      'Red teaming',
      'Rubric-based assessment'
    ]
  },
  {
    number: '05',
    period: 'Ongoing',
    organization: 'Independent Projects',
    role: 'Builder & Researcher',
    category: 'Cybersecurity / Creative Technology',
    description:
      'My independent work allows me to connect ideas that do not always fit within a traditional classroom. From building a Telegram automation bot to experimenting with digital investigations and interactive storytelling, each project begins with a question.',
    learning:
      'I have become more comfortable with not knowing everything before starting. Building, breaking, researching and documenting are all part of how I learn.',
    skills: [
      'Python',
      'Automation',
      'APIs',
      'Digital investigations',
      'Interactive storytelling'
    ]
  },
  {
    number: '06',
    period: 'Ongoing',
    organization: 'Community Leadership',
    role: 'Volunteer & Coordinator',
    category: 'Leadership / Community',
    description:
      'My community involvement has given me opportunities to coordinate teams, organize programs, develop creative initiatives and build tools that make everyday responsibilities easier.',
    learning:
      'Leadership is not simply about managing tasks. It is about understanding people, creating an environment where others can grow, and recognizing the purpose behind the work.',
    skills: [
      'Team coordination',
      'Event planning',
      'Creative direction',
      'Communication'
    ]
  },
  {
    number: '07',
    period: 'Ongoing',
    organization: 'HUEMAN / MIXOFUS',
    role: 'Photographer & Creator',
    category: 'Photography / Storytelling',
    description:
      'Photography is another way I explore the human experience. HUEMAN is a creative space for documenting people, their stories and the moments that might otherwise go unnoticed.',
    learning:
      'Photography has taught me to pay attention to details, perspectives and the stories that exist beyond what is immediately visible.',
    skills: [
      'Photography',
      'Visual storytelling',
      'Editing',
      'Creative direction'
    ]
  }
];

export default function AboutPage() {
  return (
    <main className={styles.about}>

      <header className={styles.header}>
        <div className={styles.metadata}>
          <span>UP / PERSONAL ARCHIVE</span>
          <span>01 — ABOUT</span>
        </div>

        <h1>
          Human, in a <em>digital world.</em>
        </h1>

        <p className={styles.subtitle}>
          A little about the person behind the projects.
        </p>
      </header>

      <section className={styles.introduction}>
        <figure className={styles.portrait}>
          <img
            src="/identity/portrait.webp"
            alt="Uravi at sunrise overlooking the mountains"
          />

          <figcaption>
            URAVI PATEL / ALWAYS IN PROGRESS
          </figcaption>
        </figure>

        <div className={styles.introText}>
          <p className={styles.eyebrow}>
            THE HUMAN BEHIND THE SCREEN
          </p>

          <h2>I'm Uravi.</h2>

          <p>
            A cybersecurity student, a creator, and someone
            who has never been particularly good at limiting
            her curiosity to one subject.
          </p>

          <p>
            I enjoy understanding how things work, why they
            work the way they do, and what happens when
            we look at them from a different perspective.
            Sometimes that means investigating a digital
            system. Other times, it means picking up my
            camera, building something new, or writing
            down a question I cannot stop thinking about.
          </p>

          <p>
            My interests exist somewhere between
            cybersecurity, creativity, investigation,
            technology and the human experience.
          </p>

          <p className={styles.personalStatement}>
            I am still figuring out where all of these
            interests will take me. That is part of
            what makes the process exciting.
          </p>
        </div>
      </section>

      <section className={styles.interests}>
        <p className={styles.eyebrow}>
          CURRENTLY EXPLORING
        </p>

        <div className={styles.interestGrid}>
          {[
            ['01', 'Cybersecurity',
              'Understanding systems, risks and defenses.'],
            ['02', 'Digital investigations',
              'Following evidence and reconstructing events.'],
            ['03', 'Artificial intelligence',
              'Exploring model behavior, security and trust.'],
            ['04', 'Creative technology',
              'Making technology expressive and interactive.'],
            ['05', 'Photography',
              'Documenting the human experience.'],
            ['06', 'Community',
              'Building things that serve a purpose.']
          ].map(([number, title, description]) => (
            <article key={number}
                     className={styles.interestCard}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.experience}>
        <p className={styles.eyebrow}>
          AN EVOLVING TIMELINE
        </p>

        <h2>The things that shaped me.</h2>

        <p className={styles.sectionIntro}>
          Not just positions or dates, but experiences
          that changed the way I think, create and learn.
        </p>

        <div className={styles.timeline}>
          {experiences.map((item) => (
            <article
              key={item.number}
              className={styles.timelineItem}
            >
              <div className={styles.timelineMeta}>
                <span className={styles.number}>
                  {item.number}
                </span>
                <p>{item.period}</p>
                <span>{item.category}</span>
              </div>

              <div className={styles.timelineContent}>
                <h3>{item.organization}</h3>

                <p className={styles.role}>
                  {item.role}
                </p>

                <p>{item.description}</p>

                <details className={styles.reflection}>
                  <summary>
                    What this taught me
                  </summary>

                  <p>{item.learning}</p>
                </details>

                <div className={styles.tags}>
                  {item.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.closing}>
        <p className={styles.eyebrow}>
          THE NEXT CHAPTER
        </p>

        <h2>Still becoming.</h2>

        <p>
          I want to continue exploring cybersecurity
          through meaningful investigations, hands on
          research and projects that connect technology
          with real human problems. In simple words, creating 
          work that has its purpose!
        </p>

        <p>
          This archive is not a finished representation
          of who I am. It is a record of who I am becoming as documenting 
          is the #1 rule in our field to apply for everything.
        </p>

        <div className={styles.links}>
          <Link href="/#work">Explore my work ↗</Link>
          <Link href="/notes">Read my field notes ↗</Link>
          <Link href="/contact">Write to me ↗</Link>
        </div>
      </section>

    </main>
  );
}
