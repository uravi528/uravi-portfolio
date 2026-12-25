
'use client';

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';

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

    window.dispatchEvent(
      new Event('portfolio:enter')
    );

    requestAnimationFrame(() => {
      document
        .getElementById('portfolio-name')
        ?.focus();
    });
  }

  if (!visible) return null;

  return (
    <div
      className={styles.bootScreen}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio introduction"
      onKeyDown={event => {
        if (event.key === 'Escape') enter();

        if (event.key === 'Tab') {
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

          <span className={styles.cursor}>
            _
          </span>
        </div>
      ) : (
        <div className={styles.warningWindow}>
          <div className={styles.windowTitle}>
            <span>Security Warning</span>

            <span aria-hidden="true">×</span>
          </div>

          <div className={styles.warningContent}>
            <div
              className={styles.warningIcon}
              aria-hidden="true"
            >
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
            <button
              ref={proceedRef}
              onClick={enter}
            >
              Establish connection
            </button>
          </div>

          <div className={styles.windowFooter}>
            Creative introduction: not a real
            security alert.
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
  const [decoded, setDecoded] = useState(0);

  useEffect(() => {
    function start() {
      setActive(true);
    }

    if (sessionStorage.getItem('up-intro-seen')) {
      start();
    }

    window.addEventListener(
      'portfolio:enter',
      start
    );

    return () => {
      window.removeEventListener(
        'portfolio:enter',
        start
      );
    };
  }, []);

  useEffect(() => {
    if (!active) return;

    const reducedMotion =
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches ||
      document.documentElement.dataset.motion === 'off';

    if (reducedMotion) {
      setDecoded(10);
      return;
    }

    const timers = Array.from(
      { length: 10 },
      (_, index) =>
        window.setTimeout(() => {
          setDecoded(index + 1);
        }, 450 + index * 110)
    );

    return () => {
      timers.forEach(timer =>
        window.clearTimeout(timer)
      );
    };
  }, [active]);

  return (
    <div className={styles.keyboardComposition}>
      <div
        id="portfolio-name"
        tabIndex={-1}
        className={`${styles.keyboard} ${
          active ? styles.keyboardActive : ''
        }`}
        aria-label="Uravi Patel"
      >
        {['URAVI', 'PATEL'].map((word, row) => (
          <span
            className={styles.keyRow}
            key={word}
          >
            {word.split('').map((letter, index) => {
              const position = row * 5 + index;

              const binary = letter
                .charCodeAt(0)
                .toString(2)
                .padStart(8, '0');

              const complete = decoded > position;

              return (
                <span
                  key={`${word}-${index}`}
                  aria-hidden="true"
                  className={`${styles.keycap} ${
                    complete ? styles.decoded : ''
                  }`}
                  style={{
                    '--key-delay':
                      `${position * 65}ms`,
                  } as CSSProperties}
                >
                  <span className={styles.keyTop}>
                    {complete ? (
                      <span className={styles.keyLetter}>
                        {letter}
                      </span>
                    ) : (
                      <span className={styles.binaryKey}>
                        {binary.slice(0, 4)}
                        <br />
                        {binary.slice(4)}
                      </span>
                    )}
                  </span>
                </span>
              );
            })}
          </span>
        ))}
      </div>

      <div
        className={`${styles.binaryFlow} ${
          decoded === 10 ? styles.flowActive : ''
        }`}
        aria-hidden="true"
      >
        {Array.from(
          { length: 30 },
          (_, index) => (
            <span
              key={index}
              style={{
                '--particle-x':
                  `${index / 29 * 100}%`,

                '--particle-delay':
                  `${index * 32}ms`,

                '--particle-drift':
                  `${(14.5 - index) * 9}px`,
              } as CSSProperties}
            >
              {index % 3 === 0 ? '0' : '1'}
            </span>
          )
        )}
      </div>
    </div>
  );
}

export function IdentityPortrait() {
  return (
    <figure className={styles.portrait}>
      <div
        className={styles.portraitFrame}
        style={{
          '--identity-gray': 0,
        } as CSSProperties}
      >
        <img
          src="/identity/portrait.webp"
          alt="Uravi overlooking the mountains at sunrise"
          className={styles.portraitImage}
          loading="lazy"
          style={{
            filter: 'none',
            transform: 'none',
            opacity: 1,
          }}
        />
      </div>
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
        HUEMAN: The world through my lens.
      </figcaption>
    </figure>
  );
}
