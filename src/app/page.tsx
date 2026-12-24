import Link from 'next/link';
import Connections from '@/components/Connections';
import { ArchiveV2 } from '@/components/ArchiveV2';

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

      <section id="home" className="hero-v2">
        <div className="hero-top">
          <span>Creative Cybersecurity Tech</span>
          <span>New York / Ongoing Collection</span>
        </div>

        <div className="hero-identity">
          <KeyboardName />
        </div>

        <p className="editorial-head">
          An evolving archive of{' '}
          <em>curiosity, creativity,</em> and purpose.
        </p>
      </section>

      <div id="work">
        <ArchiveV2 featured />
      </div>

      <section id="about" className="archive-section intro-spread">
        <div>
          <p className="kicker">Behind the screen</p>
          <h2>Human, in a digital world.</h2>
          <IdentityPortrait />
        </div>

        <div>
          <p>
            I'm Uravi, a cybersecurity student,
            investigator, creator and endlessly
            curious human.
          </p>

          <p>
            My interests extend beyond a single
            discipline. I enjoy understanding how
            systems work, questioning why they work
            the way they do, and exploring what
            happens when technology meets creativity.
          </p>

          <Link className="editorial-link" href="/about">
            Get to know me
          </Link>
        </div>
      </section>

      <section id="notes" className="archive-section intro-spread">
        <div>
          <p className="kicker">Field Notes</p>
          <h2>Things I&apos;m figuring out.</h2>
        </div>

        <div>
          <p>
            An ongoing collection of experiments,
            observations, unfinished thoughts,
            discoveries and things worth remembering.
          </p>

          <Link className="editorial-link" href="/notes">
            Explore my notebook
          </Link>
        </div>
      </section>

      <Connections />

      <section id="photography" className="archive-section photo-spread">
        <p className="kicker">HUEMAN / MIXOFUS</p>

        <h2>Another way of seeing.</h2>

        <CameraPortrait />

        <Link
          className="editorial-link"
          href="https://hueman-gallery.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore HUEMAN
        </Link>
      </section>

      <section id="contact" className="archive-section intro-spread">
        <h2>Let&apos;s talk.</h2>

        <div>
          <p>
            Questions, opportunities, collaborations
            or simply a conversation.
          </p>

          <Link className="editorial-link" href="/contact">
            Write to me
          </Link>
        </div>
      </section>
    </>
  );
}
