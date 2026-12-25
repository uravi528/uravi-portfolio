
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
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const isDark =
      localStorage.getItem('theme') === 'dark';

    setDark(isDark);

    document.documentElement.dataset.theme =
      isDark ? 'dark' : 'light';

    localStorage.removeItem('motion');
    delete document.documentElement.dataset.motion;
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

  return (
    <>
      <a className={styles.skip} href="#main">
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
              aria-label={
                dark
                  ? 'Switch to light mode'
                  : 'Switch to dark mode'
              }
              onClick={toggleTheme}
            >
              <span aria-hidden="true">
                {dark ? '☀' : '☾'}
              </span>
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}
