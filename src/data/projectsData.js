export const projectsData = [
  {
    id: "codesense",
    title: "CodeSense",
    subtitle: "Autonomous Codebase Q&A Agent with Semantic AST Chunking",
    category: "AI & LLM Systems",
    featured: true,
    github: "https://github.com/Rish1369/Code-Sense",
    badge: "Production RAG Agent",
    year: "2026",
    summary: "A production-grade developer assistant that indexes GitHub repositories along syntax AST boundaries, performs on-disk FAISS vector search, and reasons over questions with exact file and line citations.",
    tech: ["Python", "FastAPI", "LangChain", "FAISS", "HuggingFace", "Streamlit", "GitPython"],
    metrics: [
      { label: "Retrieval Latency", value: "< 250ms" },
      { label: "Indexing Cost", value: "$0.00 (Zero API Cost)" },
      { label: "Accuracy Citation", value: "Exact File & Line" }
    ],
    architecture: {
      ingestion: "GitPython clones repository -> AST syntax parser splits files along class/function boundaries (Python, JS, TS) preserving lexical context.",
      embedding: "Local all-MiniLM-L6-v2 embeddings generate dense 384-dimensional vectors stored in an on-disk FAISS index for high-speed top-k search without recurring API billing.",
      agent: "LangChain ReAct reasoning loop empowered with custom tools (search_index, inspect_file_range, summarize_code) and sliding window memory.",
      output: "Delivers comprehensive answers with highlighted snippets, file citations, and interactive query streaming in Streamlit."
    },
    keyHighlights: [
      "Syntax-boundary chunking prevents split classes or fragmented functions, ensuring retrieved segments retain complete lexical semantic integrity.",
      "Completely self-hosted embedding pipeline utilizing local HuggingFace Sentence Transformers with zero external API expenses.",
      "Autonomous ReAct agent with tools to dynamically inspect line ranges and traverse dependency trees."
    ]
  },
  {
    id: "revrecover-ai",
    title: "RevRecover AI",
    subtitle: "Intelligent Payment Dunning & Recovery Platform",
    category: "Fintech & Distributed Systems",
    featured: true,
    github: "https://github.com/Rish1369/RevRecover-AI",
    badge: "Event-Driven AI Engine",
    year: "2026",
    summary: "Full-stack payment recovery platform automating failed transaction diagnosis, retry scheduling with merchant guardrails, and tamper-evident SHA-256 audit chaining.",
    tech: ["Python", "FastAPI", "Groq", "Llama 3", "Celery", "Redis", "PostgreSQL", "React", "Razorpay"],
    metrics: [
      { label: "Recovery Rate Boost", value: "+34%" },
      { label: "Webhook Latency", value: "< 12ms" },
      { label: "Audit Integrity", value: "SHA-256 Chained" }
    ],
    architecture: {
      diagnosis: "AI failure diagnosis module powered by Groq Llama 3 combined with deterministic merchant heuristics to classify root causes (bank downtime, mandate lapse, balance deficit).",
      ingestion: "Event-driven FastAPI service listening to Razorpay payment webhooks with HMAC-SHA256 signature verification and idempotency keys to ensure zero duplicate debits.",
      scheduling: "Asynchronous Celery and Redis retry queues with configurable merchant guardrails (cooldown periods, contact hour rules, maximum attempts).",
      audit: "Append-only SHA-256 hash-chained cryptographic ledger securing every recovery policy action against tampering."
    },
    keyHighlights: [
      "Ultra-low latency webhook processing with HMAC-SHA256 signature validation and idempotency protection against duplicate charge attempts.",
      "Confidence-scored recovery suggestions generated dynamically based on issuing bank failure patterns.",
      "Cryptographic SHA-256 append-only ledger ensuring auditable compliance for financial merchant policies."
    ]
  },
  {
    id: "sheield",
    title: "SHEield (Shield AI)",
    subtitle: "AI Distress Detection & Emergency Response Platform",
    category: "AI & Mobile Security",
    featured: true,
    github: "https://github.com/Rish1369/SHEield",
    badge: "🏆 Rank 1 GDSC Enliven",
    year: "2025",
    summary: "Intelligent personal safety system with real-time acoustic distress frequency analysis, Google Maps safe route navigation, and automated multi-channel emergency alert dispatch.",
    tech: ["TypeScript", "JavaScript", "Python", "Google Maps API", "Twilio", "Web Audio API"],
    metrics: [
      { label: "Hackathon Placement", value: "Rank 1 Winner" },
      { label: "Alert Dispatch", value: "< 3 seconds" },
      { label: "Dispatch Channels", value: "SMS + WhatsApp + SOS" }
    ],
    architecture: {
      audio: "Continuous edge acoustic classifier running in-browser/mobile detecting scream frequencies and distress keywords with low false-positive thresholding.",
      dispatch: "Automated emergency dispatch through Twilio API sending real-time GPS coordinates via SMS, WhatsApp, and automated emergency services triggers.",
      routing: "Safe routing algorithm utilizing Google Maps Places API to guide victims towards illuminated public venues, police posts, and verified safe zones."
    },
    keyHighlights: [
      "Won 1st Place at GDSC Enliven Hackathon out of dozens of competitive engineering teams.",
      "Multi-channel alerting sends real-time live GPS tracking links to emergency contacts within 3 seconds of distress trigger.",
      "Safe-haven routing prioritizes 24/7 public spaces and active security posts over the shortest distance."
    ]
  },
  {
    id: "nimbus-uno",
    title: "Nimbus Uno Connectors",
    subtitle: "Enterprise GenAI Observability & Telemetry Normalizer",
    category: "Cloud & Distributed Systems",
    featured: true,
    github: "https://github.com/Rish1369/Code-Sense",
    badge: "Solytics Partners Internship",
    year: "2026",
    summary: "Multi-cloud telemetry ingestion pipeline pulling LLM logs from AWS Bedrock, Azure AI Foundry, and LangSmith into ClickHouse with OpenTelemetry standardization and RBAC masking.",
    tech: ["Python", "OpenTelemetry", "ClickHouse", "Elasticsearch", "FastAPI", "Django", "Celery", "AWS Bedrock", "Azure AI Foundry"],
    metrics: [
      { label: "Providers Supported", value: "1 -> 4 Providers" },
      { label: "Test Coverage", value: "2,500+ Lines" },
      { label: "Query Anonymization", value: "Real-time RBAC" }
    ],
    architecture: {
      connectors: "Independent worker daemons polling and streaming LLM execution logs from AWS Bedrock, Azure AI Foundry, and LangSmith.",
      normalization: "OpenTelemetry compliant transformation layer harmonizing schemas, calculating latency, prompt token counts, and cost metrics.",
      security: "Cryptographic masking filter stripping API tokens, passwords, and sensitive PII from prompt inputs before persistence in ClickHouse.",
      storage: "Columnar ClickHouse cluster for sub-second analytical aggregations paired with Elasticsearch for full-text prompt inspection."
    },
    keyHighlights: [
      "Expanded enterprise provider connectivity from 1 to 4 cloud providers, unlocking immediate client onboarding.",
      "Engineered comprehensive test harness featuring over 2,500 lines of robust unit and integration testing.",
      "Implemented zero-trust RBAC ensuring unauthorized queries never expose raw prompt and completion contents."
    ]
  },
  {
    id: "control-m-engine",
    title: "Control-M Declarative Engine",
    subtitle: "Enterprise Batch Validation & Scheduling Governance",
    category: "Enterprise Systems",
    featured: false,
    github: "https://github.com/Rish1369",
    badge: "AllianceBernstein Internship",
    year: "2026",
    summary: "Declarative validation framework for BMC Control-M batch scheduling metadata, replacing hardcoded rules and eliminating Quantitative Resource misallocations.",
    tech: ["Python", "Control-M", "T-SQL", "Microsoft SQL Server", "Batch Architecture"],
    metrics: [
      { label: "Validation Rules", value: "25+ Automated Rules" },
      { label: "Database Log Cut", value: "20% (~400 MB/mo)" },
      { label: "Schedule Conflicts", value: "Preempted at Build" }
    ],
    architecture: {
      parser: "Ingests raw Control-M XML/JSON scheduling definitions and compiles an internal dependency graph.",
      rules: "Evaluates 25+ declarative validation constraints ensuring resource limits, execution windows, and cyclic dependencies are valid.",
      auditing: "Automated stored procedures in MS SQL Server generating instant RBAC compliance matrix for all batch job entities."
    },
    keyHighlights: [
      "Slashing routine database logging overhead by ~400 MB per month through procedural SQL profiling.",
      "Replaced slow manual permissions audits with automated multi-role inspection scripts."
    ]
  },
  {
    id: "leave-sphere",
    title: "LeaveSphere Enterprise",
    subtitle: "Hierarchical Leave & Workforce Management Platform",
    category: "Full-Stack Systems",
    featured: false,
    github: "https://github.com/Rish1369/LeaveSphere-Enterprise",
    badge: "Full-Stack Portal",
    year: "2025",
    summary: "Production-ready enterprise employee management suite with tiered approval workflows, automated entitlement accruals, and role-based audit access.",
    tech: ["React", "Node.js", "Express", "PostgreSQL", "Tailwind CSS", "JWT"],
    metrics: [
      { label: "Approval Latency", value: "< 24 Hours" },
      { label: "Concurrency", value: "ACID Guaranteed" }
    ],
    architecture: {
      workflow: "State-machine driven workflow engine navigating requests through team leads, department heads, and HR admins.",
      database: "PostgreSQL with strict transactional isolation levels preventing double-booking of annual leave quotas."
    },
    keyHighlights: [
      "Automated calendar integration providing real-time departmental coverage visualization.",
      "Role-based permission matrices guaranteeing privacy between organizational tiers."
    ]
  },
  {
    id: "portfolio-3d",
    title: "Cybernetic 3D Portfolio",
    subtitle: "WebGL Three.js Developer Portfolio & Live Telemetry",
    category: "Creative Technology",
    featured: false,
    github: "https://github.com/Rish1369/portfolio",
    badge: "Three.js & WebGL",
    year: "2026",
    summary: "Futuristic dark cybernetic portfolio website powered by Three.js procedural geometries, Web Audio synthesis, and dynamic GitHub API data ingestion.",
    tech: ["Three.js", "WebGL", "Vite", "GSAP", "Web Audio API", "Vanilla JS"],
    metrics: [
      { label: "FPS Target", value: "Solid 60 FPS" },
      { label: "Bundle Optim", value: "Code-Split Vendor" }
    ],
    architecture: {
      three: "SceneManager orchestrating custom Icosahedron neural lattice, procedural quantum particle matrix, and cyber wireframes.",
      audio: "Synthesizer engine built on Web Audio API oscillator nodes for non-intrusive futuristic auditory feedback.",
      telemetry: "Live GitHub API synchronization with automated localStorage caching to ensure high availability."
    },
    keyHighlights: [
      "Custom magnetic cursor with hover state anticipation and dynamic contextual tags.",
      "Optimized WebGL rendering loop automatically throttled via IntersectionObserver to conserve battery."
    ]
  }
];
