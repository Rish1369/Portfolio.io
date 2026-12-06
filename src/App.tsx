import React from 'react';
import { MotionConfig } from 'framer-motion';
import { ObservabilityProvider } from './context/ObservabilityContext';
import { SceneBackdrop } from './components/three/SceneBackdrop';
import { TopNav } from './components/layout/TopNav';
import { HeroSection } from './components/sections/HeroSection';
import { ExperienceWaterfall } from './components/sections/ExperienceWaterfall';
import { ProjectsDeck } from './components/sections/ProjectsDeck';
import { ProjectDrawer } from './components/sections/ProjectDrawer';
import { SkillsMatrix } from './components/sections/SkillsMatrix';
import { RepoIndex } from './components/sections/RepoIndex';
import { BackgroundSection } from './components/sections/BackgroundSection';
import { ContactSection } from './components/sections/ContactSection';
import { CoverageHud } from './components/hud/CoverageHud';
import { CommandPalette } from './components/hud/CommandPalette';
import { resumeData } from './data/resumeData.ts';

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <ObservabilityProvider>
        <div className="relative min-h-dvh">
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>

          <SceneBackdrop />
          <TopNav />

          <main id="main-content" className="relative z-[var(--z-base)]">
            <HeroSection />
            <ExperienceWaterfall />
            <ProjectsDeck />
            <SkillsMatrix />
            <RepoIndex />
            <BackgroundSection />
            <ContactSection />
          </main>

          <footer className="relative z-[var(--z-base)] border-t border-[var(--color-rule)] bg-[var(--color-paper)] py-8 pb-24 sm:pb-10">
            <div className="mx-auto flex w-full max-w-[var(--container)] flex-wrap items-center justify-between gap-4 px-5 text-xs text-[var(--color-muted)] sm:px-6">
              <p className="font-mono">
                {resumeData.personal.name} / Observability Deck / {resumeData.personal.location}
              </p>
              <nav className="flex flex-wrap gap-5" aria-label="Footer navigation">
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
                  className="text-[var(--color-ink-2)] no-underline hover:text-[var(--color-accent)]"
                >
                  Resume PDF
                </a>
                <a
                  href="#hero"
                  className="text-[var(--color-ink-2)] no-underline hover:text-[var(--color-accent)]"
                >
                  Top
                </a>
              </nav>
            </div>
          </footer>

          <ProjectDrawer />
          <CoverageHud />
          <CommandPalette />
        </div>
      </ObservabilityProvider>
    </MotionConfig>
  );
};

export default App;
