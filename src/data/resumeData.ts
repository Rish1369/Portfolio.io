import type {
  AchievementItem,
  EducationInfo,
  ExperienceItem,
  PersonalInfo,
  SkillGroup
} from '../types/portfolio';

export interface ResumeData {
  personal: PersonalInfo;
  education: EducationInfo;
  experience: ExperienceItem[];
  skillGroups: SkillGroup[];
  achievements: AchievementItem[];
}

export const resumeData: ResumeData = {
  personal: {
    name: 'Rishabh Kumar',
    role: 'Backend and AI systems engineer',
    tagline: 'I build multi-cloud telemetry pipelines, batch validation engines, and AST code retrieval agents.',
    email: 'rishabhrai5649@gmail.com',
    phone: '+91-7237007512',
    location: 'Pune, India',
    timezone: 'IST (UTC+5:30)',
    status: 'B.E. Information Technology (2027), AIT Pune. Open to backend and AI systems roles.',
    github: 'https://github.com/Rish1369',
    githubUsername: 'rish1369',
    linkedin: 'https://linkedin.com/in/rishabh-kumar-872950290',
    leetcode: 'https://leetcode.com/rishabhrai5649',
    avatar: '/avatar.jpg'
  },

  education: {
    institution: 'Army Institute of Technology, Pune',
    location: 'Pune, India',
    degree: 'B.E. in Information Technology',
    gpa: '9.1 / 10.0',
    period: '2023 to 2027',
    highlights: [
      'GPA 9.1 / 10.0 across Networks, DBMS, Operating Systems, and Theory of Computation',
      'Web Development Lead, Google Developer Student Clubs (2024 to 2026)',
      'Rank 1 at GDSC Enliven Hackathon and Rank 3 at PICT Web Weaver'
    ]
  },

  experience: [
    {
      id: 'solytics',
      company: 'Solytics Partners',
      role: 'Backend Development Intern',
      period: 'Aug 2026 to Present',
      type: 'Internship',
      location: 'Pune, India',
      serviceName: 'nimbus-uno.ingest',
      spanId: 'sp_019a4f8c',
      startOffsetPct: 68,
      durationPct: 32,
      durationLabel: 'Active span',
      description: 'Built multi-cloud LLM log ingestion connectors and telemetry masking pipelines for the Nimbus Uno observability platform.',
      techStack: [
        'Python',
        'FastAPI',
        'Django',
        'Celery',
        'Redis',
        'ClickHouse',
        'Elasticsearch',
        'AWS Bedrock',
        'Azure AI Foundry',
        'LangSmith',
        'OpenTelemetry'
      ],
      highlights: [
        'Built Python connectors for AWS Bedrock, Azure AI Foundry, and LangSmith, expanding supported cloud providers from 1 to 4.',
        'Standardized heterogeneous logs into OpenTelemetry spans with PII redaction and query-time RBAC prompt masking across ClickHouse and Elasticsearch, verified with 2,500+ lines of unit and integration tests.',
        'Implemented Celery and Redis sync pipelines with health pre-checks and idempotent backfill across tens of thousands of runs.'
      ]
    },
    {
      id: 'alliancebernstein',
      company: 'AllianceBernstein',
      role: 'Software Engineering Intern',
      period: 'Jun 2026 to Aug 2026',
      type: 'Internship',
      location: 'Pune, India',
      serviceName: 'controlm.validator',
      spanId: 'sp_0198d21b',
      startOffsetPct: 52,
      durationPct: 22,
      durationLabel: '3 mo span',
      description: 'Replaced hardcoded batch validation checks and manual database permission lookups for enterprise Control-M workflows.',
      techStack: ['Python', 'Control-M', 'T-SQL', 'Microsoft SQL Server', 'RBAC'],
      highlights: [
        'Built a declarative validation engine over Control-M job metadata with 25+ automated rules, catching Quantitative Resource conflicts before runtime.',
        'Profiled SQL Server stored procedures and gated verbose debug writes, reducing recurring database log volume by 20% (~400 MB/month) with no telemetry loss.',
        'Automated multi-role RBAC permission audits in T-SQL, replacing manual GUI inspection.'
      ]
    },
    {
      id: 'gdsc',
      company: 'Google Developer Student Clubs',
      role: 'Web Development Lead',
      period: '2024 to 2026',
      type: 'Leadership',
      location: 'AIT Pune',
      serviceName: 'gdsc-ait.portal',
      spanId: 'sp_018c7710',
      startOffsetPct: 0,
      durationPct: 58,
      durationLabel: '24 mo span',
      description: 'Maintained chapter web infrastructure, ran technical workshops, and managed code review workflows for student engineering teams.',
      techStack: ['React', 'TypeScript', 'Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'Docker'],
      highlights: [
        'Built and operated event registration portals supporting 1,500+ concurrent users during campus hackathons.',
        'Mentored 100+ junior developers on REST API design, Docker containerization, and Git branching workflows.',
        'Introduced automated CI checks and pull request templates across chapter repositories.'
      ]
    }
  ],

  skillGroups: [
    {
      domain: 'Backend and Distributed Systems',
      summary: 'Async HTTP services, worker queues, idempotent webhook ingestion, and container orchestration.',
      tools: ['Python', 'FastAPI', 'Django', 'Celery', 'Redis', 'Docker', 'Node.js', 'Express']
    },
    {
      domain: 'AI and LLM Systems',
      summary: 'OpenTelemetry trace normalization, AST-chunked retrieval, local embeddings, and RBAC prompt masking.',
      tools: ['OpenTelemetry', 'FAISS', 'LangChain', 'HuggingFace', 'Groq', 'AWS Bedrock', 'Azure AI Foundry', 'LangSmith']
    },
    {
      domain: 'Data and Storage',
      summary: 'Columnar telemetry ingestion, transactional relational schemas, T-SQL profiling, and full-text search.',
      tools: ['ClickHouse', 'PostgreSQL', 'Microsoft SQL Server', 'T-SQL', 'Elasticsearch']
    },
    {
      domain: 'Languages and Core',
      summary: 'Application backends, type-safe frontends, batch tooling, and Linux shell automation.',
      tools: ['Python', 'TypeScript', 'JavaScript', 'Java', 'SQL', 'Git', 'Linux']
    }
  ],

  achievements: [
    {
      title: 'B.E. in Information Technology',
      organization: 'Army Institute of Technology, Pune',
      period: '2023 to 2027',
      detail: 'GPA 9.1 / 10.0 across Computer Networks, Database Management Systems, Operating Systems, and Theory of Computation.'
    },
    {
      title: 'Rank 1, GDSC Enliven Hackathon',
      organization: 'Google Developer Student Clubs',
      period: '2025',
      detail: 'Built SHEield, combining Web Audio distress frequency detection with Twilio multi-channel SOS dispatch under 3 seconds.'
    },
    {
      title: 'Rank 3, PICT Web Weaver',
      organization: 'Pune Institute of Computer Technology',
      period: '2025',
      detail: 'Built a dynamic QR and NFC emergency medical access prototype with geolocation lookup.'
    },
    {
      title: '500+ Algorithmic Problems',
      organization: 'LeetCode and Codeforces',
      period: 'Ongoing',
      detail: 'Practice focused on graph traversal, dynamic programming, binary search, and state-machine problems.'
    }
  ]
};
