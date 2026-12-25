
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
    window.dispatchEvent(new Event('portfolio:enter'));

    requestAnimationFrame(() => {
      document.getElementById('portfolio-name')?.focus();
    });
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
          <span className={styles.cursor}>_</span>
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
  const [decoded, setDecoded] = useState(0);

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
      timers.forEach(timer => window.clearTimeout(timer));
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
          <span className={styles.keyRow} key={word}>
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
                    '--key-delay': `${position * 65}ms`,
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

                  <span className={styles.keyIndex}>
                    {binary}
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
        {Array.from({ length: 30 }, (_, index) => (
          <span
            key={index}
            style={{
              '--particle-x': `${index / 29 * 100}%`,
              '--particle-delay': `${index * 32}ms`,
              '--particle-drift': `${
                (14.5 - index) * 9
              }px`,
            } as CSSProperties}
          >
            {index % 3 === 0 ? '0' : '1'}
          </span>
        ))}
      </div>
    </div>
  );
}

const fingerprints = [
  { x: 20, y: 19, rotation: -28 },
  { x: 50, y: 12, rotation: 16 },
  { x: 80, y: 20, rotation: 32 },
  { x: 10, y: 43, rotation: -16 },
  { x: 38, y: 39, rotation: 35 },
  { x: 65, y: 40, rotation: -25 },
  { x: 88, y: 46, rotation: 12 },
  { x: 22, y: 68, rotation: 28 },
  { x: 51, y: 65, rotation: -12 },
  { x: 79, y: 72, rotation: -30 },
  { x: 36, y: 87, rotation: 15 },
  { x: 65, y: 89, rotation: -18 },
];

function FingerprintGraphic() {
  return (
    <svg
      viewBox="0 0 64 76"
      fill="none"
      aria-hidden="true"
    >
      <path d="M5 34C5 1 59 1 59 34" />
      <path d="M10 42V32C10 5 54 5 54 32V43" />
      <path d="M15 50V32C15 12 49 12 49 32V50" />
      <path d="M20 58V33C20 19 44 19 44 33V59" />
      <path d="M25 66V34C25 25 39 25 39 34V68" />
      <path d="M32 34V70" />
      <path d="M5 44C5 58 10 66 15 70" />
      <path d="M59 43C59 57 54 65 49 71" />
      <path d="M10 48C10 57 14 62 18 66" />
      <path d="M54 49C54 58 50 64 46 68" />
    </svg>
  );
}

export function IdentityPortrait() {
  const [erased, setErased] = useState<number[]>([]);

  const maskRef = useRef<HTMLDivElement>(null);

  const revealed =
    erased.length === fingerprints.length;

  const progress =
    erased.length / fingerprints.length;

  function eraseAt(clientX: number, clientY: number) {
    const mask = maskRef.current;
    if (!mask) return;

    const bounds = mask.getBoundingClientRect();

    const x =
      (clientX - bounds.left) / bounds.width * 100;

    const y =
      (clientY - bounds.top) / bounds.height * 100;

    const nearby = fingerprints
      .map((fingerprint, index) => ({
        index,
        distance: Math.hypot(
          fingerprint.x - x,
          fingerprint.y - y
        ),
      }))
      .filter(item => item.distance < 24)
      .map(item => item.index);

    setErased(previous => {
      const next = Array.from(
        new Set([...previous, ...nearby])
      );

      return next.length === previous.length
        ? previous
        : next;
    });
  }

  function revealAll() {
    setErased(fingerprints.map((_, index) => index));
  }

  return (
    <figure className={styles.portrait}>
      <div
        className={`${styles.portraitFrame} ${
          revealed ? styles.revealed : ''
        }`}
        style={{
          '--identity-gray': 1 - progress,
        } as CSSProperties}
      >
        <img
          src="/identity/portrait.webp"
          alt="Uravi overlooking the mountains at sunrise"
          className={styles.portraitImage}
          loading="lazy"
          draggable={false}
        />

        <div
          ref={maskRef}
          className={styles.fingerprintMask}
          aria-hidden="true"
          onPointerDown={event => {
            event.currentTarget.setPointerCapture(
              event.pointerId
            );

            eraseAt(event.clientX, event.clientY);
          }}
          onPointerMove={event => {
            if (
              event.pointerType === 'mouse' ||
              event.buttons > 0
            ) {
              eraseAt(event.clientX, event.clientY);
            }
          }}
        >
          {fingerprints.map((fingerprint, index) => (
            <span
              key={index}
              className={`${styles.fingerprint} ${
                erased.includes(index)
                  ? styles.fingerprintErased
                  : ''
              }`}
              style={{
                left: `${fingerprint.x}%`,
                top: `${fingerprint.y}%`,
                '--fingerprint-rotation':
                  `${fingerprint.rotation}deg`,
              } as CSSProperties}
            >
              <FingerprintGraphic />
            </span>
          ))}
        </div>

        <div className={styles.portraitLabel}>
          {revealed
            ? 'Human, after all.'
            : 'Uncover my identity.'}
        </div>
      </div>

      <div className={styles.identityControls}>
        <span className={styles.identityInstruction}>
          {revealed
            ? 'There is a human behind the screen.'
            : 'Brush across the fingerprints.'}
        </span>

        <button
          type="button"
          className={styles.revealButton}
          onClick={() => {
            if (revealed) {
              setErased([]);
            } else {
              revealAll();
            }
          }}
        >
          {revealed ? 'Reset' : 'Reveal all'}
        </button>
      </div>

      <div
        className={styles.identityProgress}
        role="progressbar"
        aria-label="Portrait reveal progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
      >
        <span
          style={{
            width: `${progress * 100}%`,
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
        HUEMAN — The world through my lens.
      </figcaption>
    </figure>
  );
}
