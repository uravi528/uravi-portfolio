
import Link from 'next/link';
import NameReveal from '@/components/NameReveal';
import Connections from '@/components/Connections';
import { ArchiveV2 } from '@/components/ArchiveV2';
import Doodle from '@/components/Doodle';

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
          <Doodle />
        </div>

        <p className="editorial-head">
          An evolving archive of{' '}
          <em>curiosity, creativity,</em> and purpose.
        </p>

        <p className="kicker hero-foot">
          CCT / Creative Cybersecurity Tech
        </p>

        <svg
          className="thread-line"
          viewBox="0 0 900 80"
          aria-hidden="true"
        >
          <path
            d="M0 40 C150 80 180 -20 340 40 S650 90 900 10"
            fill="none"
            stroke="currentColor"
          />
        </svg>
      </section>

      <div id="work">
        <ArchiveV2 featured />
      </div>

      <section id="about" className="archive-section intro-spread">
        <div>
          <p className="kicker">A little about me</p>
          <h2>Human, in a digital world.</h2>
          <IdentityPortrait />
        </div>

        <div>
          <p>
            Studying cybersecurity remotely gave me room
            to explore beyond the classroom.
          </p>

          <p>
            I build, investigate, teach and create,
            often finding unexpected connections
            between technology, creativity and people.
          </p>

          <p>
            This portfolio is an evolving record of
            those connections, the things I have built,
            and everything I am still figuring out.
          </p>

          <Link className="editorial-link" href="/about">
            More about me
          </Link>
        </div>
      </section>

      <section id="notes" className="archive-section intro-spread">
        <div>
          <p className="kicker">Field Notes</p>
          <h2>Things I'm figuring out.</h2>
        </div>

        <div>
          <p>
            A collection of experiments, observations,
            questions and discoveries. Not just about
            technology, but about the things that make
            me curious.
          </p>

          <Link className="editorial-link" href="/notes">
            Open my notebook
          </Link>
        </div>
      </section>

      <Connections />

      <section id="photography" className="archive-section photo-spread">
        <Doodle kind="camera" />

        <p className="kicker">HUEMAN / MIXOFUS</p>

        <h2>Another way of seeing.</h2>

        <CameraPortrait />

        <Link className="editorial-link" href="/photography">
          Photography
        </Link>
      </section>

      <section id="contact" className="archive-section intro-spread">
        <h2>Let's talk.</h2>

        <div>
          <Doodle kind="contact" />

          <p>
            Questions, opportunities, ideas or simply
            a conversation.
          </p>

          <Link className="editorial-link" href="/contact">
            Write to me
          </Link>
        </div>
      </section>
    </>
  );
}
