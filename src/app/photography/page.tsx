
import Link from 'next/link';
import styles from './photography.module.css';

export default function Photography() {
  return (
    <article className={styles.page}>
      <header className={styles.header}>
        <span>Photography & Visual Storytelling</span>
        <span>New York · Ongoing collection</span>
      </header>

      <section className={styles.intro}>
        <h1>The details<br />in between.</h1>

        <p>
          Another way of seeing the world.
        </p>
      </section>

      <a
        href="https://hueman-gallery.vercel.app/"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.cover}
        aria-label="Visit HUEMAN photography website"
      >
        <img
          src="/identity/camera.webp"
          alt="Uravi photographing her reflection"
          className={styles.coverImage}
        />

        <div className={styles.shade} />

        <div className={styles.coverContent}>
          <img
            src="/hueman.webp"
            alt="HUEMAN — MIXOFUS"
            className={styles.brand}
          />

          <span className={styles.visit}>
            Enter HUEMAN ↗
          </span>
        </div>

        <span className={styles.coverCaption}>
          The human experience, through our lens.
        </span>
      </a>

      <section className={styles.story}>
        <div>
          <h2>Beyond the photograph.</h2>

          <p>
            HUEMAN is a space we created to capture
            people, preserve memories and tell stories.
            Alongside photography, I built our own
            website using freely available development
            and hosting tools.
          </p>
        </div>

        <Link
          href="/projects/hueman-gallery"
          className={styles.projectLink}
        >
          How I built our website ↗
        </Link>
      </section>
    </article>
  );
}
