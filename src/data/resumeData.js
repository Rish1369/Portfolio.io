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
    linkedin: "https://linkedin.com/in/rishabh-kumar",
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
    { label: "Logging Reduced", value: "20%", detail: "~400 MB/mo saved at AllianceBernstein" },
    { label: "GitHub Repositories", value: "27+", detail: "Open-source & production backends" }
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
        "Led engineering and architecture across campus-wide web portals, student tools, and hackathon infrastructure.",
        "Spearheaded technical workshops on RESTful API design, database normalization, and full-stack development.",
        "Mentored student engineering teams in rapid prototyping, Git workflows, and deployment best practices."
      ]
    }
  ],

  achievements: [
    {
      title: "Rank 1 — GDSC Enliven Hackathon",
      organization: "Google Developer Student Club",
      project: "SHEield (Shield AI)",
      description: "Built an intelligent women's emergency safety platform featuring real-time audio distress frequency detection, safe route navigation via Google Maps API, and automated Twilio alert dispatch."
    },
    {
      title: "Rank 3 — PICT Web Weaver Hackathon",
      organization: "PICT Pune",
      project: "QR/NFC Emergency Protocol",
      description: "Developed an instant-access emergency medical data retrieval system utilizing contactless NFC and encrypted dynamic QR tokens."
    },
    {
      title: "500+ DSA Problems Solved",
      organization: "LeetCode & Codeforces",
      project: "Competitive Programming",
      description: "Consistent problem solver across dynamic programming, graph algorithms, segment trees, and system design paradigms."
    }
  ],

  skills: {
    languages: [
      { name: "Python", level: 95, focus: "FastAPI, Django, AsyncIO, PyTorch/LangChain" },
      { name: "SQL (PostgreSQL, T-SQL)", level: 92, focus: "Query Optimization, Stored Procs, Indexing" },
      { name: "C++", level: 85, focus: "Data Structures, Algorithms, Low-latency concepts" },
      { name: "TypeScript / JavaScript", level: 82, focus: "React, Node.js, Next.js, Modern ES6+" }
    ],
    ai_ml: [
      { name: "FAISS & Vector Search", level: 90, focus: "On-disk indexing, sub-second nearest-neighbor" },
      { name: "LangChain & ReAct Agents", level: 92, focus: "Tool use, conversational memory, reasoning chains" },
      { name: "RAG & Semantic Retrieval", level: 94, focus: "Syntax-aware chunking, hybrid search, citations" },
      { name: "Hugging Face & Embeddings", level: 88, focus: "all-MiniLM-L6-v2, Sentence Transformers" },
      { name: "LLM Eval & SummaC / Groq", level: 86, focus: "Hallucination metrics, Llama 3, Groq inference" }
    ],
    backend_data: [
      { name: "FastAPI", level: 95, focus: "High-throughput async APIs, Pydantic, OpenAPI" },
      { name: "Django", level: 90, focus: "Signals, ORM, Admin, Authentication" },
      { name: "Celery & Redis", level: 92, focus: "Distributed task queues, caching, rate-limiting" },
      { name: "ClickHouse & Elasticsearch", level: 88, focus: "Columnar OLAP, log telemetry, inverted index search" },
      { name: "PostgreSQL & MS SQL", level: 90, focus: "ACID transactions, RBAC, performance tuning" }
    ],
    infrastructure: [
      { name: "Docker & Containerization", level: 88, focus: "Multi-stage builds, compose networks" },
      { name: "Kubernetes & Orchestration", level: 80, focus: "Pods, services, deployments, configs" },
      { name: "OpenTelemetry", level: 86, focus: "Log normalization, tracing, telemetry pipelines" },
      { name: "AWS & Azure AI Foundry", level: 84, focus: "AWS Bedrock, Azure AI services, cloud SDKs" },
      { name: "Git & Linux", level: 92, focus: "CLI, bash scripting, CI/CD pipelines, branch management" }
    ]
  }
};
