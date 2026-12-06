import React, { useMemo, useState } from 'react';
import { Command } from 'cmdk';
import { ArrowRight, Box, Copy, Filter, Layers, Terminal } from 'lucide-react';
import { projectsData } from '../../data/projectsData.ts';
import { resumeData } from '../../data/resumeData.ts';
import { useObservability } from '../../context/ObservabilityContext';
import type { SectionId } from '../../types/portfolio';

const SECTION_DESTINATIONS: { id: SectionId; label: string }[] = [
  { id: 'hero', label: 'Hero Telemetry Mesh' },
  { id: 'experience', label: 'Experience Trace Waterfall' },
  { id: 'projects', label: 'Systems Built' },
  { id: 'stack', label: 'Stack Cross-Filter Matrix' },
  { id: 'repositories', label: 'Public Repositories' },
  { id: 'record', label: 'Education and Record' },
  { id: 'contact', label: 'Direct Contact' }
];

export const CommandPalette: React.FC = () => {
  const {
    commandOpen,
    setCommandOpen,
    navigateToSection,
    setSelectedProjectId,
    setActiveStackFilter,
    copyEmail,
    toggleWireframe,
    wireframeMode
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
      label="Observability Deck command palette"
    >
      <Command.Input
        value={search}
        onValueChange={setSearch}
        placeholder="Type a command: goto projects, copy email, toggle wireframe, stack:ClickHouse"
      />
      <Command.List>
        <Command.Empty>No matching command or stack filter.</Command.Empty>

        <Command.Group heading="Actions">
          <Command.Item
            value="copy email rishabhrai5649@gmail.com"
            onSelect={() => {
              void copyEmail();
              closeAndReset();
            }}
          >
            <span className="flex items-center gap-2">
              <Copy className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
              <span>copy email</span>
            </span>
            <span className="font-mono text-xs text-[var(--color-muted)]">
              {resumeData.personal.email}
            </span>
          </Command.Item>

          <Command.Item
            value="toggle wireframe shader 3d mesh"
            onSelect={() => {
              toggleWireframe();
              closeAndReset();
            }}
          >
            <span className="flex items-center gap-2">
              <Box className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
              <span>toggle wireframe</span>
            </span>
            <span className="font-mono text-xs text-[var(--color-muted)]">
              {wireframeMode ? 'active' : 'standard'}
            </span>
          </Command.Item>

          <Command.Item
            value="clear reset stack filter"
            onSelect={() => {
              setActiveStackFilter(null);
              closeAndReset();
            }}
          >
            <span className="flex items-center gap-2">
              <Terminal className="h-3.5 w-3.5 text-[var(--color-muted)]" aria-hidden="true" />
              <span>clear stack filter</span>
            </span>
            <span className="font-mono text-xs text-[var(--color-muted)]">show all</span>
          </Command.Item>
        </Command.Group>

        <Command.Group heading="Navigate (goto)">
          {SECTION_DESTINATIONS.map((sec) => (
            <Command.Item
              key={sec.id}
              value={`goto ${sec.id} ${sec.label}`}
              onSelect={() => {
                navigateToSection(sec.id);
                closeAndReset();
              }}
            >
              <span className="flex items-center gap-2">
                <ArrowRight className="h-3.5 w-3.5 text-[var(--color-muted)]" aria-hidden="true" />
                <span>goto {sec.id}</span>
              </span>
              <span className="font-mono text-xs text-[var(--color-muted)]">{sec.label}</span>
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading="Inspect project (goto)">
          {projectsData.map((proj) => (
            <Command.Item
              key={proj.id}
              value={`goto ${proj.id} ${proj.title} ${proj.category}`}
              onSelect={() => {
                navigateToSection('projects');
                setSelectedProjectId(proj.id);
                closeAndReset();
              }}
            >
              <span className="flex items-center gap-2">
                <Layers className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                <span>goto {proj.title}</span>
              </span>
              <span className="font-mono text-xs text-[var(--color-muted)]">{proj.year}</span>
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading="Cross-filter stack (stack:<tool>)">
          {allTools.map((tool) => (
            <Command.Item
              key={tool}
              value={`stack:${tool} filter ${tool}`}
              onSelect={() => {
                setActiveStackFilter(tool);
                navigateToSection('projects');
                closeAndReset();
              }}
            >
              <span className="flex items-center gap-2 font-mono text-xs">
                <Filter className="h-3.5 w-3.5 text-[var(--color-healthy)]" aria-hidden="true" />
                <span>stack:{tool}</span>
              </span>
              <span className="font-mono text-xs text-[var(--color-muted)]">filter deck</span>
            </Command.Item>
          ))}
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
};
