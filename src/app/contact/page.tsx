
'use client';

import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Mail,
  Github,
  Linkedin,
  Copy,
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
};

const emailAddress = 'uravi528@gmail.com';

export default function ContactPage() {
  const [form, setForm] = useState(initialForm);

  const [feedback, setFeedback] = useState('');

  const [isError, setIsError] = useState(false);

  function updateField(
    field: keyof typeof initialForm,
    value: string
  ) {
    setForm(previous => ({
      ...previous,
      [field]: value,
    }));

    setFeedback('');
    setIsError(false);
  }

  function getMessage() {
    return [
      'Hi Uravi,',
      '',
      form.message.trim(),
      '',
      'Best,',
      form.name.trim(),
      '',
      `Email: ${form.email.trim()}`,
      `Reason: ${form.category}`,
    ].join('\r\n');
  }

  function submitMessage(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.category ||
      !form.subject.trim() ||
      form.message.trim().length < 10
    ) {
      setIsError(true);

      setFeedback(
        'Please complete all required fields and write a message of at least 10 characters.'
      );

      return;
    }

    const subject = encodeURIComponent(
      `[Portfolio] ${form.subject.trim()}`
    );

    const body = encodeURIComponent(
      getMessage()
    );

    const draft =
      `mailto:${emailAddress}?subject=${subject}&body=${body}`;

    setIsError(false);

    setFeedback(
      'Please send the draft through your email application. If it does not open, copy your message and send it directly to my email address.'
    );

    window.location.href = draft;
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(
        [
          `To: ${emailAddress}`,
          `Subject: ${form.subject.trim()}`,
          '',
          getMessage(),
        ].join('\n')
      );

      setIsError(false);

      setFeedback(
        'Your message has been copied. You can paste it into your preferred email application.'
      );
    } catch {
      setIsError(true);

      setFeedback(
        'Unable to copy automatically. Please select and copy your message manually.'
      );
    }
  }

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div>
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

          <span>A little correspondence.</span>
        </div>
      </header>

      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <h2>Beyond this website.</h2>

          <p>
            I am interested in conversations about
            cybersecurity, creative technology,
            meaningful projects and opportunities
            to keep learning.
          </p>

          <div className={styles.socials}>
            <a href={`mailto:${emailAddress}`}>
              <Mail
                size={19}
                aria-hidden="true"
              />

              <div>
                <strong>Email</strong>
                <small>{emailAddress}</small>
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
                <small>
                  Professional connections
                </small>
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
              <Github
                size={19}
                aria-hidden="true"
              />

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

            <strong>
              New York, United States
            </strong>

            <span>CURRENTLY EXPLORING</span>

            <p>
              Cybersecurity, early-career
              opportunities and creative technology.
            </p>
          </div>
        </aside>

        <section
          className={styles.formSection}
          aria-labelledby="contact-heading"
        >
          <h2 id="contact-heading">
            Leave a little note.
          </h2>

          <form
            className={styles.form}
            onSubmit={submitMessage}
            aria-describedby="contact-instructions"
          >
            <p
              id="contact-instructions"
              className={styles.requiredNote}
            >
              Write your message below and open
              it in your preferred email application.
              All fields are required.
            </p>

            <fieldset className={styles.fields}>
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

              <div className={styles.privacy}>
                <strong>A note on privacy.</strong>

                <p>
                  This website does not submit or
                  store your contact information.
                  Your message is prepared locally
                  and opened in your email application.
                  Please avoid including passwords
                  or confidential information.
                </p>
              </div>

              <button
                type="submit"
                className={styles.submit}
              >
                Open email draft

                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={copyMessage}
                disabled={!form.message.trim()}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  padding: '12px 16px',
                  border: '1px solid currentColor',
                  borderRadius: '4px',
                  background: 'transparent',
                  color: 'inherit',
                  cursor: form.message.trim()
                    ? 'pointer'
                    : 'default',
                  opacity: form.message.trim()
                    ? 1
                    : 0.45,
                  fontSize: '13px',
                }}
              >
                <Copy
                  size={15}
                  aria-hidden="true"
                />

                Copy message instead
              </button>

              {feedback && (
                <div
                  className={
                    isError
                      ? styles.error
                      : styles.privacy
                  }
                  role={
                    isError
                      ? 'alert'
                      : 'status'
                  }
                >
                  {feedback}
                </div>
              )}

              <p className={styles.requiredNote}>
                Prefer to write directly?{' '}

                <a
                  href={`mailto:${emailAddress}`}
                  style={{
                    color: 'inherit',
                    textDecoration: 'underline',
                    textUnderlineOffset: '4px',
                    overflowWrap: 'anywhere',
                  }}
                >
                  {emailAddress}
                </a>
              </p>
            </fieldset>
          </form>
        </section>
      </div>

      <footer className={styles.footer}>
        <span>From one human to another.</span>

        <p>
          Behind every project, screen and line
          of code, there is a person.
        </p>

        <strong>— Uravi</strong>
      </footer>
    </div>
  );
}
