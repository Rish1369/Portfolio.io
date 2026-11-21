export const resumeData = {
  personal: {
    name: "Rishabh Kumar",
    role: "Backend Systems & AI Engineer",
    tagline: "Engineering resilient distributed backend systems, high-throughput data pipelines, and LLM reasoning agents.",
    email: "rishabhrai5649@gmail.com",
    phone: "+91-7237007512",
    location: "Pune, India",
    timezone: "IST (UTC+5:30)",
    status: "Available for Summer / Fall 2026 Roles",
    github: "https://github.com/Rish1369",
    githubUsername: "rish1369",
    linkedin: "https://linkedin.com/in/rishabh-kumar-872950290",
    leetcode: "https://leetcode.com/rishabhrai5649",
    avatar: "/avatar.jpg"
  },
  
  education: {
    institution: "Army Institute of Technology",
    location: "Pune, India",
    degree: "Bachelor of Engineering in Information Technology",
    gpa: "9.1 / 10.0",
    period: "2023 – 2027",
    highlights: [
      "Top percentile academic performance (GPA 9.1/10)",
      "Web Development Lead at Google Developer Student Clubs (GDSC)",
      "Rank 1 GDSC Enliven Hackathon & Rank 3 PICT Web Weaver"
    ]
  },

  metrics: [
    { label: "DSA Problems Solved", value: "500+", detail: "LeetCode & Codeforces rating track" },
    { label: "Academic GPA", value: "9.1", detail: "Army Institute of Technology, Pune" },
    { label: "Test Coverage Added", value: "2.5K+", detail: "Lines of enterprise tests at Solytics" },
    { label: "Logging Overhead Reduced", value: "20%", detail: "~400 MB/mo saved at AllianceBernstein" },
    { label: "Public Repositories", value: "27+", detail: "Open-source & production backends" }
  ],

  experience: [
    {
      company: "Solytics Partners",
      role: "Backend Development Intern",
      period: "Aug 2026 – Present",
      type: "Internship",
      location: "Pune, India",
      description: "Spearheaded LLM log ingestion connectors and telemetry governance for Nimbus Uno, a bank-grade GenAI observability and risk management platform.",
      techStack: ["Python", "FastAPI", "Django", "Celery", "Redis", "ClickHouse", "Elasticsearch", "AWS Bedrock", "Azure AI Foundry", "LangSmith", "OpenTelemetry"],
      highlights: [
        "<strong>Multi-Cloud LLM Connectors:</strong> Engineered production Python connectors for AWS Bedrock, Azure AI Foundry, and LangSmith, expanding supported cloud providers from 1 to 4 for enterprise client onboarding.",
        "<strong>Telemetry Normalizer & Masking:</strong> Architected an OpenTelemetry pipeline standardizing heterogeneous provider logs with automated PII redaction and real-time RBAC prompt masking in ClickHouse and Elasticsearch (backed by 2,500+ lines of tests).",
        "<strong>Async Task Orchestration:</strong> Constructed a multi-worker Celery and Redis sync pipeline featuring real-time health pre-checks and duplicate-free backfill, eliminating sync failures across tens of thousands of runs."
      ]
    },
    {
      company: "AllianceBernstein",
      role: "Software Engineering Intern",
      period: "Jun 2026 – Aug 2026",
      type: "Internship",
      location: "Pune, India",
      description: "Developed declarative validation engines for mission-critical enterprise batch scheduling (Control-M) and automated database auditing.",
      techStack: ["Python", "Control-M", "T-SQL", "Microsoft SQL Server", "Enterprise Batch Architecture", "RBAC"],
      highlights: [
        "<strong>Declarative Validation Engine:</strong> Architected a rules-driven framework for Control-M metadata, rolling out 25+ automated validation constraints that preempted runtime Quantitative Resource conflicts.",
        "<strong>Database Storage Profiling:</strong> Profiled and optimized legacy SQL stored procedures, reducing recurring batch logging overhead by 20% (~400 MB/month) with zero telemetry loss.",
        "<strong>Automated Permissions Auditing:</strong> Built SQL Server audit procedures for Role-Based Access Control, replacing slow manual GUI lookups with instant multi-role permission inspection."
      ]
    },
    {
      company: "Google Developer Student Clubs (GDSC)",
      role: "Web Development Lead",
      period: "2024 – 2026",
      type: "Leadership",
      location: "AIT Pune",
      description: "Led frontend and backend engineering initiatives across chapter flagship projects, mentored 100+ junior developers, and organized campus hackathons.",
      techStack: ["React", "TypeScript", "Node.js", "Python", "FastAPI", "PostgreSQL", "Docker"],
      highlights: [
        "<strong>High-Concurrency Event Portals:</strong> Architected chapter portals supporting 1,500+ concurrent participant registrations with zero downtime.",
        "<strong>Technical Mentorship & Workshops:</strong> Mentored 100+ junior developers on API architecture, Docker containerization, and Three.js creative development.",
        "<strong>Engineering Best Practices:</strong> Established code review standards, CI/CD automated checks, and Git branching workflows across hackathon development squads."
      ]
    }
  ],

  skills: {
    ai_ml: [
      { name: "Vector Search & FAISS", level: 92, focus: "On-disk vector indexing, cosine similarity, embeddings" },
      { name: "RAG & LLM Agents", level: 90, focus: "LangChain, ReAct loop, AST syntax chunking, context windows" },
      { name: "HuggingFace & Groq", level: 86, focus: "Sentence Transformers, local MiniLM, Llama 3 inference" },
      { name: "LLM Observability", level: 88, focus: "OpenTelemetry, AWS Bedrock, Azure AI Foundry, LangSmith" },
      { name: "LLM Evaluation", level: 82, focus: "SummaC consistency, faithfulness benchmarking, ground truth scoring" }
    ],
    backend: [
      { name: "Python / FastAPI", level: 95, focus: "High-concurrency async APIs, Pydantic v2, dependency injection" },
      { name: "Django & Celery", level: 90, focus: "Asynchronous task queues, Redis brokers, signals, multi-workers" },
      { name: "Distributed Systems", level: 85, focus: "Idempotency keys, HMAC signatures, batch scheduling, fault recovery" },
      { name: "Security & RBAC", level: 88, focus: "Fine-grained permission masking, PII stripping, token redaction" },
      { name: "Microservices & Docker", level: 86, focus: "Containerization, compose networking, health checks, CI/CD" }
    ],
    data: [
      { name: "PostgreSQL & ClickHouse", level: 92, focus: "Relational modeling, columnar storage, high-throughput log ingestion" },
      { name: "Elasticsearch", level: 84, focus: "Full-text indexing, multi-column search, structured JSON querying" },
      { name: "Redis & In-Memory Queues", level: 90, focus: "Distributed caching, pub/sub, rate limiting, atomic counters" },
      { name: "SQL & Query Optimization", level: 90, focus: "Execution plan profiling, index optimization, stored procedures" }
    ],
    core: [
      { name: "Data Structures & Algorithms", level: 94, focus: "500+ problems solved on LeetCode & Codeforces" },
      { name: "Three.js & WebGL", level: 85, focus: "Custom shaders, geometry buffers, procedural matrix animation" },
      { name: "TypeScript & Modern JS", level: 88, focus: "Async/await, ES modules, DOM manipulation, custom event engines" },
      { name: "Git & Linux Systems", level: 92, focus: "Advanced branching, shell automation, performance profiling" }
    ]
  },

  achievements: [
    {
      title: "Rank 1 — GDSC Enliven Hackathon",
      organization: "Google Developer Student Clubs",
      project: "Shield AI / SHEield",
      description: "Won 1st place among dozens of teams for developing an AI acoustic distress detection system with automated Twilio emergency multi-channel dispatch."
    },
    {
      title: "Rank 3 — PICT Web Weaver",
      organization: "Pune Institute of Computer Technology",
      project: "QR/NFC Emergency Protocol",
      description: "Awarded 3rd place for rapid-deployment emergency medical assistance infrastructure utilizing dynamic QR tags and low-latency geolocation."
    },
    {
      title: "500+ Algorithmic Challenges Solved",
      organization: "LeetCode & Codeforces",
      project: "Competitive Programming",
      description: "Consistent problem solver focused on advanced graph algorithms, dynamic programming, binary search variations, and distributed state machines."
    },
    {
      title: "Top 5% Academic Standing (GPA 9.1)",
      organization: "Army Institute of Technology",
      project: "Department of IT",
      description: "Maintained exceptional academic performance across Computer Networks, Database Management Systems, Distributed Operating Systems, and Theory of Computation."
    }
  ]
};
