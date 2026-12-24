
'use client';

import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Mail,
  Github,
  Linkedin,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import styles from './contact.module.css';

const categories = [
  'Career opportunity',
  'Collaboration',
  'Project inquiry',
  'Research and technology',
  'Creative work',
  'Just saying hello',
  'Other',
];

const initialForm = {
  name: '',
  email: '',
  category: '',
  subject: '',
  message: '',
  website: '',
};

type SubmissionStatus =
  | 'idle'
  | 'sending'
  | 'success'
  | 'error';

export default function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] =
    useState<SubmissionStatus>('idle');
  const [feedback, setFeedback] = useState('');

  function updateField(
    field: keyof typeof initialForm,
    value: string
  ) {
    setForm(previous => ({
      ...previous,
      [field]: value,
    }));

    if (status === 'error') {
      setStatus('idle');
      setFeedback('');
    }
  }

  async function submitMessage(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (status === 'sending') return;

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.category ||
      !form.subject.trim() ||
      form.message.trim().length < 10
    ) {
      setStatus('error');
      setFeedback(
        'Please complete all required fields and write a message of at least 10 characters.'
      );
      return;
    }

    setStatus('sending');
    setFeedback('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const result = await response
        .json()
        .catch(() => null);

      if (!response.ok || result?.success !== true) {
        throw new Error(
          response.status === 429
            ? 'Too many submissions. Please try again later.'
            : 'Your message could not be sent. Please try again or contact me directly by email.'
        );
      }

      setStatus('success');
      setForm(initialForm);
    } catch (error) {
      setStatus('error');

      setFeedback(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      );
    }
  }

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>
            UP / CORRESPONDENCE
          </span>

          <h1>
            Every conversation
            <em> begins somewhere.</em>
          </h1>

          <p>
            Whether it is an opportunity, an idea,
            a question about something I built,
            or simply a thought worth sharing,
            I would love to hear from you.
          </p>
        </div>

        <div
          className={styles.envelope}
          aria-hidden="true"
        >
          <svg viewBox="0 0 280 230" fill="none">
            <g className={styles.letter}>
              <rect
                x="65"
                y="15"
                width="150"
                height="145"
                rx="2"
                fill="var(--contact-paper)"
                stroke="currentColor"
              />

              <text
                x="85"
                y="43"
                fill="var(--contact-red)"
                fontSize="10"
                letterSpacing="2"
              >
                DEAR URAVI,
              </text>

              {[65, 82, 99, 116].map(y => (
                <path
                  key={y}
                  d={`M85 ${y} H195`}
                  stroke="currentColor"
                  opacity=".25"
                />
              ))}
            </g>

            <path
              d="M35 100 L140 40 L245 100 V210 H35 Z"
              fill="var(--contact-bg)"
              stroke="currentColor"
            />

            <path
              d="M35 100 L140 165 L245 100"
              stroke="currentColor"
            />

            <path
              d="M35 210 L110 145 M245 210 L170 145"
              stroke="currentColor"
            />

            <circle
              cx="140"
              cy="164"
              r="19"
              fill="var(--contact-red)"
            />

            <text
              x="140"
              y="169"
              textAnchor="middle"
              fill="#fffdf7"
              fontSize="13"
              fontFamily="Georgia"
            >
              UP
            </text>
          </svg>

          <span>A LITTLE CORRESPONDENCE.</span>
        </div>
      </header>

      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <span className={styles.eyebrow}>
            01 / FIND ME
          </span>

          <h2>Beyond this website.</h2>

          <p>
            I am interested in conversations about
            cybersecurity, creative technology,
            meaningful projects and opportunities
            to keep learning.
          </p>

          <div className={styles.socials}>
            <a href="mailto:uravi528@gmail.com">
              <Mail size={19} aria-hidden="true" />

              <div>
                <strong>Email</strong>
                <small>uravi528@gmail.com</small>
              </div>

              <ArrowUpRight
                size={15}
                aria-hidden="true"
              />
            </a>

            <a
              href="https://www.linkedin.com/in/uravi-patel-6b5b74246"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin
                size={19}
                aria-hidden="true"
              />

              <div>
                <strong>LinkedIn</strong>
                <small>Professional connections</small>
              </div>

              <ArrowUpRight
                size={15}
                aria-hidden="true"
              />
            </a>

            <a
              href="https://github.com/uravi528"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={19} aria-hidden="true" />

              <div>
                <strong>GitHub</strong>
                <small>Code and experiments</small>
              </div>

              <ArrowUpRight
                size={15}
                aria-hidden="true"
              />
            </a>
          </div>

          <div className={styles.availability}>
            <span>BASED IN</span>
            <strong>New York, United States</strong>

            <span>CURRENTLY EXPLORING</span>
            <p>
              Cybersecurity, early-career opportunities
              and creative technology.
            </p>
          </div>
        </aside>

        <section
          className={styles.formSection}
          aria-labelledby="contact-heading"
        >
          <span className={styles.eyebrow}>
            02 / WRITE TO ME
          </span>

          <h2 id="contact-heading">
            Leave a little note.
          </h2>

          {status === 'success' ? (
            <div
              className={styles.success}
              role="status"
            >
              <CheckCircle2
                size={42}
                aria-hidden="true"
              />

              <h3>Your note made it.</h3>

              <p>
                Thank you for taking the time to
                write to me. Your message has been
                submitted successfully.
              </p>

              <button
                type="button"
                onClick={() => {
                  setStatus('idle');
                  setFeedback('');
                }}
              >
                Write another note
              </button>
            </div>
          ) : (
            <form
              className={styles.form}
              onSubmit={submitMessage}
              aria-busy={status === 'sending'}
            >
              <p className={styles.requiredNote}>
                All visible fields are required.
              </p>

              <fieldset
                disabled={status === 'sending'}
                className={styles.fields}
              >
                <div className={styles.twoColumns}>
                  <label>
                    Your name

                    <input
                      name="name"
                      autoComplete="name"
                      placeholder="What should I call you?"
                      required
                      maxLength={100}
                      value={form.name}
                      onChange={event =>
                        updateField(
                          'name',
                          event.target.value
                        )
                      }
                    />
                  </label>

                  <label>
                    Your email

                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      required
                      maxLength={254}
                      value={form.email}
                      onChange={event =>
                        updateField(
                          'email',
                          event.target.value
                        )
                      }
                    />
                  </label>
                </div>

                <label>
                  What brings you here?

                  <select
                    name="category"
                    required
                    value={form.category}
                    onChange={event =>
                      updateField(
                        'category',
                        event.target.value
                      )
                    }
                  >
                    <option value="" disabled>
                      Choose a reason
                    </option>

                    {categories.map(category => (
                      <option
                        key={category}
                        value={category}
                      >
                        {category}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Subject

                  <input
                    name="subject"
                    required
                    maxLength={150}
                    placeholder="A few words about your note"
                    value={form.subject}
                    onChange={event =>
                      updateField(
                        'subject',
                        event.target.value
                      )
                    }
                  />
                </label>

                <label>
                  Your message

                  <textarea
                    name="message"
                    required
                    rows={7}
                    minLength={10}
                    maxLength={3000}
                    placeholder="Tell me what is on your mind..."
                    value={form.message}
                    aria-describedby="message-count"
                    onChange={event =>
                      updateField(
                        'message',
                        event.target.value
                      )
                    }
                  />
                </label>

                <div
                  id="message-count"
                  className={styles.characterCount}
                >
                  {form.message.length} / 3000
                </div>

                {/* Honeypot field.
                    Server-side verification required. */}
                <div
                  className={styles.honeypot}
                  aria-hidden="true"
                >
                  <label>
                    Leave this field empty

                    <input
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={event =>
                        updateField(
                          'website',
                          event.target.value
                        )
                      }
                    />
                  </label>
                </div>

                <div className={styles.privacy}>
                  <strong>A note on privacy.</strong>

                  <p>
                    Your contact information and
                    message will be used to receive
                    and respond to your inquiry.
                    Please do not include passwords,
                    credentials or confidential
                    information.
                  </p>
                </div>

                {status === 'error' && (
                  <div
                    className={styles.error}
                    role="alert"
                  >
                    {feedback}
                  </div>
                )}

                <button
                  type="submit"
                  className={styles.submit}
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2
                        className={styles.spinner}
                        size={18}
                        aria-hidden="true"
                      />
                      Sending your note...
                    </>
                  ) : (
                    <>
                      Send your note
                      <ArrowUpRight
                        size={18}
                        aria-hidden="true"
                      />
                    </>
                  )}
                </button>
              </fieldset>
            </form>
          )}
        </section>
      </div>

      <footer className={styles.footer}>
        <span>FROM ONE HUMAN TO ANOTHER.</span>

        <p>
          Behind every project, screen and line of
          code, there is a person.
        </p>

        <strong>— Uravi</strong>
      </footer>
    </main>
  );
}
