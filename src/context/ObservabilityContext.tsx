import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { resumeData } from '../data/resumeData.ts';
import type { SectionId, TelemetryNodeSpec } from '../types/portfolio';

export const TELEMETRY_NODES: TelemetryNodeSpec[] = [
  {
    id: 'aws',
    label: 'AWS Bedrock',
    service: 'bedrock.us-east-1',
    spanId: 'sp_bed_904a',
    latencyMs: 11,
    status: '200 OK',
    protocol: 'OTLP/gRPC',
    position: [0.4, 1.85, 0.2]
  },
  {
    id: 'azure',
    label: 'Azure AI Foundry',
    service: 'foundry.eastus2',
    spanId: 'sp_azr_318f',
    latencyMs: 14,
    status: '200 OK',
    protocol: 'OTLP/HTTP',
    position: [4.15, 1.5, -0.35]
  },
  {
    id: 'langsmith',
    label: 'LangSmith',
    service: 'langsmith.traces',
    spanId: 'sp_lsm_772c',
    latencyMs: 9,
    status: '200 OK',
    protocol: 'JSON/Stream',
    position: [4.0, -1.55, 0.45]
  },
  {
    id: 'local',
    label: 'Local FAISS',
    service: 'faiss.minilm-v2',
    spanId: 'sp_loc_541e',
    latencyMs: 6,
    status: '200 OK',
    protocol: 'IPC/mmap',
    position: [0.55, -1.65, -0.25]
  }
];

export const INSPECTION_MILESTONES = [
  { id: 'hero-mesh', label: 'Hero Telemetry Mesh' },
  { id: 'trace-waterfall', label: 'OTel Trace Waterfall' },
  { id: 'sim-nimbus', label: 'Nimbus RBAC Masking' },
  { id: 'sim-controlm', label: 'Control-M Rule Validator' },
  { id: 'sim-revrecover', label: 'RevRecover Webhook Sim' },
  { id: 'stack-filter', label: 'Stack Cross-Filter' }
] as const;

export type MilestoneId = (typeof INSPECTION_MILESTONES)[number]['id'];

interface NodeBurstEvent {
  nodeId: TelemetryNodeSpec['id'];
  nonce: number;
}

interface ObservabilityContextValue {
  activeSection: SectionId;
  setActiveSection: (section: SectionId) => void;
  activeStackFilter: string | null;
  setActiveStackFilter: (tool: string | null) => void;
  toggleStackFilter: (tool: string) => void;
  hoveredProjectId: string | null;
  setHoveredProjectId: (id: string | null) => void;
  selectedProjectId: string | null;
  setSelectedProjectId: (id: string | null) => void;
  selectedNode: TelemetryNodeSpec;
  nodeBurst: NodeBurstEvent;
  triggerNodeBurst: (nodeId: TelemetryNodeSpec['id']) => void;
  inspectedSystems: ReadonlySet<MilestoneId>;
  markInspected: (id: MilestoneId) => void;
  wireframeMode: boolean;
  wireframeUnlocked: boolean;
  toggleWireframe: () => void;
  commandOpen: boolean;
  setCommandOpen: React.Dispatch<React.SetStateAction<boolean>>;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  copyEmail: () => Promise<boolean>;
  navigateToSection: (section: SectionId) => void;
}

const ObservabilityContext = createContext<ObservabilityContextValue | null>(null);

function randomSpanSuffix(): string {
  return Math.floor(0x1000 + Math.random() * 0xefff).toString(16);
}

export const ObservabilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [activeStackFilter, setActiveStackFilterState] = useState<string | null>(null);
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedNode, setSelectedNode] = useState<TelemetryNodeSpec>(TELEMETRY_NODES[0]);
  const [nodeBurst, setNodeBurst] = useState<NodeBurstEvent>({ nodeId: 'aws', nonce: 0 });
  const [inspectedSystems, setInspectedSystems] = useState<Set<MilestoneId>>(() => new Set());
  const [wireframeMode, setWireframeMode] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const hasCelebratedRef = useRef(false);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3600);
  }, []);

  const markInspected = useCallback(
    (id: MilestoneId) => {
      setInspectedSystems((prev) => {
        if (prev.has(id)) return prev;
        const next = new Set(prev);
        next.add(id);
        if (next.size === INSPECTION_MILESTONES.length && !hasCelebratedRef.current) {
          hasCelebratedRef.current = true;
          window.setTimeout(() => {
            showToast('All systems verified. Zero runtime conflicts.');
          }, 80);
        }
        return next;
      });
    },
    [showToast]
  );

  const triggerNodeBurst = useCallback(
    (nodeId: TelemetryNodeSpec['id']) => {
      const base = TELEMETRY_NODES.find((n) => n.id === nodeId) ?? TELEMETRY_NODES[0];
      const jitter = Math.floor(Math.random() * 5) - 2;
      const updatedNode: TelemetryNodeSpec = {
        ...base,
        spanId: `sp_${base.id.slice(0, 3)}_${randomSpanSuffix()}`,
        latencyMs: Math.max(3, base.latencyMs + jitter)
      };
      setSelectedNode(updatedNode);
      setNodeBurst((prev) => ({ nodeId, nonce: prev.nonce + 1 }));
      markInspected('hero-mesh');
    },
    [markInspected]
  );

  const setActiveStackFilter = useCallback(
    (tool: string | null) => {
      setActiveStackFilterState(tool);
      if (tool) {
        markInspected('stack-filter');
      }
    },
    [markInspected]
  );

  const toggleStackFilter = useCallback(
    (tool: string) => {
      setActiveStackFilterState((prev) => {
        const next = prev === tool ? null : tool;
        if (next) {
          markInspected('stack-filter');
        }
        return next;
      });
    },
    [markInspected]
  );

  const wireframeUnlocked = inspectedSystems.size >= INSPECTION_MILESTONES.length;

  const toggleWireframe = useCallback(() => {
    setWireframeMode((prev) => {
      const next = !prev;
      showToast(next ? '3D Wireframe Shader: enabled' : '3D Wireframe Shader: standard');
      return next;
    });
  }, [showToast]);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(resumeData.personal.email);
      showToast(`Copied ${resumeData.personal.email}`);
      return true;
    } catch {
      showToast(resumeData.personal.email);
      return false;
    }
  }, [showToast]);

  const navigateToSection = useCallback((section: SectionId) => {
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Track active scroll section
  useEffect(() => {
    const sectionIds: SectionId[] = ['hero', 'experience', 'projects', 'stack', 'repositories', 'record', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        let topEntry: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!topEntry || entry.intersectionRatio > topEntry.intersectionRatio) {
              topEntry = entry;
            }
          }
        }
        if (topEntry?.target.id) {
          setActiveSection(topEntry.target.id as SectionId);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const value = useMemo<ObservabilityContextValue>(
    () => ({
      activeSection,
      setActiveSection,
      activeStackFilter,
      setActiveStackFilter,
      toggleStackFilter,
      hoveredProjectId,
      setHoveredProjectId,
      selectedProjectId,
      setSelectedProjectId,
      selectedNode,
      nodeBurst,
      triggerNodeBurst,
      inspectedSystems,
      markInspected,
      wireframeMode,
      wireframeUnlocked,
      toggleWireframe,
      commandOpen,
      setCommandOpen,
      toastMessage,
      showToast,
      copyEmail,
      navigateToSection
    }),
    [
      activeSection,
      activeStackFilter,
      setActiveStackFilter,
      toggleStackFilter,
      hoveredProjectId,
      selectedProjectId,
      selectedNode,
      nodeBurst,
      triggerNodeBurst,
      inspectedSystems,
      markInspected,
      wireframeMode,
      wireframeUnlocked,
      toggleWireframe,
      commandOpen,
      toastMessage,
      showToast,
      copyEmail,
      navigateToSection
    ]
  );

  return <ObservabilityContext.Provider value={value}>{children}</ObservabilityContext.Provider>;
};

export function useObservability(): ObservabilityContextValue {
  const ctx = useContext(ObservabilityContext);
  if (!ctx) {
    throw new Error('useObservability must be used inside ObservabilityProvider');
  }
  return ctx;
}
