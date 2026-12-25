
import Link from 'next/link';
import Connections from '@/components/Connections';
import ArchiveV2 from '@/components/ArchiveV2';

import {
  Welcome,
  KeyboardName,
  IdentityPortrait,
  CameraPortrait,
} from '@/components/Identity';

export default function Home() {
  return (
    <>
      <Welcome />

      <section
        id="home"
        className="home-hero portfolio-container"
      >
        <div className="home-hero-top">
          <span>Creative Cybersecurity Tech</span>
          <span>New York · 2026</span>
        </div>

        <div className="home-keyboard">
          <KeyboardName />
        </div>

        <div
          className="home-portfolio-word portfolio-bounce"
          aria-label="Portfolio"
        >
          {'PORTFOLIO'.split('').map((letter, index) => (
            <span
              key={index}
              aria-hidden="true"
              style={{
                animationDelay: `${1.9 + index * 0.09}s`
              }}
            >
              {letter}
            </span>
          ))}
        </div>

        <h1 className="home-statement">
          An evolving archive of{' '}

          <span className="word-curiosity">
            curiosity,
          </span>{' '}

          <span className="word-creativity">
            creativity,
          </span>{' '}

          and{' '}

          <span className="word-purpose">
            purpose.
          </span>
        </h1>

        <div className="home-availability">
          <span className="availability-dot" />
          Cybersecurity student · Graduating May 2027
        </div>
      </section>

      <section id="work" className="home-work">
        <ArchiveV2 featured />
      </section>

      <section
        id="about"
        className="portfolio-container portfolio-section home-about"
      >
        <div className="home-portrait">
          <IdentityPortrait />
        </div>

        <div className="home-about-copy">
          <h2 className="portfolio-heading">
            Human, in a digital world.
          </h2>

          <h3>Hi, I&apos;m Uravi.</h3>

          <p className="portfolio-copy">
            I study cybersecurity, but my curiosity
            rarely stays within one subject.
          </p>

          <p className="portfolio-copy">
            I like figuring out how things work,
            why they don&apos;t, and what I could
            do differently.
          </p>

          <p className="portfolio-copy">
            Sometimes that leads me to a terminal.
            Sometimes to a camera.
          </p>

          <Link
            href="/about"
            className="portfolio-link"
          >
            A little more about me
          </Link>
        </div>
      </section>

      <section
        id="notes"
        className="portfolio-container portfolio-section home-notes"
      >
        <h2 className="portfolio-heading">
          From my{' '}

          <span className="portfolio-highlight">
            notebook.
          </span>
        </h2>

        <div className="home-note-list">
          <Link href="/notes">
            <span>
              What does a file leave behind?
            </span>

            <small>Digital forensics</small>
          </Link>

          <Link href="/notes">
            <span>
              Can a system define who you are?
            </span>

            <small>Creative technology</small>
          </Link>

          <Link href="/notes">
            <span>
              Building for people, not features.
            </span>

            <small>Something I learned</small>
          </Link>
        </div>

        <Link
          href="/notes"
          className="portfolio-link"
        >
          More from my notebook
        </Link>
      </section>

      <Connections />

      <section
        id="photography"
        className="archive-section photo-spread"
      >
        <p className="kicker">
          HUEMAN / MIXOFUS
        </p>

        <h2>Another way of seeing.</h2>

        <Link
          href="/photography"
          aria-label="Explore my photography and HUEMAN"
          className="home-photo-cover"
        >
          <CameraPortrait />
        </Link>

        <Link
          href="/photography"
          className="portfolio-link"
        >
          Explore photography
        </Link>
      </section>

      <section
        id="contact"
        className="portfolio-container portfolio-section home-contact"
      >
        <h2 className="portfolio-heading">
          Let&apos;s talk.
        </h2>

        <p className="portfolio-copy">
          Have something interesting in mind?
          I&apos;d love to hear about it.
        </p>

        <div className="home-contact-links">
          <Link
            href="/contact"
            className="portfolio-link"
          >
            Write to me
          </Link>

          <a
            href="https://github.com/uravi528"
            target="_blank"
            rel="noopener noreferrer"
            className="portfolio-link"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/uravi-patel-6b5b74246"
            target="_blank"
            rel="noopener noreferrer"
            className="portfolio-link"
          >
            LinkedIn
          </a>
        </div>
      </section>
    </>
  );
}
