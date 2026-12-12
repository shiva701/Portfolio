// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: 'Shiva Shukla',
  firstName: 'Shiva',
  role: 'Full-Stack Software Engineer',
  location: 'King of Prussia, PA',
  phone: '(703) 364-9625',
  phoneHref: 'tel:+17033649625',
  email: 'shuklashiva0227@gmail.com',
  altEmail: 'shiva27295@gmail.com',
  linkedin: 'https://linkedin.com/in/shivashuklagmu',
  github: 'https://github.com/shiva701',
  resume: `${import.meta.env.BASE_URL}Shiva_Shukla_Resume.pdf`,
  heroPhoto: `${import.meta.env.BASE_URL}lead_photo.jpg`,
  headshot: `${import.meta.env.BASE_URL}headshot.jpg`,
};

export const navLinks = [
  { label: 'About Me', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const heroStats = [
  { value: '6', label: 'Years of experience' },
  { value: '3.93', label: 'M.S. CS GPA', plain: true },
];

export const about = {
  intro:
    "I'm a software engineer with 6+ years of experience building scalable, secure backend systems in Java Spring Boot, Spring WebFlux and Python FastAPI, plus accessible front-end components with Lit and TypeScript. Lately I've been building MCP gateways, AI agents and LLM-based services on Azure.",
  points: [
    'I specialize in Java, Python, Spring, microservices, REST APIs, OAuth2/JWT security, TypeScript, Lit, React, SQL/NoSQL databases, unit/integration testing, Redis caching and OpenTelemetry observability, the pieces that keep production systems fast and reliable.',
    'I ship through CI/CD with GitHub Actions, GitLab, Jenkins, Helm, Terraform and Azure Kubernetes, working closely with Agile teams from design to deployment.',
  ],
  stat: {
    value: '21%',
    label:
      'Higher F1 score on a LangChain + OpenAI app that analyzes and rewrites requirements per INCOSE standards, with 15% lower token costs',
  },
};

export const featuredWork = [
  {
    title: 'Agent Gateway',
    tag: 'Python · Azure · MCP · FastAPI · AI Agents',
    desc: 'JSON-RPC 2.0 and REST gateway exposing agent tools, with JWT auth and a Redis-cached Azure Storage registry.',
    art: 'sage',
  },
  {
    title: 'Requirement Assistant AI Tool',
    tag: 'Java · Lit · TypeScript · FastAPI · LLM',
    desc: 'Spring Boot plugin and WAI-ARIA web components connecting users to LLM services, serving 1,000+ users daily.',
    art: 'sand',
  },
  {
    title: 'Production Observability',
    tag: 'OpenTelemetry · Datadog · Prometheus',
    desc: 'Tracing, logging and alerting with an OTEL collector exporting to Datadog and Prometheus.',
    art: 'lilac',
  },
  {
    title: 'Reactive Learning Platform APIs',
    tag: 'WebFlux · Kafka',
    desc: 'Reactive REST APIs on Couchbase with Kafka retries and dead-letter queues, serving 1M+ users.',
    art: 'clay',
  },
];

export const projects = [
  {
    title: 'Pomodoro Focus Timer',
    desc: 'A minimal focus timer with configurable focus and break lengths, a draining progress arc, automatic breaks, chimes and alarms, and the countdown mirrored in the browser tab title.',
    tags: ['React', 'Vite', 'JavaScript', 'Playwright', 'GitHub Pages'],
    live: 'https://shiva701.github.io/Pomodoro/',
    source: 'https://github.com/shiva701/Pomodoro',
    image: `${import.meta.env.BASE_URL}projects/pomodoro.jpg`,
  },
  {
    title: 'TextUtils',
    desc: 'A text playground that converts case, removes extra spaces and clears input, with live word and character counts, an estimated reading time and a dark mode.',
    tags: ['React', 'JavaScript', 'Bootstrap', 'GitHub Pages'],
    live: 'https://shiva701.github.io/textutils/',
    source: 'https://github.com/shiva701/textutils',
    image: `${import.meta.env.BASE_URL}projects/textutils.jpg`,
  },
  {
    title: 'RAG Product Support Bot',
    desc: 'A local multi-agent RAG support bot where a router agent sends each question to a per-product agent that answers only from its own docs, cites sources, and escalates or falls back when the docs fall short.',
    tags: ['Python', 'LangGraph', 'RAG', 'Ollama', 'FastAPI', 'React'],
    source: 'https://github.com/shiva701/rag-product-support-bot',
    image: `${import.meta.env.BASE_URL}projects/rag-support-bot.jpg`,
  },
];

export const experience = [
  {
    company: 'PTC Inc.',
    title: 'Software Engineer Specialist',
    period: 'Feb 01 2026 - Nov 20 2026',
    summary:
      'Full-stack with Python, Java, TypeScript, Lit, Azure and SQL. Building AI agent infrastructure.',
    tags: [
      'Python',
      'Azure',
      'MCP',
      'AI Agents',
      'OpenTelemetry',
      'Redis',
      'Terraform',
      'Kubernetes',
      'CI/CD',
    ],
    highlights: [
      'Built a Python MCP gateway on Azure with FastMCP, exposing 10+ registered agent tools via tools/list and tools/call over JSON-RPC 2.0 and REST, secured with JWT and audience verification, request validation, timeouts, and standardized error handling. Added Redis and in-memory caching over the Azure Storage-backed tool registry, halving tool-discovery latency (20 ms to 10 ms) and cutting errors from repeated storage calls.',
      'Drove production readiness for 2 FastAPI services on Azure by integrating OpenTelemetry tracing, logging, and alerting, exported through an OTel Collector to Datadog and Prometheus. Trace-log correlation cut average debugging time by 25% (2 to 1.5 hrs), while export-health monitoring and an async export queue with a configurable circuit breaker kept telemetry off the latency path of LLM agent calls.',
      'Automated CI/CD pipelines for 3 services in GitHub Actions and GitLab with environment-specific reusable components (unit tests, integration tests, MR/dev/staging stages), integrating HashiCorp Vault, Wiz, Black Duck, and Checkmarx, and deploying to Azure Kubernetes Service with Helm charts and pre- and post-deployment tests. Cut deployment time by 35% (20 to 13 min), caught security issues in the dev pipeline before release, and the reusable components were adopted as a standard across PTC teams.',
      'Provisioned Azure infrastructure (Azure Storage, Redis, Roles) as code with reusable Terraform modules in GitLab for 3 environments, cutting environment setup from ~2 hrs to 15 min and eliminating config drift.',
      'Obfuscated 10+ core LLM algorithms with Cython to protect intellectual property for a private SaaS deployment, keeping latency within 3% of the Python baseline.',
    ],
  },
  {
    company: 'PTC Inc.',
    title: 'Associate Software Engineer',
    period: 'Aug 28 2023 - Jan 31 2026',
    summary:
      'Worked on a manufacturing production management tool and built the Requirement Assistant AI tool end to end, from web components to Backend services using OpenAI LLMs.',
    tags: [
      'Java',
      'Lit',
      'TypeScript',
      'FastAPI',
      'LLM',
      'LangChain',
      'SaaS',
      'Spring Boot',
      'Playwright',
      'Jenkins',
    ],
    highlights: [
      'Engineered a Java middleware plugin inside Codebeamer that routed requests from an embedded iframe widget to a Python FastAPI LLM backend, with OAuth2/JWT token rotation and PostgreSQL persistence, serving 1,000+ users daily.',
      'Co-developed a FastAPI application using LangChain and OpenAI LLMs to evaluate and rewrite requirements against INCOSE standards; owned prompt-injection detection and prompt optimization, cutting token costs by 15% and raising F1 score by 21%.',
      'Raised Requirement Assistant (RA) test coverage from 30% to 80% across 3 services with 100+ Playwright, JUnit, Pytest, and containerized integration tests, cutting bugs per sprint by ~10%.',
      'Saved ~6 hrs per user story using GitHub Copilot and Claude Code for test creation, validating generated code through peer review and automated testing.',
      'Built localized, WAI-ARIA-compliant TypeScript/Lit web components for the RA AI tool, reducing accessibility violations from 30+ to under 10.',
      'Secured the RA plugin with Spring Security (OAuth2/JWT) and token rotation policies, blocking requests with expired or invalid tokens.',
      'Rewrote MySQL stored procedures to consolidate joins and drop redundant calls, cutting GET REST API latency by 33% (1.5 s to 1 s).',
      'Built an API in the RA plugin that sends API metadata to Snowflake, speeding failure triage.',
      'Stabilized system tests on an Azure deployment, cutting the weekly failure rate by 50%.',
      'Automated outdated Maven dependency detection across 6 microservices in Jenkins, flagging vulnerable libraries before release.',
      'Configured Jenkins pipelines to attach visual TestNG system test reports, so engineers can pinpoint failures without raw logs.',
      'Developed 4 Spring Boot and ThingWorx microservices letting users track and analyze production cycles across 5+ customer sites.',
      'Wrote scripts that generate weeks of production data for Dev/QA testing, and shell scripts that build interdependent microservices in dependency order.',
    ],
  },
  {
    company: 'GlobalLogic',
    title: 'Senior Software Engineer',
    period: 'Oct 01 2020 - Aug 06 2021',
    summary:
      'Led event-driven messaging with Kafka, shaped Agile stories with clients and architects, and mentored a team of six.',
    tags: ['Java', 'Spring WebFlux', 'Kafka', 'Spring Cloud', 'Agile', 'Couchbase'],
    highlights: [
      'Partnered with client stakeholders and architects to turn business requirements into Agile user stories with clear acceptance criteria, reducing rework during development sprints.',
      'Implemented event-driven Kafka messaging with Spring Cloud Stream for a learning platform serving 1M+ users, using retries and dead-letter queues to isolate failed events without blocking downstream consumers.',
      'Optimized Couchbase N1QL queries with composite indexes across 5 high-traffic REST endpoints on the 1M+ user platform.',
      "Mentored and trained 6 engineers on the team's reactive Java stack and engineering practices, helping them ramp up and contribute to production code.",
    ],
  },
  {
    company: 'GlobalLogic',
    title: 'Software Engineer',
    period: 'Jul 05 2018 - Sep 30 2020',
    summary:
      'Backend engineer for a learning platform, building reactive REST APIs with Java, Spring Boot and NoSQL.',
    tags: [
      'Java',
      'Spring Boot',
      'Spring WebFlux',
      'Couchbase',
      'Microservices',
      'REST',
      'Kafka',
      'JUnit',
    ],
    highlights: [
      'Developed 3 reactive REST microservices for a learning platform serving 1M+ users with Java, Spring Boot, Spring WebFlux (Reactive Streams), Kafka, and Couchbase, raising test coverage from 60% to 93% with JUnit, Mockito, and StepVerifier.',
      'Raised SonarQube maintainability rating from C to A across 3 Java microservices by resolving 100+ code smells and security vulnerabilities.',
      'Profiled REST APIs with JProfiler and load-tested with JMeter, improving response times by 35% to under 100 ms.',
      "Authored 90% of the team's consumer-driven contracts with Spring Cloud Contract, catching breaking API changes before integration.",
      "Delivered 25% of priority features and resolved 30% of high-severity production issues for the product's v1 release, consistently meeting sprint goals.",
    ],
  },
];

export const skills = [
  {
    group: 'Languages',
    items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'HTML5', 'CSS'],
    art: 'sage',
  },
  {
    group: 'Frameworks & Libraries',
    items: [
      'Spring Boot',
      'Spring WebFlux',
      'Spring Cloud',
      'FastAPI',
      'Hibernate',
      'React',
      'Lit',
      'JUnit',
      'Mockito',
      'TestNG',
      'Playwright',
      'ShellSpec',
    ],
    art: 'sand',
  },
  {
    group: 'AI',
    items: [
      'MCP',
      'FastMCP',
      'AI Agents',
      'LangChain',
      'LLMs',
      'Prompt Engineering',
      'Claude',
      'GitHub Copilot',
    ],
    art: 'lilac',
  },
  {
    group: 'Cloud',
    items: [
      'Azure AKS',
      'Azure Storage',
      'AWS S3',
      'AWS EC2',
      'AWS RDS',
      'AWS Lambda',
      'CloudWatch',
    ],
    art: 'clay',
  },
  {
    group: 'DevOps & Build',
    items: [
      'Docker',
      'Kubernetes',
      'Helm',
      'Terraform',
      'GitHub Actions',
      'GitLab',
      'Jenkins',
      'Git',
      'Maven',
      'Gradle',
      'Apache Tomcat',
      'Linux',
    ],
    art: 'sage',
  },
  {
    group: 'Security',
    items: [
      'OAuth2',
      'JWT',
      'Spring Security',
      'HashiCorp Vault',
      'Wiz',
      'BlackDuck',
      'Checkmarx',
      'Invicti',
      'SonarQube',
    ],
    art: 'sand',
  },
  {
    group: 'Databases & Messaging',
    items: [
      'PostgreSQL',
      'MySQL',
      'Couchbase',
      'Redis',
      'DynamoDB',
      'Snowflake',
      'Kafka',
      'Zookeeper',
    ],
    art: 'lilac',
  },
  {
    group: 'Observability',
    items: ['OpenTelemetry', 'Prometheus', 'Datadog', 'Aspire'],
    art: 'clay',
  },
  {
    group: 'Architecture & Practices',
    items: ['Microservices', 'RESTful APIs', 'Swagger', 'Agile'],
    art: 'sage',
  },
];

export const education = [
  {
    school: 'George Mason University',
    degree: 'Master of Science, Computer Science',
    detail: 'GPA 3.93',
    period: 'Aug 23 2021 - May 19 2023',
    place: 'Fairfax, VA',
    logo: `${import.meta.env.BASE_URL}gmu_logo.jpg`,
    logoBg: '#005339',
    roles: [
      {
        title: 'Graduate Teaching Assistant',
        note: 'Data Structures and Algorithms · Jan 2022 - May 2023',
      },
    ],
    awards: [
      {
        title: 'Distinguished Academic Achievement',
        note: 'Department of Computer Science · May 2023',
        image: `${import.meta.env.BASE_URL}academic_achievement_award.jpeg`,
        ratio: '1280 / 970',
      },
    ],
  },
  {
    school: 'Harcourt Butler Technological Institute',
    degree: 'Bachelor of Technology, Information Technology',
    detail: 'GPA 3.8',
    period: 'Aug 04 2014 - Jun 30 2018',
    place: 'Kanpur, India',
    logo: `${import.meta.env.BASE_URL}hbti_logo.png`,
    logoBg: '#ffffff',
    awards: [
      {
        title: 'General Quiz, 3rd Place',
        note: 'Certificate of Merit · Infinito 2015',
        image: `${import.meta.env.BASE_URL}quiz_certificate.jpeg`,
        ratio: '800 / 600',
      },
      {
        title: 'Table Tennis Boys Doubles, 1st Prize',
        note: 'Inter-Branch Cluster · 2015-16',
        image: `${import.meta.env.BASE_URL}table_tennis.jpeg`,
        ratio: '800 / 600',
      },
    ],
  },
];
