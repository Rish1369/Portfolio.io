import type { ProjectItem } from '../types/portfolio';

export const projectsData: ProjectItem[] = [
  {
    id: 'nimbus-uno',
    title: 'Nimbus Uno Connectors',
    subtitle: 'Multi-cloud LLM telemetry ingestion and masking',
    category: 'Cloud and Distributed Systems',
    featured: true,
    github: 'https://github.com/Rish1369',
    badge: 'Solytics Partners',
    year: '2026',
    problem: 'LLM execution logs across AWS Bedrock, Azure AI Foundry, and LangSmith used incompatible schemas and exposed raw prompts containing tokens and PII.',
    decision: 'Built decoupled Celery and Redis worker daemons to normalize telemetry into OpenTelemetry spans, strip sensitive fields before persistence, and store records across ClickHouse and Elasticsearch.',
    result: 'Expanded provider coverage from 1 to 4 clouds, enforced RBAC prompt masking at query time, and verified sync reliability with 2,500+ lines of unit and integration tests.',
    summary: 'LLM execution logs across AWS Bedrock, Azure AI Foundry, and LangSmith arrived in incompatible schemas with exposed prompt tokens. Built Celery and Redis workers to normalize traces into OpenTelemetry spans, mask PII before persistence, and write to ClickHouse and Elasticsearch. Expanded provider support from 1 to 4 clouds with 2,500+ lines of tests.',
    tech: ['Python', 'OpenTelemetry', 'ClickHouse', 'Elasticsearch', 'FastAPI', 'Django', 'Celery', 'Redis', 'AWS Bedrock', 'Azure AI Foundry'],
    metrics: [
      { label: 'Providers supported', value: '1 to 4' },
      { label: 'Test coverage', value: '2,500+ lines' },
      { label: 'Prompt protection', value: 'RBAC masking' }
    ],
    architecture: {
      ingestion: 'Independent Celery workers poll and stream execution traces from AWS Bedrock, Azure AI Foundry, and LangSmith with duplicate-free backfill.',
      normalization: 'An OpenTelemetry layer standardizes schemas and computes request latency, token counts, and model cost fields.',
      security: 'Pre-persistence filters redact API tokens, credentials, and PII, paired with query-time RBAC masking.',
      storage: 'ClickHouse handles columnar aggregations while Elasticsearch indexes payload fields for full-text lookup.'
    },
    keyHighlights: [
      'Expanded cloud provider connectivity from 1 to 4 providers for enterprise client onboarding.',
      'Added 2,500+ lines of unit and integration tests covering backfill, schema mapping, and failure retries.',
      'Enforced RBAC query masking so restricted roles cannot read unmasked prompt or completion text.'
    ],
    topologyMode: 'fan-in',
    accentTone: 'cyan',
    simulationType: 'nimbus-rbac'
  },
  {
    id: 'control-m-engine',
    title: 'Control-M Declarative Engine',
    subtitle: 'Batch scheduling validation and SQL log profiling',
    category: 'Enterprise Systems',
    featured: true,
    github: 'https://github.com/Rish1369',
    badge: 'AllianceBernstein',
    year: '2026',
    problem: 'Hardcoded batch checks allowed Quantitative Resource misallocations to reach runtime while verbose SQL Server procedures wrote ~2 GB of routine logs per month.',
    decision: 'Parsed Control-M XML and JSON definitions into a dependency graph evaluated against 25+ declarative rules, and profiled stored procedures in T-SQL to gate debug logging.',
    result: 'Preempted scheduling conflicts before deployment, cut recurring database log volume by 20% (~400 MB/month), and automated RBAC permission audits.',
    summary: 'Hardcoded batch checks let Quantitative Resource conflicts reach runtime while stored procedures generated unnecessary database logs. Compiled Control-M XML/JSON definitions into a dependency graph checked against 25+ declarative rules, and profiled T-SQL procedures. Caught schedule conflicts pre-deployment and cut log overhead by 20% (~400 MB/month).',
    tech: ['Python', 'Control-M', 'T-SQL', 'Microsoft SQL Server', 'RBAC'],
    metrics: [
      { label: 'Validation rules', value: '25+ rules' },
      { label: 'Database log cut', value: '20% (~400 MB/mo)' },
      { label: 'Conflict detection', value: 'Pre-deployment' }
    ],
    architecture: {
      parser: 'Ingests Control-M XML and JSON job definitions and builds an internal directed dependency graph.',
      rules: 'Evaluates 25+ declarative constraints covering resource allocations, execution windows, and cyclic dependencies.',
      auditing: 'SQL Server stored procedures generate multi-role RBAC permission matrices without manual GUI checks.'
    },
    keyHighlights: [
      'Cut recurring database logging by 20% (~400 MB/month) via procedural T-SQL profiling with no telemetry loss.',
      'Preempted Quantitative Resource allocation conflicts before batch schedules reached production.',
      'Replaced manual GUI permission reviews with automated multi-role SQL audit procedures.'
    ],
    topologyMode: 'dag',
    accentTone: 'amber',
    simulationType: 'controlm-dag'
  },
  {
    id: 'revrecover-ai',
    title: 'RevRecover AI',
    subtitle: 'Event-driven payment failure diagnosis and dunning',
    category: 'Fintech and Distributed Systems',
    featured: true,
    github: 'https://github.com/Rish1369/RevRecover-AI',
    badge: 'Payment Recovery',
    year: '2026',
    problem: 'Failed payment webhooks often retry blindly, risking duplicate debits, missing root-cause classification, and lacking tamper-evident merchant audit trails.',
    decision: 'Built a FastAPI webhook consumer with HMAC-SHA256 verification and idempotency keys, Celery and Redis retry queues constrained by merchant guardrails, and an append-only SHA-256 hash chain.',
    result: 'Processed webhooks in under 12 ms with zero duplicate charges and generated structured failure diagnoses backed by an immutable audit ledger.',
    summary: 'Blind payment retries risk duplicate debits and leave merchants without failure context or compliance records. Built a FastAPI webhook service with HMAC-SHA256 verification, idempotency keys, Celery/Redis retry queues under merchant cooldown guardrails, and a SHA-256 hash-chained ledger. Processes webhooks in under 12 ms with verifiable audit integrity.',
    tech: ['Python', 'FastAPI', 'Groq', 'Llama 3', 'Celery', 'Redis', 'PostgreSQL', 'React', 'Razorpay'],
    metrics: [
      { label: 'Duplicate debits', value: '0 (idempotent)' },
      { label: 'Webhook latency', value: '< 12 ms' },
      { label: 'Audit ledger', value: 'SHA-256 chain' }
    ],
    architecture: {
      ingestion: 'FastAPI validates Razorpay HMAC-SHA256 signatures and enforces idempotency keys on every webhook event.',
      diagnosis: 'Deterministic rules combined with Groq Llama 3 classify bank downtime, mandate lapses, and balance failures.',
      scheduling: 'Celery and Redis schedule retries within merchant-configured cooldowns, contact hours, and attempt caps.',
      audit: 'Each policy change and retry decision appends a SHA-256 hash-linked row to PostgreSQL.'
    },
    keyHighlights: [
      'Sub-12 ms webhook ingestion guarded by HMAC-SHA256 verification and idempotency keys.',
      'Configurable merchant guardrails enforce retry windows, cooldowns, and maximum attempt limits.',
      'Append-only SHA-256 hash chain records every recovery action for audit verification.'
    ],
    topologyMode: 'hash-ring',
    accentTone: 'emerald',
    simulationType: 'revrecover-webhook'
  },
  {
    id: 'codesense',
    title: 'CodeSense',
    subtitle: 'Local repository Q&A with AST chunking and FAISS',
    category: 'AI and LLM Systems',
    featured: true,
    github: 'https://github.com/Rish1369/Code-Sense',
    badge: 'Code Indexing',
    year: '2026',
    problem: 'Fixed-size token chunking splits functions and classes mid-definition, degrading code retrieval accuracy and driving up hosted embedding API costs.',
    decision: 'Parsed repositories along Python, JavaScript, and TypeScript AST boundaries, indexed 384-dimensional local all-MiniLM-L6-v2 embeddings in FAISS, and wired a ReAct tool loop for file inspection.',
    result: 'Achieved under 250 ms top-k retrieval latency at zero external embedding API cost, returning answers grounded in exact file paths and line numbers.',
    summary: 'Fixed-size token splitting fragments functions and loses lexical scope during code search. Built an AST parser for Python, JavaScript, and TypeScript paired with local all-MiniLM-L6-v2 embeddings in an on-disk FAISS index and a ReAct inspection loop. Delivers sub-250 ms retrieval with exact file and line citations at $0 embedding cost.',
    tech: ['Python', 'FastAPI', 'LangChain', 'FAISS', 'HuggingFace', 'Streamlit', 'GitPython'],
    metrics: [
      { label: 'Retrieval latency', value: '< 250 ms' },
      { label: 'Embedding cost', value: '$0.00 local' },
      { label: 'Citations', value: 'File and line' }
    ],
    architecture: {
      ingestion: 'GitPython clones target repositories and an AST parser splits files along class and function boundaries.',
      embedding: 'Local all-MiniLM-L6-v2 models generate 384-dimensional vectors persisted in an on-disk FAISS index.',
      agent: 'A ReAct loop calls search_index, inspect_file_range, and summarize_code tools with sliding-window context.',
      output: 'Streamlit renders streamed responses with highlighted code snippets, file paths, and line ranges.'
    },
    keyHighlights: [
      'AST-boundary chunking preserves complete function and class definitions across Python, JS, and TS files.',
      'Self-hosted Sentence Transformers embedding pipeline eliminates external embedding API fees.',
      'Tool-assisted line-range inspection verifies exact symbol definitions before answering.'
    ],
    topologyMode: 'ast-cluster',
    accentTone: 'cyan'
  },
  {
    id: 'sheield',
    title: 'SHEield',
    subtitle: 'Acoustic distress detection and multi-channel SOS dispatch',
    category: 'Mobile and Edge Systems',
    featured: false,
    github: 'https://github.com/Rish1369/SHEield',
    badge: 'Rank 1, GDSC Enliven',
    year: '2025',
    problem: 'Manual SOS apps fail when a person cannot unlock or reach their phone, and shortest-path navigation ignores poorly lit routes at night.',
    decision: 'Implemented an in-browser Web Audio API frequency classifier tied to Twilio SMS and WhatsApp location dispatch and Google Maps routing weighted toward 24/7 public venues.',
    result: 'Dispatched live GPS alerts across multiple channels within 3 seconds of trigger detection and placed 1st at the GDSC Enliven Hackathon.',
    summary: 'Manual SOS triggers fail when a user cannot interact with a screen, and shortest-path maps ignore route safety. Paired a Web Audio API distress classifier with Twilio SMS/WhatsApp dispatch and Google Maps routing toward lit public venues and police posts. Dispatched GPS alerts in under 3 seconds and won 1st place at GDSC Enliven.',
    tech: ['TypeScript', 'JavaScript', 'Python', 'Google Maps API', 'Twilio', 'Web Audio API'],
    metrics: [
      { label: 'Hackathon result', value: 'Rank 1 winner' },
      { label: 'Alert dispatch', value: '< 3 seconds' },
      { label: 'Alert channels', value: 'SMS, WhatsApp, SOS' }
    ],
    architecture: {
      audio: 'Continuous Web Audio API classifier monitors distress frequencies and keywords with false-positive thresholding.',
      dispatch: 'Twilio API sends live GPS coordinates over SMS and WhatsApp to designated emergency contacts.',
      routing: 'Google Maps Places API weights routes toward illuminated public spaces and police stations.'
    },
    keyHighlights: [
      'Placed 1st at the GDSC Enliven Hackathon.',
      'Delivered multi-channel GPS alerts via SMS and WhatsApp in under 3 seconds.',
      'Prioritized open public venues and security posts in route selection.'
    ],
    topologyMode: 'radial-edge',
    accentTone: 'emerald'
  },
  {
    id: 'leave-sphere',
    title: 'LeaveSphere Enterprise',
    subtitle: 'Hierarchical leave workflow and transactional quota tracking',
    category: 'Full-Stack Systems',
    featured: false,
    github: 'https://github.com/Rish1369/LeaveSphere-Enterprise',
    badge: 'Workflow System',
    year: '2025',
    problem: 'Concurrent leave submissions and multi-tier approvals caused quota double-booking and stale departmental coverage counts.',
    decision: 'Modeled approvals as a state machine across team leads, department heads, and HR backed by PostgreSQL transactional isolation and JWT role scoping.',
    result: 'Prevented concurrent quota overdraws at the database layer and kept approval turnaround under 24 hours across organizational tiers.',
    summary: 'Concurrent leave requests and manual handoffs risked quota double-booking across approval tiers. Built a state-machine workflow in Node.js and Express backed by PostgreSQL transactional isolation and JWT role scoping. Eliminated concurrent overdraws and kept approvals under 24 hours.',
    tech: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS', 'JWT'],
    metrics: [
      { label: 'Approval cycle', value: '< 24 hours' },
      { label: 'Concurrency', value: 'ACID isolated' }
    ],
    architecture: {
      workflow: 'State-machine transitions route requests sequentially through team leads, department heads, and HR.',
      database: 'PostgreSQL transactions lock entitlement rows to prevent overlapping balance deductions.'
    },
    keyHighlights: [
      'Transactional balance updates prevent concurrent leave quota overdraws.',
      'Role-scoped JWT endpoints separate employee, manager, and HR views.'
    ],
    topologyMode: 'state-columns',
    accentTone: 'cyan'
  }
];
