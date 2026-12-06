export type SectionId =
  | 'hero'
  | 'experience'
  | 'projects'
  | 'stack'
  | 'repositories'
  | 'record'
  | 'contact';

export type SimulationType = 'nimbus-rbac' | 'controlm-dag' | 'revrecover-webhook';

export type TopologyMode =
  | 'fan-in'
  | 'dag'
  | 'ast-cluster'
  | 'hash-ring'
  | 'radial-edge'
  | 'state-columns';

export interface PersonalInfo {
  name: string;
  role: string;
  tagline: string;
  email: string;
  phone: string;
  location: string;
  timezone: string;
  status: string;
  github: string;
  githubUsername: string;
  linkedin: string;
  leetcode: string;
  avatar: string;
}

export interface EducationInfo {
  institution: string;
  location: string;
  degree: string;
  gpa: string;
  period: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  type: string;
  location: string;
  serviceName: string;
  spanId: string;
  startOffsetPct: number;
  durationPct: number;
  durationLabel: string;
  description: string;
  techStack: string[];
  highlights: string[];
}

export interface SkillGroup {
  domain: string;
  summary: string;
  tools: string[];
}

export interface AchievementItem {
  title: string;
  organization: string;
  period: string;
  detail: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  featured: boolean;
  github: string;
  badge: string;
  year: string;
  problem: string;
  decision: string;
  result: string;
  summary: string;
  tech: string[];
  metrics: ProjectMetric[];
  architecture: Record<string, string>;
  keyHighlights: string[];
  topologyMode: TopologyMode;
  accentTone: 'cyan' | 'emerald' | 'amber';
  simulationType?: SimulationType;
}

export interface GitHubUser {
  login: string;
  name: string;
  avatar_url: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  location: string;
}

export interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  pushed_at?: string;
  topics?: string[];
}

export interface TelemetryNodeSpec {
  id: 'aws' | 'azure' | 'langsmith' | 'local';
  label: string;
  service: string;
  spanId: string;
  latencyMs: number;
  status: '200 OK';
  protocol: string;
  position: [number, number, number];
}
