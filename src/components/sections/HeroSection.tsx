import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Check, Copy, Download, MapPin } from 'lucide-react';
import { resumeData } from '../../data/resumeData.ts';
import { useObservability } from '../../context/ObservabilityContext';
import { Hero3DStage } from '../three/Hero3DStage';

const KEY_HIGHLIGHTS = [
  { value: '1 to 4', label: 'Cloud LLM providers integrated (Solytics Partners)' },
  { value: '20%', label: 'SQL Server batch log reduction (AllianceBernstein)' },
  { value: '< 250 ms', label: 'Local AST + FAISS code retrieval latency' },
  { value: '9.1 / 10', label: 'B.E. Information Technology GPA at AIT Pune' }
];

export const HeroSection: React.FC = () => {
  const { copyEmail } = useObservability();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await copyEmail();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="hero"
      className="relative z-[var(--z-base)] flex min-h-[calc(100dvh-64px)] flex-col justify-between py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto my-auto grid w-full max-w-[var(--container)] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Left Column: Commanding Full-Screen Positioning & Primary Actions */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-rule-2)] bg-[var(--color-paper-2)] px-4 py-1.5 text-xs font-medium text-[var(--color-ink-2)]">
            <MapPin className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
            <span>Pune, India · Open to 2026 and 2027 Backend &amp; AI Roles</span>
          </div>

          <h1 className="mt-6 max-w-[14ch] text-[length:var(--text-display)] text-[var(--color-ink)]">
            Backend and AI Systems Engineer.
          </h1>

          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-[var(--color-ink-2)] sm:text-xl">
            I’m <strong className="font-medium text-[var(--color-ink)]">{resumeData.personal.name}</strong>. I design multi-cloud LLM telemetry pipelines, declarative batch validation engines, and local code retrieval systems in Python and SQL.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a href="#projects" className="ribbon-pill ribbon-pill--primary">
              <span>View projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="/Rishabh_Resume.pdf"
              download="Rishabh_Kumar_Resume.pdf"
              className="ribbon-pill"
            >
              <Download className="h-4 w-4 text-[var(--color-muted)]" aria-hidden="true" />
              <span>Resume PDF</span>
            </a>

            <button type="button" onClick={handleCopy} className="ribbon-pill">
              {copied ? (
                <Check className="h-4 w-4 text-[var(--color-healthy)]" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4 text-[var(--color-muted)]" aria-hidden="true" />
              )}
              <span>{copied ? 'Copied email' : 'Copy email'}</span>
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--color-rule)] pt-5 text-sm text-[var(--color-muted)]">
            <span>
              Current: <strong className="font-medium text-[var(--color-ink-2)]">Solytics Partners</strong>
            </span>
            <span>
              Previous: <strong className="font-medium text-[var(--color-ink-2)]">AllianceBernstein</strong>
            </span>
            <span>
              University: <strong className="font-medium text-[var(--color-ink-2)]">AIT Pune ’27</strong>
            </span>
          </div>
        </motion.div>

        {/* Right Column: Large Interactive 3D System Core Stage */}
        <motion.aside
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Interactive 3D system core"
          className="lg:col-span-6"
        >
          <div className="ribbon-card p-4 sm:p-5">
            <Hero3DStage />
          </div>
        </motion.aside>
      </div>

      {/* Full-width Bottom Impact Strip Anchoring the Bottom of the First Screen */}
      <div className="mx-auto mt-10 w-full max-w-[var(--container)] px-5 sm:px-8 lg:mt-12">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {KEY_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="ribbon-card px-4 py-3.5 sm:px-5 sm:py-4">
              <div className="ribbon-figure text-2xl text-[var(--color-accent)] sm:text-3xl">
                {item.value}
              </div>
              <div className="mt-1 text-xs leading-snug text-[var(--color-muted)]">
                {item.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 hidden justify-center lg:flex">
          <a
            href="#experience"
            className="inline-flex items-center gap-2 text-xs font-medium text-[var(--color-muted)] no-underline transition-colors hover:text-[var(--color-ink)]"
          >
            <span>Scroll to explore experience &amp; architectures</span>
            <ArrowDown className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
