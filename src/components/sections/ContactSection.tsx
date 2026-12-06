import React, { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { resumeData } from '../../data/resumeData.ts';
import { useObservability } from '../../context/ObservabilityContext';

export const ContactSection: React.FC = () => {
  const { copyEmail } = useObservability();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [invalidField, setInvalidField] = useState<string | null>(null);

  const handleCopy = async () => {
    await copyEmail();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setInvalidField('name');
      setStatus('Enter your name before opening an email draft.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setInvalidField('email');
      setStatus('Enter a valid email address.');
      return;
    }
    if (!message.trim()) {
      setInvalidField('message');
      setStatus('Add a short note about the role or system.');
      return;
    }

    setInvalidField(null);
    setStatus('Opening your local email client with this draft. Nothing was sent from the browser.');

    const mailtoUrl = `mailto:${resumeData.personal.email}?subject=${encodeURIComponent(
      `Inquiry from ${name.trim()}`
    )}&body=${encodeURIComponent(`${message.trim()}\n\nReply to: ${email.trim()}`)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="relative z-[var(--z-base)] border-t border-[var(--color-rule)] py-20 sm:py-24">
      <div className="mx-auto grid w-full max-w-[var(--container)] grid-cols-1 gap-10 px-5 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-[length:var(--text-section)] leading-tight text-[var(--color-ink)]">
            Direct contact
          </h2>
          <p className="mt-3 text-base text-[var(--color-ink-2)]">
            {resumeData.personal.status}
          </p>

          <dl className="mt-6 divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)] text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 py-3.5">
              <dt className="text-[var(--color-muted)]">Email</dt>
              <dd className="flex items-center gap-2">
                <span className="font-mono text-xs text-[var(--color-ink)]">
                  {resumeData.personal.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[32px] items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-2.5 font-mono text-xs text-[var(--color-ink)] hover:border-[var(--color-accent)]"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-[var(--color-healthy)]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[var(--color-muted)]" aria-hidden="true" />
                  )}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </dd>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 py-3.5">
              <dt className="text-[var(--color-muted)]">Phone</dt>
              <dd>
                <a
                  href={`tel:${resumeData.personal.phone}`}
                  className="font-mono text-xs text-[var(--color-ink)] no-underline hover:text-[var(--color-accent)]"
                >
                  {resumeData.personal.phone}
                </a>
              </dd>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 py-3.5">
              <dt className="text-[var(--color-muted)]">Links</dt>
              <dd className="flex flex-wrap gap-3 text-xs font-medium">
                <a
                  href={resumeData.personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-ink-2)] hover:text-[var(--color-accent)]"
                >
                  GitHub
                </a>
                <a
                  href={resumeData.personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-ink-2)] hover:text-[var(--color-accent)]"
                >
                  LinkedIn
                </a>
                <a
                  href={resumeData.personal.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-ink-2)] hover:text-[var(--color-accent)]"
                >
                  LeetCode
                </a>
                <a
                  href="/Rishabh_Resume.pdf"
                  download="Rishabh_Kumar_Resume.pdf"
                  className="text-[var(--color-accent)] hover:underline"
                >
                  Resume PDF
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="deck-surface rounded-[var(--radius-lg)] p-6 lg:col-span-7">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-medium text-[var(--color-ink-2)]">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (invalidField === 'name') setInvalidField(null);
                }}
                aria-invalid={invalidField === 'name'}
                placeholder="Your name"
                className="mt-1.5 min-h-[44px] w-full rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-medium text-[var(--color-ink-2)]">
                Email address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (invalidField === 'email') setInvalidField(null);
                }}
                aria-invalid={invalidField === 'email'}
                placeholder="name@example.com"
                className="mt-1.5 min-h-[44px] w-full rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-3 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-[var(--color-ink-2)]">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (invalidField === 'message') setInvalidField(null);
                }}
                aria-invalid={invalidField === 'message'}
                placeholder="Role details, engineering team, or technical inquiry"
                className="mt-1.5 w-full rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] p-3 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] px-4 text-sm font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Open email draft</span>
              </button>
              <p className="min-h-[20px] font-mono text-xs text-[var(--color-muted)]" aria-live="polite">
                {status}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
