
import Link from 'next/link';
import Connections from '@/components/Connections';
import ArchiveV2 from '@/components/ArchiveV2';

import {
  Welcome,
  KeyboardName,
  IdentityPortrait,
  CameraPortrait
} from '@/components/Identity';

export default function Home() {
  return (
    <>
      <Welcome />

      {/* 01 — INTRODUCTION */}

      <section
        id="home"
        className="hero-v2"
        aria-label="Introduction"
      >
        <div className="hero-top">
          <span>Creative Cybersecurity Tech</span>
          <span>New York: Ongoing Collection</span>
        </div>

        <div className="hero-identity">
          <KeyboardName />
        </div>

        <p className="editorial-head">
          An evolving archive of{' '}
          <em>curiosity, creativity,</em> and purpose.
        </p>
      </section>

      {/* 02 — SELECTED WORK */}

      <div id="work">
        <ArchiveV2 featured />
      </div>

      {/* 03 — ABOUT */}

      <section
        id="about"
        className="archive-section intro-spread"
      >
        <div>
          <p className="kicker">Behind the screen</p>

          <h2>Human, in a digital world.</h2>

          <IdentityPortrait />
        </div>

        <div>
          <p>
            I&apos;m Uravi, a cybersecurity student
            who enjoys investigating, creating and
            figuring things out.
          </p>

          <p>
            I&apos;ve always been curious about what
            happens behind the things we interact
            with every day. Sometimes that means
            investigating digital evidence.
            Sometimes it means building something
            that makes someone&apos;s life a little
            easier.
          </p>

          <p>
            And sometimes, it means picking up
            a camera or creating something that
            doesn&apos;t quite fit into a category.
          </p>

          <Link
            className="editorial-link"
            href="/about"
          >
            Get to know me
          </Link>
        </div>
      </section>

      {/* 04 — FIELD NOTES */}

      <section
        id="notes"
        className="archive-section intro-spread"
      >
        <div>
          <p className="kicker">Field Notes</p>

          <h2>Things I&apos;m figuring out.</h2>
        </div>

        <div>
          <p>
            Not everything I learn becomes a project.
            Some things begin with a question, an
            unexpected discovery or something I
            couldn&apos;t stop thinking about.
          </p>

          <p>
            This is where I document those things,
            make sense of them and occasionally
            revisit what I thought I already knew.
          </p>

          <Link
            className="editorial-link"
            href="/notes"
          >
            Explore my notebook
          </Link>
        </div>
      </section>

      <Connections />

      {/* 05 — PHOTOGRAPHY */}

      <section
        id="photography"
        className="archive-section photo-spread"
      >
        <p className="kicker">HUEMAN / MIXOFUS</p>

        <h2>Another way of seeing.</h2>

        <CameraPortrait />

        <p>
          Beyond the screen, I find myself drawn
          to people, moments and the little details
          that often go unnoticed.
        </p>

        <p>
          HUEMAN is a space for capturing those
          stories through photography.
        </p>

        <Link
          className="editorial-link"
          href="https://hueman-gallery.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore HUEMAN ↗
        </Link>
      </section>

      {/* 06 — CONTACT */}

      <section
        id="contact"
        className="archive-section intro-spread"
      >
        <div>
          <p className="kicker">Open to conversations</p>

          <h2>Let&apos;s talk.</h2>
        </div>

        <div>
          <p>
            Whether it&apos;s an opportunity, a
            collaboration, something interesting
            you&apos;ve been working on, or simply
            a conversation, I&apos;d love to hear
            from you.
          </p>

          <Link
            className="editorial-link"
            href="/contact"
          >
            Write to me
          </Link>
        </div>
      </section>
    </>
  );
}
