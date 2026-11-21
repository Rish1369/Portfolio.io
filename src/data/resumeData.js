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
        "Engineered production Python connectors that pull LLM logs from AWS Bedrock, Azure AI Foundry, and LangSmith into Nimbus Uno, scaling supported LLM providers from 1 to 4 and opening onboarding for enterprise AWS and Azure clients.",
        "Architected an OpenTelemetry normalizer that standardizes heterogeneous log formats across providers and strips PII, API keys, and sensitive authorization tokens before indexing into ClickHouse and Elasticsearch; backed by 2,500+ lines of unit and integration tests.",
        "Implemented fine-grained Role-Based Access Control (RBAC) across FastAPI and Django so only authorized auditors inspect raw prompts and responses; queries for unauthorized users automatically mask sensitive text while preserving latency, token usage, and cost analytics.",
        "Constructed a multi-worker connector sync pipeline with real-time step-by-step progress via Celery, automated credential/network health pre-checks, and historical backfill mechanisms with duplicate elimination, slashing sync failures.",
        "Integrated connector job lifecycles with the Trigger Manager via Django signals to trigger automated evaluations upon sync completion and dispatch alert notifications on failures.",
        "Built high-throughput run-history APIs featuring date/status filters, multi-column search, and server-side pagination for tens of thousands of runs, resolving a critical UTF-8 encoding bug that caused garbled previews."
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
        "Architected a configurable data validation engine for enterprise job scheduling metadata (Control-M), transitioning from brittle hardcoded checks to a declarative rule framework that preemptively catches configuration conflicts prior to batch execution.",
        "Designed and rolled out 25+ automated validation rules, preempting severe runtime failures including Quantitative Resource (QR) misallocations, circular references, and missing job dependencies.",
        "Profiled and optimized legacy SQL stored procedures, reducing batch job logging overhead by ~400 MB/month (20% reduction) with zero telemetry loss.",
        "Engineered automated audit procedures in Microsoft SQL Server for Role-Based Access Control (RBAC), replacing slow manual GUI lookups with instant multi-role permission inspection across thousands of database entities."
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
        "Architected high-throughput event portals handling 1,500+ concurrent participant registrations with zero downtime.",
        "Mentored student engineers on API design, asynchronous task workers, database normalization, and Git best practices.",
        "Designed hands-on workshops on Docker containerization, WebGL/Three.js creative development, and FastAPI microservices."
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
