import React, { useMemo, useState } from 'react';
import { Command } from 'cmdk';
import { ArrowRight, Copy, Download, Filter, Layers, XCircle } from 'lucide-react';
import { projectsData } from '../../data/projectsData.ts';
import { resumeData } from '../../data/resumeData.ts';
import { useObservability } from '../../context/ObservabilityContext';
import type { SectionId } from '../../types/portfolio';

const SECTION_DESTINATIONS: { id: SectionId; label: string }[] = [
  { id: 'hero', label: 'Overview' },
  { id: 'experience', label: 'Work Experience' },
  { id: 'projects', label: 'Featured Projects' },
  { id: 'stack', label: 'Technical Skills' },
  { id: 'repositories', label: 'GitHub Repositories' },
  { id: 'record', label: 'Education & Achievements' },
  { id: 'contact', label: 'Contact' }
];

export const CommandPalette: React.FC = () => {
  const {
    commandOpen,
    setCommandOpen,
    navigateToSection,
    setSelectedProjectId,
    setActiveStackFilter,
    copyEmail
  } = useObservability();

  const [search, setSearch] = useState('');

  const allTools = useMemo(() => {
    const set = new Set<string>();
    resumeData.skillGroups.forEach((g) => g.tools.forEach((t) => set.add(t)));
    return Array.from(set);
  }, []);

  const closeAndReset = () => {
    setCommandOpen(false);
    setSearch('');
  };

  return (
    <Command.Dialog
      open={commandOpen}
      onOpenChange={(open) => {
        setCommandOpen(open);
        if (!open) setSearch('');
      }}
      label="Quick navigation and search"
    >
      <Command.Input
        value={search}
        onValueChange={setSearch}
        placeholder="Jump to a section, open a project, or filter by skill..."
      />
      <Command.List>
        <Command.Empty>No matching section, project, or skill.</Command.Empty>

        <Command.Group heading="Quick actions">
          <Command.Item
            value="copy email rishabhrai5649@gmail.com"
            onSelect={() => {
              void copyEmail();
              closeAndReset();
            }}
          >
            <span className="flex items-center gap-2">
              <Copy className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
              <span>Copy email address</span>
            </span>
            <span className="font-mono text-xs text-[var(--color-muted)]">
              {resumeData.personal.email}
            </span>
          </Command.Item>

          <Command.Item
            value="download resume pdf"
            onSelect={() => {
              window.open('/Rishabh_Resume.pdf', '_blank');
              closeAndReset();
            }}
          >
            <span className="flex items-center gap-2">
              <Download className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
              <span>Open Resume PDF</span>
            </span>
            <span className="font-mono text-xs text-[var(--color-muted)]">PDF</span>
          </Command.Item>

          <Command.Item
            value="clear reset skill filter"
            onSelect={() => {
              setActiveStackFilter(null);
              closeAndReset();
            }}
          >
            <span className="flex items-center gap-2">
              <XCircle className="h-3.5 w-3.5 text-[var(--color-muted)]" aria-hidden="true" />
              <span>Clear skill filter</span>
            </span>
            <span className="font-mono text-xs text-[var(--color-muted)]">Show all</span>
          </Command.Item>
        </Command.Group>

        <Command.Group heading="Sections">
          {SECTION_DESTINATIONS.map((sec) => (
            <Command.Item
              key={sec.id}
              value={`go to ${sec.id} ${sec.label}`}
              onSelect={() => {
                navigateToSection(sec.id);
                closeAndReset();
              }}
            >
              <span className="flex items-center gap-2">
                <ArrowRight className="h-3.5 w-3.5 text-[var(--color-muted)]" aria-hidden="true" />
                <span>{sec.label}</span>
              </span>
              <span className="font-mono text-xs text-[var(--color-muted)]">#{sec.id}</span>
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading="Projects">
          {projectsData.map((proj) => (
            <Command.Item
              key={proj.id}
              value={`project ${proj.id} ${proj.title} ${proj.category}`}
              onSelect={() => {
                navigateToSection('projects');
                setSelectedProjectId(proj.id);
                closeAndReset();
              }}
            >
              <span className="flex items-center gap-2">
                <Layers className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                <span>{proj.title}</span>
              </span>
              <span className="font-mono text-xs text-[var(--color-muted)]">{proj.year}</span>
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading="Filter by skill">
          {allTools.map((tool) => (
            <Command.Item
              key={tool}
              value={`skill ${tool} filter ${tool}`}
              onSelect={() => {
                setActiveStackFilter(tool);
                navigateToSection('projects');
                closeAndReset();
              }}
            >
              <span className="flex items-center gap-2">
                <Filter className="h-3.5 w-3.5 text-[var(--color-healthy)]" aria-hidden="true" />
                <span>{tool}</span>
              </span>
              <span className="font-mono text-xs text-[var(--color-muted)]">Filter</span>
            </Command.Item>
          ))}
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
};
