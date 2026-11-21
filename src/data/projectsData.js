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
    github: "https://github.com/Rish1369",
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
      ingestion: "Custom Python connector pipelines interfacing with AWS Bedrock, Azure AI Foundry, and LangSmith SDKs with credential pre-checks and historical backfill.",
      normalization: "OpenTelemetry data normalization converting divergent cloud vendor schemas into a unified log event while stripping API keys and tokens.",
      security: "Dual-tier RBAC across FastAPI and Django that dynamically masks raw prompt/response text in ClickHouse queries for unauthorized roles while preserving latency and token telemetry."
    },
    keyHighlights: [
      "Expanded platform capability from 1 single LLM provider to 4 major cloud platforms, unblocking multi-tenant banking clients.",
      "Constructed 2,500+ lines of robust unit and integration tests to ensure zero regressions in financial audit trails.",
      "Engineered automated Django signal triggers to dispatch evaluations and alert systems on sync events."
    ]
  },
  {
    id: "controlm-engine",
    title: "Declarative Rule Validation Engine",
    subtitle: "Enterprise Control-M Batch Configuration Engine",
    category: "Enterprise Systems",
    featured: false,
    github: "https://github.com/Rish1369",
    badge: "AllianceBernstein Internship",
    year: "2026",
    summary: "Configurable declarative validation framework for enterprise batch job scheduling metadata (Control-M), catching conflicts before execution and reducing logging by 20%.",
    tech: ["Python", "Control-M", "T-SQL", "Microsoft SQL Server", "RBAC"],
    metrics: [
      { label: "Log Overhead Reduced", value: "~400 MB/month" },
      { label: "Automated Rules", value: "25+ Declarative Checks" },
      { label: "Audit Execution", value: "Instantaneous vs Manual" }
    ],
    architecture: {
      validation: "Declarative rule engine inspecting Control-M job definitions to detect configuration conflicts, circular dependencies, and Quantitative Resource (QR) over-allocations.",
      optimization: "Comprehensive SQL stored procedure refactoring that reduced repetitive telemetry logging by ~400 MB/month (20% reduction) with zero audit compromise.",
      auditing: "Automated Microsoft SQL Server RBAC procedures replacing error-prone manual GUI inspections with instant multi-role permission matrices."
    },
    keyHighlights: [
      "Transformed manual brittle configuration checks into an automated declarative framework executed in CI/CD pre-flight.",
      "Preempted high-severity batch failures in critical financial data schedules.",
      "Significant storage and I/O efficiency gains across enterprise MS SQL instances."
    ]
  },
  {
    id: "ecomonitor",
    title: "EcoMonitor",
    subtitle: "Decoupled Asynchronous Job-Processing Backend",
    category: "Distributed Systems",
    featured: false,
    github: "https://github.com/Rish1369/EcoMonitor",
    badge: "Distributed Architecture",
    year: "2026",
    summary: "Asynchronous backend engine providing instantaneous client acknowledgement with decoupled worker pools for compute-heavy background processing and real-time status polling.",
    tech: ["Python", "FastAPI", "Celery", "Redis", "Docker"],
    metrics: [
      { label: "Response Ack", value: "< 10ms" },
      { label: "Worker Decoupling", value: "Stateless Pools" },
      { label: "Queue Durability", value: "Redis Persistent" }
    ],
    architecture: {
      api: "FastAPI gateway receiving job submissions and returning immediate UUID-tracked tickets.",
      workers: "Stateless Celery workers pulling jobs from Redis queues with exponential backoff and error isolation.",
      telemetry: "Real-time task state machine tracking PENDING, PROCESSING, COMPLETED, and FAILED states."
    },
    keyHighlights: [
      "Eliminates client timeouts for long-running batch compute tasks through instant ticket issuance.",
      "Graceful degradation and automatic retry strategies with exponential backoff."
    ]
  },
  {
    id: "cryptopulse",
    title: "CryptoPulse",
    subtitle: "High-Throughput Batch ETL Pipeline",
    category: "Data Engineering",
    featured: false,
    github: "https://github.com/Rish1369/CryptoPulse",
    badge: "ETL Pipeline",
    year: "2026",
    summary: "Automated batch ETL pipeline extracting, transforming, and aggregating high-volatility cryptocurrency market data with automated schema validation and anomaly flags.",
    tech: ["Python", "ETL", "Pandas", "PostgreSQL", "Docker"],
    metrics: [
      { label: "Batch Scheduling", value: "Configurable Cron" },
      { label: "Data Integrity", value: "100% Reconciled" },
      { label: "Storage Format", value: "Partitioned Tables" }
    ],
    architecture: {
      extract: "Multi-exchange API extractors with rate-limiting respect and automatic failover.",
      transform: "Data cleansing, rolling volatility calculations, and currency standardization.",
      load: "Partitioned PostgreSQL database loading optimized for time-series range queries."
    },
    keyHighlights: [
      "Resilient retry mechanisms handling external rate limits and unstable third-party exchange endpoints.",
      "Time-partitioned database tables accelerating historical aggregate lookups."
    ]
  }
];
