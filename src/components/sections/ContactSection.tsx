import React, { useEffect, useState } from 'react';
import { Check, Copy, Mail, Phone } from 'lucide-react';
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
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        setIstTime(
          new Intl.DateTimeFormat('en-US', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
          }).format(new Date())
        );
      } catch {
        setIstTime('IST (UTC+5:30)');
      }
    };
    update();
    const id = window.setInterval(update, 30000);
    return () => window.clearInterval(id);
  }, []);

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
      setStatus('Add a short note about the role or project.');
      return;
    }

    setInvalidField(null);
    setStatus('Opening your local email client with this draft.');

    const mailtoUrl = `mailto:${resumeData.personal.email}?subject=${encodeURIComponent(
      `Inquiry from ${name.trim()}`
    )}&body=${encodeURIComponent(`${message.trim()}\n\nReply to: ${email.trim()}`)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="relative z-[var(--z-base)] flex min-h-[calc(100dvh-140px)] flex-col justify-center border-t border-[var(--color-rule)] py-24 lg:py-28">
      <div className="mx-auto grid w-full max-w-[var(--container)] grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <h2 className="text-[length:var(--text-section)] text-[var(--color-ink)]">
            Get in touch
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)]">
            {resumeData.personal.status}
          </p>

          <div className="mt-6 space-y-3">
            {/* Pune, India Meridian & Live IST Visual Card */}
            <div className="ribbon-card flex items-center justify-between gap-4 p-4">
              <div>
                <div className="text-xs text-[var(--color-muted)]">Base coordinates</div>
                <div className="mt-0.5 font-medium text-sm text-[var(--color-ink)]">
                  Pune, India · 18.52° N, 73.85° E
                </div>
                <div className="mt-1 flex items-center gap-1.5 font-mono text-xs text-[var(--color-healthy)]">
                  <span className="h-2 w-2 rounded-full bg-[var(--color-healthy)]" aria-hidden="true" />
                  <span>{istTime ? `${istTime} IST` : 'UTC+5:30'}</span>
                </div>
              </div>

              <svg viewBox="0 0 72 72" className="h-14 w-14 shrink-0" aria-hidden="true">
                <circle cx="36" cy="36" r="30" fill="var(--color-recess)" stroke="var(--color-rule-2)" />
                <ellipse cx="36" cy="36" rx="16" ry="30" fill="none" stroke="var(--color-rule)" />
                <ellipse cx="36" cy="36" rx="30" ry="12" fill="none" stroke="var(--color-rule)" />
                <circle cx="46" cy="28" r="3.5" fill="var(--color-accent)" />
                <circle cx="46" cy="28" r="8" fill="none" stroke="var(--color-accent)" strokeOpacity="0.45" />
              </svg>
            </div>

            <div className="ribbon-card flex items-center justify-between gap-3 p-4">
              <div className="min-w-0">
                <div className="text-xs text-[var(--color-muted)]">Email</div>
                <div className="mt-0.5 truncate font-mono text-xs text-[var(--color-ink)]">
                  {resumeData.personal.email}
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="ribbon-pill ribbon-pill--sm shrink-0"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-[var(--color-healthy)]" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[var(--color-muted)]" aria-hidden="true" />
                )}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="ribbon-card flex items-center justify-between gap-3 p-4">
              <div>
                <div className="text-xs text-[var(--color-muted)]">Phone</div>
                <a
                  href={`tel:${resumeData.personal.phone}`}
                  className="mt-0.5 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--color-ink)] no-underline hover:text-[var(--color-accent)]"
                >
                  <Phone className="h-3.5 w-3.5 text-[var(--color-muted)]" aria-hidden="true" />
                  <span>{resumeData.personal.phone}</span>
                </a>
              </div>
            </div>

            <div className="ribbon-card flex flex-wrap items-center justify-between gap-3 p-4 text-sm font-medium">
              <a
                href={resumeData.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-ink-2)] no-underline hover:text-[var(--color-accent)]"
              >
                GitHub
              </a>
              <a
                href={resumeData.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-ink-2)] no-underline hover:text-[var(--color-accent)]"
              >
                LinkedIn
              </a>
              <a
                href={resumeData.personal.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-ink-2)] no-underline hover:text-[var(--color-accent)]"
              >
                LeetCode
              </a>
              <a
                href="/Rishabh_Resume.pdf"
                download="Rishabh_Kumar_Resume.pdf"
                className="text-[var(--color-accent)] no-underline hover:underline"
              >
                Resume PDF
              </a>
            </div>
          </div>
        </div>

        <div className="ribbon-card p-6 sm:p-7 lg:col-span-7">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                  className="ribbon-well mt-1.5 min-h-[44px] w-full px-3.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]"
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
                  className="ribbon-well mt-1.5 min-h-[44px] w-full px-3.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]"
                />
              </div>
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
                className="ribbon-well mt-1.5 w-full p-3.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button type="submit" className="ribbon-pill ribbon-pill--primary">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send message</span>
              </button>
              <p className="min-h-[20px] text-xs text-[var(--color-muted)]" aria-live="polite">
                {status}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
