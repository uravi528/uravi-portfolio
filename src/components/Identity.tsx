
'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Identity.module.css';

export function Welcome() {
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const proceedRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (sessionStorage.getItem('up-intro-seen')) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setReady(true);
    }, 850);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!visible) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previous;
    };
  }, [visible]);

  useEffect(() => {
    if (ready) proceedRef.current?.focus();
  }, [ready]);

  function enter() {
    sessionStorage.setItem('up-intro-seen', 'true');
    setVisible(false);
    window.dispatchEvent(new Event('portfolio:enter'));
  }

  if (!visible) return null;

  return (
    <div
      className={styles.bootScreen}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio introduction"
      onKeyDown={(event) => {
        if (event.key === 'Escape') enter();

        if (event.key === 'Tab' && ready) {
          event.preventDefault();
          proceedRef.current?.focus();
        }
      }}
    >
      <div className={styles.bootHeader}>
        <span>UP / SYSTEM</span>
        <span>EST. 2026</span>
      </div>

      {!ready ? (
        <div className={styles.bootMessage}>
          Initializing connection
          <span className={styles.cursor}>_</span>
        </div>
      ) : (
        <div className={styles.warningWindow}>
          <div className={styles.windowTitle}>
            <span>Security Warning</span>
            <span aria-hidden="true">×</span>
          </div>

          <div className={styles.warningContent}>
            <div className={styles.warningIcon}
                 aria-hidden="true">
              !
            </div>

            <div>
              <h2>Vulnerability detected.</h2>

              <p>
                You are about to connect deeply
                with a human behind the screen.
              </p>

              <div className={styles.warningDetails}>
                <span>CONNECTION: UNKNOWN</span>
                <span>EXPOSURE: HUMAN CURIOSITY</span>
                <span>STATUS: AWAITING PERMISSION</span>
              </div>
            </div>
          </div>

          <div className={styles.windowActions}>
            <button ref={proceedRef} onClick={enter}>
              Establish connection
            </button>
          </div>

          <div className={styles.windowFooter}>
            Creative introduction: not a real security alert.
          </div>
        </div>
      )}

      <div className={styles.bootFooter}>
        A HUMAN EXISTS BEHIND THIS INTERFACE.
      </div>
    </div>
  );
}

export function KeyboardName() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    function start() {
      setActive(true);
    }

    if (sessionStorage.getItem('up-intro-seen')) {
      start();
    }

    window.addEventListener('portfolio:enter', start);

    return () => {
      window.removeEventListener('portfolio:enter', start);
    };
  }, []);

  return (
    <h1
      className={`${styles.keyboard} ${
        active ? styles.keyboardActive : ''
      }`}
      aria-label="Uravi Patel"
    >
      {['URAVI', 'PATEL'].map((word, row) => (
        <span className={styles.keyRow} key={word}>
          {word.split('').map((letter, index) => (
            <span
              key={`${word}-${index}`}
              aria-hidden="true"
              className={styles.keycap}
              style={{
                animationDelay: `${row * 350 + index * 95}ms`
              }}
            >
              <span className={styles.keyTop}>
                {letter}
              </span>
              <span className={styles.keyIndex}>
                {String(row * 5 + index + 1).padStart(2, '0')}
              </span>
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}


export function IdentityPortrait() {
  const [revealed, setRevealed] = useState(false);

  return (
    <figure className={styles.portrait}>
      <div
        className={`${styles.portraitFrame} ${
          revealed ? styles.revealed : ''
        }`}
      >
        <img
          src="/identity/portrait.webp"
          alt="Uravi overlooking the mountains at sunrise"
          className={styles.portraitImage}
          loading="lazy"
        />

        <div className={styles.faceMask} aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <span
              key={i}
              className={styles.glitchStrip}
              style={{
                animationDelay: `${i * -0.21}s`,
                transitionDelay: `${i * 70}ms`
              }}
            />
          ))}
        </div>

        <div className={styles.portraitLabel}>
          {revealed ? 'IDENTITY REVEALED' : 'IDENTITY / ENCRYPTED'}
        </div>
      </div>

      <button
        type="button"
        className={styles.revealButton}
        aria-expanded={revealed}
        onClick={() => setRevealed(!revealed)}
      >
        {revealed ? 'Conceal identity' : 'Reveal identity'}
        <span aria-hidden="true">↗</span>
      </button>

      <figcaption>
        {revealed
          ? 'There is always a human behind the screen.'
          : 'An identity beyond the interface.'}
      </figcaption>
    </figure>
  );
}


export function CameraPortrait() {
  return (
    <figure className={styles.cameraPortrait}>
      <img
        src="/identity/camera.webp"
        alt="Uravi photographing her reflection"
        loading="lazy"
      />

      <figcaption>
        HUEMAN — The world through my lens.
      </figcaption>
    </figure>
  );
}
