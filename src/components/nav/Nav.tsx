
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import styles from './Nav.module.css';

const links = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/work', 'Work'],
  ['/notes', 'Notebook'],
  ['/photography', 'Photography'],
  ['/contact', 'Contact'],
];

export function Nav() {
  const path = usePathname();

  const [dark, setDark] = useState(false);
  const [quiet, setQuiet] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const theme = localStorage.getItem('theme');
    const motion = localStorage.getItem('motion');

    const isDark = theme === 'dark';

    const isQuiet =
      motion === 'off' ||
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

    setDark(isDark);
    setQuiet(isQuiet);

    document.documentElement.dataset.theme =
      isDark ? 'dark' : 'light';

    document.documentElement.dataset.motion =
      isQuiet ? 'off' : 'on';
  }, []);

  function toggleTheme() {
    const next = !dark;

    setDark(next);

    document.documentElement.dataset.theme =
      next ? 'dark' : 'light';

    localStorage.setItem(
      'theme',
      next ? 'dark' : 'light'
    );
  }

  function toggleMotion() {
    const next = !quiet;

    setQuiet(next);

    document.documentElement.dataset.motion =
      next ? 'off' : 'on';

    localStorage.setItem(
      'motion',
      next ? 'off' : 'on'
    );
  }

  return (
    <>
      <a
        className={styles.skip}
        href="#main"
      >
        Skip to content
      </a>

      <header
        className={styles.header}
        onKeyDown={event => {
          if (event.key === 'Escape' && menu) {
            setMenu(false);

            document
              .getElementById('mobile-menu-toggle')
              ?.focus();
          }
        }}
      >
        <nav
          className={styles.nav}
          aria-label="Main navigation"
        >
          <Link
            href="/"
            className={styles.logo}
            aria-label="Uravi Patel, home"
            onClick={() => setMenu(false)}
          >
            <svg
              viewBox="0 0 50 50"
              width="42"
              height="42"
              fill="none"
              stroke="var(--portfolio-accent, #b32639)"
              strokeWidth="2"
              aria-hidden="true"
              focusable="false"
              style={{
                display: 'block',
                overflow: 'visible',
              }}
            >
              <path
                d="M3 4 C20 0 0 39 17 39 C34 39 14 5 31 5 C51 5 49 25 31 25 L31 46"
              />
            </svg>
          </Link>

          <button
            id="mobile-menu-toggle"
            className={styles.menuToggle}
            type="button"
            aria-expanded={menu}
            aria-controls="portfolio-navigation"
            onClick={() => setMenu(!menu)}
          >
            {menu ? 'Close' : 'Menu'}
          </button>

          <div
            id="portfolio-navigation"
            className={`${styles.links} ${
              menu ? styles.open : ''
            }`}
          >
            {links.map(([href, label]) => {
              const current =
                path === href ||
                (
                  href === '/work' &&
                  path.startsWith('/projects/')
                );

              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={
                    current ? 'page' : undefined
                  }
                  onClick={() => setMenu(false)}
                >
                  {label}
                </Link>
              );
            })}
          </div>

          <div className={styles.controls}>
            <a
              className={styles.resume}
              href="/UraviPatel_Resume.pdf"
            >
              Résumé
            </a>

            <button
              type="button"
              className={styles.theme}
              aria-label="Dark appearance"
              aria-pressed={dark}
              onClick={toggleTheme}
            >
              <span aria-hidden="true">
                {dark ? '☀' : '☾'}
              </span>
            </button>

            <details className={styles.settings}>
              <summary aria-label="Accessibility preferences">
                <span aria-hidden="true">⚙</span>
              </summary>

              <div className={styles.preferences}>
                <h2>Preferences</h2>

                <label>
                  <span>Reduce motion</span>

                  <input
                    type="checkbox"
                    checked={quiet}
                    onChange={toggleMotion}
                  />
                </label>

                <label>
                  <span>Dark appearance</span>

                  <input
                    type="checkbox"
                    checked={dark}
                    onChange={toggleTheme}
                  />
                </label>

                <p>
                  Preferences are saved on this device.
                </p>
              </div>
            </details>
          </div>
        </nav>
      </header>
    </>
  );
}
