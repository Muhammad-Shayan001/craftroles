import { Job } from '../types';

export const INITIAL_JOBS: Job[] = [
  {
    id: 'job-1',
    title: 'Staff Distributed Systems Engineer (Core Storage Engine)',
    department: 'Systems & Infra',
    seniority: 'Staff',
    workMode: 'Remote-First',
    location: 'San Francisco, CA or Remote',
    region: 'US & Canada',
    salaryMin: 230,
    salaryMax: 310,
    equityRange: '0.15% - 0.30% ($120k/yr value)',
    bonusRange: '15% annual target',
    tags: ['Rust', 'Raft', 'eBPF', 'RocksDB', 'Linux'],
    postedAt: '1 day ago',
    postedTimestamp: Date.now() - 86400000 * 1,
    isFeatured: true,
    featuredBadge: 'Featured High Impact Role',
    company: {
      id: 'comp-1',
      name: 'Supabase',
      logoBgColor: 'bg-emerald-600',
      logoInitials: 'SB',
      website: 'https://supabase.com',
      headline: 'The Open Source Firebase Alternative',
      size: '140 employees',
      stage: 'Series B ($80M raised)',
      location: 'Remote-First (Global)',
      about: 'Supabase provides open-source developer tooling built around Postgres. We are building the real-time, high-throughput storage infrastructure that powers over 1,000,000 developer databases worldwide.',
      techStackSummary: ['PostgreSQL', 'Rust', 'Go', 'Elixir', 'TypeScript', 'Kubernetes'],
      engineeringCulture: [
        'Default to open source & async RFCs',
        'Minimal meetings, deep work blocks',
        'Engineers own feature lifecycle end-to-end',
        'Direct customer feedback loops in Discord'
      ],
      glassdoorRating: 4.9,
    },
    summary: 'Join our Core Storage team to design, optimize, and maintain our multi-tenant Rust storage engine handling over 400,000 requests per second with sub-millisecond p99 latencies.',
    responsibilities: [
      'Architect write-ahead logging (WAL) replication and state machine engines in Rust utilizing the Raft consensus protocol.',
      'Optimize Linux kernel network stack and IOURING bindings for zero-copy buffer management on NVMe storage.',
      'Profile memory allocation patterns, lock contention, and cache invalidation bottlenecks under heavy concurrent load.',
      'Lead cross-functional architecture reviews for multi-region active-active database clustering.'
    ],
    requirements: [
      '6+ years experience writing systems-level Rust or C++ in production for distributed databases or storage backends.',
      'Deep expertise with consensus algorithms (Raft, Paxos), WAL replication, or log-structured merge-trees (LSM).',
      'Hands-on proficiency profiling memory and CPU bottlenecks using perf, flamegraphs, valgrind, or eBPF tracing tools.',
      'Comfortable operating in a highly asynchronous, remote-first engineering organization with public code reviews.'
    ],
    niceToHaves: [
      'Contributions to open-source database engines (Postgres, CockroachDB, RocksDB, or SQLite).',
      'Familiarity with Linux kernel io_uring or eBPF network packet filtering.'
    ],
    teamInfo: {
      teamSize: '8 Senior & Staff Systems Engineers',
      onCallRotation: '1 week every 8 weeks (light, <2 pages/yr for priority 1 issues)',
      reportTo: 'VP of Core Infrastructure (ex-Cockroach Labs Lead)'
    },
    interviewProcess: [
      '30 min Intro Chat with Engineering Director',
      '60 min Code Walkthrough (Reviewing a real-world Rust PR or open source codebase)',
      '60 min System Design & Storage Architecture Session',
      '45 min Culture & Engineering Values Discussion with Team Members'
    ],
    hiringManager: {
      name: 'Alexandre Germain',
      role: 'Director of Storage Infrastructure',
      note: 'We are looking for someone who loves digging into memory layouts and disk I/O bottlenecks. We do not do arbitrary LeetCode puzzle questions; our interviews walk through real Rust code we shipped last quarter.',
      avatarInitials: 'AG',
      avatarColor: 'bg-emerald-700'
    },
    screeningQuestions: [
      'Describe a complex bug or performance bottleneck you diagnosed in a multi-threaded C++/Rust/Go system.',
      'How do you approach testing distributed consensus algorithms under network partition failures?'
    ]
  },

  {
    id: 'job-2',
    title: 'Principal AI Platform Engineer (Model Serving & Compute)',
    department: 'AI & ML Platform',
    seniority: 'Principal',
    workMode: 'Remote-First',
    location: 'New York, NY or Remote',
    region: 'Worldwide',
    salaryMin: 260,
    salaryMax: 350,
    equityRange: '0.25% - 0.50%',
    bonusRange: '20% target performance bonus',
    tags: ['Python', 'C++', 'CUDA', 'vLLM', 'Ray', 'Kubernetes'],
    postedAt: '2 days ago',
    postedTimestamp: Date.now() - 86400000 * 2,
    isFeatured: true,
    featuredBadge: 'Top Salary',
    company: {
      id: 'comp-2',
      name: 'Anthropic',
      logoBgColor: 'bg-amber-700',
      logoInitials: 'AN',
      website: 'https://anthropic.com',
      headline: 'AI Research & Safety Company',
      size: '450 employees',
      stage: 'Series D ($7.3B raised)',
      location: 'San Francisco, CA & Remote',
      about: 'Anthropic is an AI safety and research company working to build reliable, interpretable, and steerable AI systems. We power Claude for millions of developers and enterprise applications globally.',
      techStackSummary: ['Python', 'C++', 'CUDA', 'Ray', 'Kubernetes', 'Go'],
      engineeringCulture: [
        'Safety and alignment prioritized alongside scaling',
        'Collaborative pair programming between researchers and platform engineers',
        'Generous GPU compute allocation for rapid experiment iteration'
      ],
      glassdoorRating: 4.8
    },
    summary: 'Lead the architecture of our LLM inference clusters. You will optimize GPU memory utilization (paged attention, flash attention), compute kernel scheduling, and sub-second cold start orchestration across 10,000+ NVIDIA H100 nodes.',
    responsibilities: [
      'Design high-throughput, low-latency inference serving infrastructure supporting streaming responses for millions of concurrent users.',
      'Author custom CUDA/Triton kernels to accelerate KV-cache management and spec-decoding techniques.',
      'Build resilient automated fallback mechanisms and multi-cluster routing protocols for zero-downtime model deployments.',
      'Mentor senior platform engineers and collaborate directly with frontier model research leads.'
    ],
    requirements: [
      '8+ years in production platform engineering with 3+ years specifically in GPU/ML acceleration at scale.',
      'In-depth mastery of vLLM, TensorRT-LLM, Ray Serve, or PyTorch inference execution runtimes.',
      'Expert proficiency profiling GPU memory bandwidth, PCIe bottlenecks, and RDMA networking over InfiniBand.',
      'Track record of operating mission-critical distributed systems handling petabyte-scale data flows.'
    ],
    niceToHaves: [
      'Experience implementing Tensor Parallelism or Pipeline Parallelism strategies.',
      'Open-source maintainership in popular ML inference runtimes.'
    ],
    teamInfo: {
      teamSize: '12 Distributed Systems & ML Platform Engineers',
      onCallRotation: '1 week every 10 weeks (dedicated tier-2 support team handles tier-1 triage)',
      reportTo: 'Head of Inference & Compute Infrastructure'
    },
    interviewProcess: [
      '45 min Recruiter Screen',
      '60 min Distributed ML Architecture & Inference Design',
      '60 min Live Systems/CUDA Debugging & Profiling Exercise',
      '2 x 45 min Leadership & Technical Vision Deep Dives'
    ],
    hiringManager: {
      name: 'Dr. Sarah Lin',
      role: 'Head of Inference Infrastructure',
      note: 'Inference latency directly impacts the user experience of millions. We need a principal engineer who understands both hardware-level memory bandwidth realities and cloud-level cluster topology.',
      avatarInitials: 'SL',
      avatarColor: 'bg-amber-800'
    },
    screeningQuestions: [
      'What are the key trade-offs between Tensor Parallelism and Pipeline Parallelism when deploying a 70B parameter LLM?',
      'How have you previously managed KV-cache memory fragmentation under variable prompt lengths?'
    ]
  },

  {
    id: 'job-3',
    title: 'Staff Systems Infrastructure Engineer (Edge Compute & Anycast Routing)',
    department: 'Systems & Infra',
    seniority: 'Staff',
    workMode: 'Remote-First',
    location: 'London, UK or Remote',
    region: 'Europe',
    salaryMin: 210,
    salaryMax: 275,
    equityRange: '0.12% - 0.25%',
    bonusRange: '10% annual bonus',
    tags: ['Go', 'eBPF', 'BGP', 'Linux Kernel', 'WebAssembly', 'Envoy'],
    postedAt: '3 days ago',
    postedTimestamp: Date.now() - 86400000 * 3,
    company: {
      id: 'comp-3',
      name: 'Fly.io',
      logoBgColor: 'bg-indigo-600',
      logoInitials: 'FLY',
      website: 'https://fly.io',
      headline: 'The Public Cloud for Close-to-User Compute',
      size: '95 employees',
      stage: 'Series B ($38M raised)',
      location: 'Remote-First (Global)',
      about: 'Fly.io transforms Docker containers into lightweight Firecracker microVMs running on metal hardware in 35+ regions around the world. We build real infrastructure for developers who care about global performance.',
      techStackSummary: ['Go', 'Rust', 'Firecracker', 'WireGuard', 'eBPF', 'BGP'],
      engineeringCulture: [
        'Written engineering posts over slide decks',
        'No bureaucracy; shipping code to production on week one',
        'Deep technical autonomy and hardware experimentation'
      ]
    },
    summary: 'Join our Networking & Edge Routing team building custom WireGuard mesh networking, BGP Anycast routing, and eBPF-based packet filters to connect microVMs globally with single-digit latency.',
    responsibilities: [
      'Maintain and evolve our custom Go edge proxy handling multi-terabit traffic across 35 physical PoPs.',
      'Develop eBPF programs for XDP (eXpress Data Path) kernel packet inspection, DDoS mitigation, and load distribution.',
      'Optimize Firecracker microVM start times to under 15 milliseconds across bare-metal server infrastructure.',
      'Partner with datacenter provider partners to scale BGP peering and fiber connectivity.'
    ],
    requirements: [
      '5+ years production engineering experience with Go or C/Rust low-level networking.',
      'Hands-on understanding of Linux kernel networking (iptables, nftables, WireGuard, socket buffers, eBPF).',
      'Solid experience debugging BGP route propagation, TCP window tuning, and TLS termination at scale.',
      'Strong async communication skills and preference for self-directed technical execution.'
    ],
    niceToHaves: [
      'Experience working with bare-metal server provisioning and IPMI/PXE tooling.',
      'Prior contributions to Envoy, Cilium, or Cloudflare edge technologies.'
    ],
    teamInfo: {
      teamSize: '6 Edge Network Engineers',
      onCallRotation: 'Follow-the-sun 24/7 rotation split across US/EU/APAC timezones',
      reportTo: 'VP of Infrastructure'
    },
    interviewProcess: [
      '30 min Conversational Intro with Lead Engineer',
      '90 min Hands-on Networking Debugging Lab (remote pairing on a real VM sandbox)',
      '60 min Network System Design (BGP, WireGuard, MicroVM Routing)',
      '30 min Founder Chat'
    ],
    hiringManager: {
      name: 'Thomas Hatch',
      role: 'Staff Network Architect',
      note: 'We do not ask high-concept whiteboard trivia. In our technical interview, you will log into a Linux environment with simulated networking issues and diagnose real packet routing behavior.',
      avatarInitials: 'TH',
      avatarColor: 'bg-indigo-700'
    },
    screeningQuestions: [
      'Walk us through how you would troubleshoot an intermittent TCP handshake failure between two Anycast regions.',
      'What experience do you have writing or debugging eBPF programs using libbpf or Cilium?'
    ]
  },

  {
    id: 'job-4',
    title: 'Senior Backend Engineer (High-Throughput Payments Engine)',
    department: 'Backend & Distributed',
    seniority: 'Senior',
    workMode: 'Hybrid',
    location: 'Seattle, WA or San Francisco, CA',
    region: 'US & Canada',
    salaryMin: 195,
    salaryMax: 250,
    equityRange: '0.08% - 0.18%',
    bonusRange: '15% annual bonus',
    tags: ['Go', 'PostgreSQL', 'Kafka', 'Distributed Transactions', 'gRPC'],
    postedAt: 'Just posted',
    postedTimestamp: Date.now() - 3600000 * 4,
    isFeatured: true,
    featuredBadge: 'New Hot Role',
    company: {
      id: 'comp-4',
      name: 'Stripe',
      logoBgColor: 'bg-blue-600',
      logoInitials: 'ST',
      website: 'https://stripe.com',
      headline: 'Financial Infrastructure for the Internet',
      size: '7,000 employees',
      stage: 'Profitable / Pre-IPO',
      location: 'Global Hubs & Hybrid',
      about: 'Stripe builds financial technology that powers millions of businesses worldwide — from startups to Fortune 500 enterprises. We handle over $1 Trillion in annual payment volume with 99.999% platform availability.',
      techStackSummary: ['Go', 'Ruby', 'Java', 'PostgreSQL', 'Kafka', 'Sorbet'],
      engineeringCulture: [
        'Rigorous technical writing culture (Word docs over meetings)',
        'Extreme attention to API correctness and backwards compatibility',
        'Metrics-driven reliability engineering'
      ],
      glassdoorRating: 4.6
    },
    summary: 'Build the core ledger and multi-currency clearing engines that process millions of financial transactions daily with idempotent, strictly consistent ACID guarantees across global banking networks.',
    responsibilities: [
      'Architect distributed double-entry ledger pipelines in Go with zero tolerate for data drift or race conditions.',
      'Implement real-time anomaly detection pipelines operating over Kafka event streams.',
      'Maintain zero-downtime database schema migrations for PostgreSQL tables containing tens of billions of rows.',
      'Collaborate with global banking partner integrations to ensure 99.999% uptime SLA compliance.'
    ],
    requirements: [
      '5+ years building backend systems in Go, Java, or C++ with high concurrency requirements.',
      'Deep expertise with relational database internals, transaction isolation levels (Serializable, Repeatable Read), and indexing.',
      'Proven track record building fault-tolerant distributed event streams (Kafka, Pulsar).',
      'Meticulous mindset regarding automated unit testing, static typing, and defensive design.'
    ],
    niceToHaves: [
      'Prior domain experience in fintech, payment gateways, or high-frequency trading ledgers.',
      'Experience with Sorbet or Ruby static typing tools.'
    ],
    teamInfo: {
      teamSize: '10 Backend Engineers',
      onCallRotation: '1 week every 9 weeks with automated alerting escalation paths',
      reportTo: 'Engineering Manager, Global Clearing & Settlement'
    },
    interviewProcess: [
      '30 min Recruiter Phone Screen',
      '60 min Technical Coding & Data Structures (Go or choice of language)',
      '60 min System Design & Idempotency Architecture',
      '60 min Code Review & Refactoring Exercise',
      '45 min Behavioral & Values Alignment'
    ],
    hiringManager: {
      name: 'Michael Chen',
      role: 'Staff Engineering Manager',
      note: 'Financial correctness is non-negotiable here. We look for engineers who think deeply about idempotency keys, network retries, and database lock contention under high concurrency.',
      avatarInitials: 'MC',
      avatarColor: 'bg-blue-800'
    },
    screeningQuestions: [
      'How do you guarantee idempotency in a distributed API when a client sends duplicate payment retry requests during network timeouts?',
      'Explain how you would execute a non-blocking zero-downtime schema migration on a 500GB Postgres table.'
    ]
  },

  {
    id: 'job-5',
    title: 'Staff Security Engineer (Cloud Infrastructure & Zero Trust)',
    department: 'Security & DevOps',
    seniority: 'Staff',
    workMode: 'Remote-First',
    location: 'Austin, TX or Remote',
    region: 'US & Canada',
    salaryMin: 220,
    salaryMax: 290,
    equityRange: '0.15% - 0.28%',
    bonusRange: '15% annual bonus',
    tags: ['Go', 'Terraform', 'SPIFFE/SPIRE', 'AWS Security', 'Kube-Bench', 'eBPF'],
    postedAt: '4 days ago',
    postedTimestamp: Date.now() - 86400000 * 4,
    company: {
      id: 'comp-5',
      name: 'Datadog',
      logoBgColor: 'bg-purple-700',
      logoInitials: 'DD',
      website: 'https://datadoghq.com',
      headline: 'Observability & Security Platform for Cloud Infrastructure',
      size: '5,200 employees',
      stage: 'Public (NASDAQ: DDOG)',
      location: 'New York & Global Remote',
      about: 'Datadog is the monitoring and security platform for cloud-scale applications. We process over 10 Trillion events daily across multi-cloud infrastructure globally.',
      techStackSummary: ['Go', 'Python', 'C++', 'Kubernetes', 'AWS', 'Kafka'],
      engineeringCulture: [
        'Data-backed technical decisions',
        'Continuous security automation over manual gatekeeping',
        'Active internal security bug bounties'
      ]
    },
    summary: 'Lead our Identity & Cloud Perimeter Security initiative. You will design, build, and enforce automated SPIFFE/SPIRE workload identity, short-lived TLS credential issuance, and eBPF-based runtime threat detection across 50,000+ Kubernetes nodes.',
    responsibilities: [
      'Architect workload identity attestation pipelines replacing long-lived AWS IAM keys with dynamic SPIFFE certificates.',
      'Develop automated Kubernetes admission controllers and security policies enforcing least-privilege RBAC standards.',
      'Implement real-time eBPF runtime auditing tools detecting unauthorized syscalls and container privilege escalations.',
      'Conduct threat modeling reviews for new cloud microservices before production rollout.'
    ],
    requirements: [
      '6+ years in cloud infrastructure security engineering, with a strong background in software development (Go or Python).',
      'Expert knowledge of AWS/GCP security architecture, Kubernetes RBAC, HashiCorp Vault, and SPIFFE/SPIRE identity standards.',
      'Hands-on experience with threat modeling frameworks, dynamic secret rotation, and automated infrastructure as code (Terraform).',
      'Strong collaboration skills acting as an enabler for product engineering teams rather than a blocker.'
    ],
    niceToHaves: [
      'Experience authoring OPA (Open Policy Agent) Rego policies or Falco rules.',
      'Published security research or CVE discoveries in cloud container runtimes.'
    ],
    teamInfo: {
      teamSize: '7 Infrastructure Security Engineers',
      onCallRotation: '1 week every 7 weeks focused strictly on critical security incident escalation',
      reportTo: 'VP of Information Security & Platform'
    },
    interviewProcess: [
      '30 min Initial Screen',
      '60 min Threat Modeling & System Architecture Review',
      '60 min Hands-on Security Automation Coding (Go)',
      '45 min Security Leadership & Team Collaboration'
    ],
    hiringManager: {
      name: 'Rachel Vance',
      role: 'Director of Cloud Platform Security',
      note: 'Security should be developer-friendly. We do not build walls; we build paved roads that make the secure option the easiest option for 1,500+ developers.',
      avatarInitials: 'RV',
      avatarColor: 'bg-purple-800'
    },
    screeningQuestions: [
      'How have you previously implemented zero-trust workload identity (e.g. SPIFFE/SPIRE) in a multi-tenant Kubernetes cluster?',
      'Describe an instance where you automated security enforcement without breaking developer velocity.'
    ]
  },

  {
    id: 'job-6',
    title: 'Lead Design Systems Engineer (Web Components & Accessibility Architecture)',
    department: 'Frontend & Design Systems',
    seniority: 'Engineering Lead',
    workMode: 'Remote-First',
    location: 'San Francisco, CA or Remote',
    region: 'Worldwide',
    salaryMin: 205,
    salaryMax: 265,
    equityRange: '0.10% - 0.22%',
    bonusRange: '12% performance bonus',
    tags: ['TypeScript', 'React', 'Tailwind', 'Accessibility (WCAG 2.1 AA)', 'Radix', 'Storybook'],
    postedAt: '5 days ago',
    postedTimestamp: Date.now() - 86400000 * 5,
    company: {
      id: 'comp-6',
      name: 'Figma',
      logoBgColor: 'bg-rose-600',
      logoInitials: 'FG',
      website: 'https://figma.com',
      headline: 'Collaborative Interface Design Platform',
      size: '1,300 employees',
      stage: 'Private ($20B valuation)',
      location: 'San Francisco, NY & Remote',
      about: 'Figma helps teams create, test, and ship better designs together. Our frontend architecture combines WebGL canvas rendering with high-density React design system components used by millions of designers and engineers.',
      techStackSummary: ['TypeScript', 'React', 'C++', 'WebAssembly', 'Tailwind', 'WebGL'],
      engineeringCulture: [
        'Obsession with visual polish, performance, and accessibility',
        'Tight collaboration between staff designers and systems engineers',
        'Strong open-source component library contributions'
      ],
      glassdoorRating: 4.7
    },
    summary: 'Lead the frontend design system infrastructure powering Figma web and desktop applications. You will establish headless UI primitives, token architecture, WCAG 2.1 AAA keyboard focus states, and automated visual regression testing pipelines.',
    responsibilities: [
      'Maintain and expand our core component library used across 15+ engineering teams.',
      'Design token pipeline tools bridging Figma design variables directly into CSS/Tailwind variables.',
      'Enforce rigorous screen-reader (NVDA, VoiceOver) accessibility standards and fluid layout math across ultra-wide monitors.',
      'Benchmark component re-render performance, reducing DOM node overhead in high-frequency canvas interactions.'
    ],
    requirements: [
      '6+ years specialized in frontend systems engineering with deep expertise in TypeScript, modern CSS layout math, and React primitives.',
      'Thorough expertise in WAI-ARIA authoring practices, focus trap management, and keyboard navigation semantics.',
      'Proven experience building or leading a production design system used by 50+ product engineers.',
      'Exemplary eye for typography scaling, spatial layout rhythm, and responsive micro-interactions.'
    ],
    niceToHaves: [
      'Experience with WebAssembly or WebGL canvas overlay rendering.',
      'Maintainer of open-source UI libraries (Radix, Headless UI, Tailwind).'
    ],
    teamInfo: {
      teamSize: '5 Design Systems Engineers + 2 Staff Product Designers',
      onCallRotation: 'No standard page rotation (tier-2 frontend bug triage only during working hours)',
      reportTo: 'Director of Frontend Platform'
    },
    interviewProcess: [
      '30 min Recruiter Chat',
      '60 min Design System Architecture & Component API Design',
      '60 min Live Accessible Component Implementation (React + TypeScript)',
      '45 min Portfolio & Design-Engineering Alignment Walkthrough'
    ],
    hiringManager: {
      name: 'David Kojo',
      role: 'Staff Design Systems Architect',
      note: 'We treat our component APIs with the same engineering rigor as a database interface. If you care deeply about pixel-level spatial math, keyboard focus traps, and design token automation, you will thrive here.',
      avatarInitials: 'DK',
      avatarColor: 'bg-rose-700'
    },
    screeningQuestions: [
      'Walk us through how you handle complex accessible dialog/modal focus trapping without causing focus leaks.',
      'How do you manage breaking changes in a design system library imported by dozens of independent product repositories?'
    ]
  },

  {
    id: 'job-7',
    title: 'Staff Database Kernel Engineer (Distributed SQL Engine)',
    department: 'Systems & Infra',
    seniority: 'Staff',
    workMode: 'Remote-First',
    location: 'New York, NY or Remote',
    region: 'US & Canada',
    salaryMin: 240,
    salaryMax: 320,
    equityRange: '0.20% - 0.35%',
    bonusRange: '15% annual bonus',
    tags: ['Go', 'Distributed SQL', 'Raft', 'MVCC', 'CBO Query Optimizer'],
    postedAt: '6 days ago',
    postedTimestamp: Date.now() - 86400000 * 6,
    company: {
      id: 'comp-7',
      name: 'CockroachDB',
      logoBgColor: 'bg-slate-800',
      logoInitials: 'CRDB',
      website: 'https://cockroachlabs.com',
      headline: 'Cloud-Native Distributed SQL Database',
      size: '600 employees',
      stage: 'Series F ($500M raised)',
      location: 'NY & Remote',
      about: 'Cockroach Labs builds CockroachDB, the cloud-native distributed SQL database designed for resilience, global scale, and ACID transactional guarantees.',
      techStackSummary: ['Go', 'C++', 'SQL', 'Raft', 'Kubernetes'],
      engineeringCulture: ['Deep technical rigor', 'Public research whitepapers', 'Consensus-driven architecture']
    },
    summary: 'Join the SQL Execution & Cost-Based Optimizer (CBO) engine team. You will craft query planning algorithms, vectorization execution operators, and multi-version concurrency control (MVCC) garbage collection strategies.',
    responsibilities: [
      'Design query optimization statistics and cost estimation models for complex join orderings.',
      'Implement vectorized execution operators in Go for high-performance analytical and transactional queries.',
      'Optimize distributed range split/merge operations in our Raft consensus layer.',
      'Diagnose sub-optimal query execution plans reported by enterprise customers handling multi-terabyte tables.'
    ],
    requirements: [
      '6+ years working directly on database internals, query engine execution, or compiler construction in Go/C++.',
      'Deep knowledge of relational algebra, cost-based optimizers, MVCC storage engines, and ACID transaction semantics.',
      'Proven experience profiling CPU cache utilization, branch prediction, and memory allocation overhead.',
      'Strong written engineering communication skills for drafting detailed technical RFCs.'
    ],
    niceToHaves: [
      'Published academic papers or blog posts on distributed SQL databases.',
      'Contributions to PostgreSQL, DuckDB, or Apache Calcite.'
    ],
    teamInfo: {
      teamSize: '9 Query Engine Engineers',
      onCallRotation: '1 week every 9 weeks for tier-2 engine support',
      reportTo: 'VP of Database Engineering'
    },
    interviewProcess: [
      '30 min Recruiter Screen',
      '60 min Query Execution Code Review',
      '60 min Distributed Database Architecture Session',
      '45 min Engineering Culture & Values'
    ],
    hiringManager: {
      name: 'Nathaniel Rust',
      role: 'Principal Engineer, SQL Execution',
      note: 'We live and breathe cost-based query optimization. We love candidates who understand relational algebra tree transformations and SIMD vectorized execution operators.',
      avatarInitials: 'NR',
      avatarColor: 'bg-slate-700'
    },
    screeningQuestions: [
      'Explain how a cost-based query optimizer estimates cardinality for multi-column predicates with correlation.',
      'What are the advantages and bottlenecks of vectorized query execution vs. Volcano iterator models?'
    ]
  },

  {
    id: 'job-8',
    title: 'Senior MLOps & Model Pipeline Engineer',
    department: 'AI & ML Platform',
    seniority: 'Senior',
    workMode: 'Remote-First',
    location: 'Berlin, Germany or Remote',
    region: 'Europe',
    salaryMin: 185,
    salaryMax: 235,
    equityRange: '0.10% - 0.20%',
    bonusRange: '10% annual bonus',
    tags: ['Python', 'Kubeflow', 'PyTorch', 'Argo Workflows', 'DVC', 'MLflow'],
    postedAt: '1 week ago',
    postedTimestamp: Date.now() - 86400000 * 7,
    company: {
      id: 'comp-8',
      name: 'DeepL',
      logoBgColor: 'bg-sky-700',
      logoInitials: 'DL',
      website: 'https://deepl.com',
      headline: 'World Leading AI Translation & Language Intelligence',
      size: '900 employees',
      stage: 'Unicorn ($2B+ valuation)',
      location: 'Cologne/Berlin & Remote',
      about: 'DeepL creates neural network translation and writing assistant technology trusted by millions of users and global businesses. Our neural models consistently outperform industry benchmarks.',
      techStackSummary: ['Python', 'C++', 'PyTorch', 'Kubernetes', 'Go'],
      engineeringCulture: ['Research-led platform team', 'High precision infrastructure', 'Focus on low latency translation pipelines']
    },
    summary: 'Build automated neural training pipeline orchestrations, model artifact versioning, and continuous evaluation frameworks that handle daily continuous retraining on multi-terabyte multilingual text corpora.',
    responsibilities: [
      'Maintain reproducible, multi-GPU model training workflows using PyTorch and Argo Workflows.',
      'Automate dataset lineage tracking and continuous evaluation benchmarks for translation accuracy.',
      'Reduce training pipeline latency by optimizing data loader streaming throughput across distributed NVMe storage.',
      'Collaborate with NLP researchers to transition frontier transformer models smoothly from sandbox to production clusters.'
    ],
    requirements: [
      '4+ years building production ML infrastructure or MLOps pipelines with Python, Docker, and Kubernetes.',
      'Solid experience with PyTorch distributed training (DDP / FSDP) and data loading pipelines.',
      'Proven mastery of workflow orchestrators (Argo, Airflow, Prefect) and model registries (MLflow, DVC).',
      'Fluent written and spoken English in an international engineering team context.'
    ],
    niceToHaves: [
      'Experience with GPU cluster setup and Slurm or Ray integration.',
      'German language skills (optional).'
    ],
    teamInfo: {
      teamSize: '8 MLOps Engineers',
      onCallRotation: 'Working hours triage rotation (no nighttime wakeups)',
      reportTo: 'Engineering Manager, AI Infrastructure'
    },
    interviewProcess: [
      '30 min Recruiter Call',
      '60 min MLOps System Design & Pipeline Architecture',
      '60 min Python & Kubernetes Technical Problem Solving',
      '45 min Team Fit & Collaboration Discussion'
    ],
    hiringManager: {
      name: 'Marta Kowalska',
      role: 'Staff MLOps Lead',
      note: 'Our training pipelines run 24/7 on supercomputing clusters. We value clean abstractions that make dataset versioning and model lineage completely deterministic.',
      avatarInitials: 'MK',
      avatarColor: 'bg-sky-800'
    },
    screeningQuestions: [
      'How do you manage dataset versioning and reproducible training pipelines when working with multi-terabyte corpora?',
      'What strategies have you used to eliminate PyTorch DataLoader GPU starvation during distributed training?'
    ]
  }
];

export const ALL_TAGS = [
  'Rust',
  'Go',
  'Python',
  'TypeScript',
  'C++',
  'PostgreSQL',
  'Kubernetes',
  'eBPF',
  'Raft',
  'CUDA',
  'vLLM',
  'Kafka',
  'AWS',
  'Linux Kernel',
  'Distributed SQL',
  'Tailwind'
];
