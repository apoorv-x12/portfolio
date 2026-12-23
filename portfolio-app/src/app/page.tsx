"use client";

import { useEffect, useRef, useState } from "react";

type Command = "all" | "help" | "about" | "experience" | "skills" | "projects" | "contact" | "clear";

type HistoryEntry = {
  id: number;
  command: Exclude<Command, "clear">;
};

const skills = {
  "ai / llm": [
    "RAG pipelines",
    "Document ingestion",
    "Embeddings & chunking",
    "pgvector",
    "Vector & hybrid search",
    "LangGraph",
    "Agents & tool calling",
    "Evaluation",
    "Observability",
  ],
  "backend & data": [
    "Python",
    "FastAPI",
    "Django",
    "REST & GraphQL APIs",
    "Asynchronous processing",
    "PostgreSQL (schema design, joins, indexing, transactions)",
    "DynamoDB",
  ],
  "distributed systems": [
    "Workflow orchestration",
    "State machines",
    "Idempotency",
    "Retries",
    "Concurrency",
    "Failure recovery",
  ],
  "cloud & devops": [
    "AWS (ECS Fargate, Lambda, API Gateway, S3, SQS, SNS)",
    "Docker",
    "CloudFormation",
    "GitHub Actions",
    "CI/CD",
    "CloudWatch",
  ],
  frontend: [
    "React",
    "Next.js",
    "Vue",
    "TypeScript",
    "Redux Toolkit",
    "Zustand",
    "TanStack Query",
  ],
};

const experience = [
  {
    company: "AstraZeneca",
    title: "AI Engineer / FDE (Contract, via Huxley)",
    period: "Oct 2026 – Present",
    location: "Remote",
    bullets: [
      "Own end-to-end engineering of an AI-agent-enabled enterprise planning system, translating business requirements into system design and implementation across data ingestion, CMT refresh and variance analysis, AI-agent alerts and recommendations, and controlled planning-system updates.",
      "Drive delivery from requirements through production, integrating AI-agent logic, data validation, human-in-the-loop approvals, auditability, and governed execution while collaborating with stakeholders on operational fit and reliability.",
    ],
  },
  {
    company: "Eli Lilly",
    title: "Software Engineer",
    period: "Jul 2023 – Jan 2026",
    location: "Bengaluru, Hybrid",
    bullets: [
      "Engineered production LLM and agentic workflows using RAG, embeddings, vector search, and LangGraph, with tool-driven workflows, guardrails, enterprise authorization, evaluation, and reliability/observability considerations.",
      "Built an AWS-based contractual clause risk-analysis pipeline using document ingestion, chunking, embeddings, vector retrieval, and LLM-based assessment.",
      "Owned FastAPI backend services end to end, from API design and data modeling to deployment and monitoring, supporting enterprise products.",
      "Designed concurrency-safe event-driven workflows with SNS/SQS, reasoning about request isolation, stateless workers, retries, backpressure, and failure handling.",
      "Scaled PostgreSQL batch processing for large datasets using cursor-based pagination and bounded batches to publish events for asynchronous downstream processing.",
      "Diagnosed production timeouts, partial failures, and inconsistent data using logs and metrics; deployed Dockerized services on AWS ECS Fargate, Lambda (Python/Node.js), API Gateway, S3, and SQS with GitHub Actions CI/CD and CloudWatch.",
      "Built React/Vue dashboards, multi-step forms, and graph/flow-based interfaces for REST, asynchronous, and AI-driven workflows, reducing end-to-end load times by approximately 25–30%.",
    ],
  },
];

const featuredSystems = [
  {
    name: "Distributed Workflow Orchestration Engine",
    description:
      "Built a distributed workflow orchestration engine using FastAPI and PostgreSQL for reliable execution of long-running processes, with atomic step claiming for concurrency-safe multi-worker processing, durable state-machine transitions for crash recovery, idempotent execution with retry tracking and exponential backoff, and horizontal scaling via stateless workers coordinated through shared database state.",
    stack: "FastAPI, PostgreSQL, Docker",
    link: "https://github.com/apoorv-x12/workflow-engine",
  },
  {
    name: "Multi-Tenant Project Manager",
    description:
      "A multi-tenant project management system with a Django backend, PostgreSQL, and a typed React frontend. Focused on multi-tenancy, role-based access, and clean API design.",
    stack: "Django, PostgreSQL, GraphQL APIs, React (TypeScript)",
    link: "https://github.com/apoorv-x12/muti-tenant-project-manager",
  },
];

const systemInterfaces = [
  {
    name: "CalcHub",
    description:
      "A growing library of free online calculators covering math, geometry, and everyday calculations. Built for instant, accurate, privacy-friendly results with all calculations running entirely in the browser.",
    stack: "Web App, Client-side calculations",
    link: "https://calchubai.com",
  },
  {
    name: "npm-stats-viz",
    description:
      "Visualizes npm package download trends over time with interactive graphs and bar chart comparisons across packages.",
    stack: "React, TypeScript, Charts",
    link: "https://apoorv-x12.github.io/npm-stats-viz/",
  },
  {
    name: "Flower Shop Next",
    description:
      "A modern and responsive frontend built with Next.js for a local flower shop.",
    stack: "Next.js, JavaScript, GitHub Actions",
    link: "https://apoorv-x12.github.io/flower-shop-next/",
  },
  {
    name: "Terminal Portfolio",
    description:
      "Interactive terminal-style portfolio built with Next.js and TypeScript.",
    stack: "Next.js, State-driven UI",
    link: "https://apoorv-x12.github.io/portfolio/",
  },
  {
    name: "Blossom Hug",
    description:
      "A digital storefront for a local small business specializing in handcrafted, pipe-cleaner based flowers.",
    stack: "Web App, E-commerce",
    link: "https://flower-shop-next.vercel.app/",
  },
];

const commandList: Array<{ key: Command; label: string }> = [
  { key: "all", label: "overview" },
  { key: "help", label: "how it works" },
  { key: "about", label: "about me" },
  { key: "experience", label: "experience" },
  { key: "skills", label: "skills" },
  { key: "projects", label: "projects" },
  { key: "contact", label: "contact" },
  { key: "clear", label: "reset" },
];

export default function Home() {
  const [history, setHistory] = useState<HistoryEntry[]>([{ id: 1, command: "all" }]);
  const [nextId, setNextId] = useState(2);
  const [hasInteracted, setHasInteracted] = useState(false);
  const outputContainerRef = useRef<HTMLDivElement | null>(null);
  const latestCommandLineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = outputContainerRef.current;
    const latestCommandLine = latestCommandLineRef.current;
    if (!container || !latestCommandLine) {
      return;
    }

    const containerRect = container.getBoundingClientRect();
    const entryRect = latestCommandLine.getBoundingClientRect();
    const scrollTarget = container.scrollTop + (entryRect.top - containerRect.top) - 16;

    container.scrollTo({
      top: Math.max(0, scrollTarget),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }, [history]);

  const runCommand = (command: Command) => {
    setHasInteracted(true);

    if (command === "clear") {
      setHistory(() => {
        const currentId = nextId;
        setNextId((value) => value + 1);
        return [{ id: currentId, command: "all" }];
      });
      return;
    }

    setHistory((current) => {
      const currentId = nextId;
      setNextId((value) => value + 1);
      return [...current, { id: currentId, command }];
    });
  };

  const renderOutput = (command: Exclude<Command, "clear">) => {
    if (command === "all") {
      return (
        <section className="space-y-4 rounded-xl border border-cyan-300/20 bg-cyan-500/5 p-4 text-cyan-50">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-cyan-200/80">Professional Snapshot</p>
            <h2 className="text-xl text-cyan-100 sm:text-2xl">Apoorv Shrivastava — AI Engineer</h2>
            <p className="mt-1 text-sm text-slate-200">
              AI Engineer with strong backend and full-stack depth, building production AI-enabled and distributed systems
              with Python, FastAPI, PostgreSQL, and AWS. Hands-on across RAG, Document AI, agentic workflows, retrieval,
              evaluation, and observability.
            </p>
          </div>

          <div className="grid gap-2 rounded-lg border border-white/10 bg-white/[0.03] p-3 text-sm text-slate-100 sm:grid-cols-2">
            <p><span className="text-cyan-200">Current:</span> AI Engineer / FDE @ AstraZeneca (Contract, Oct 2026–)</p>
            <p><span className="text-cyan-200">Previously:</span> Software Engineer @ Eli Lilly (2023–2026)</p>
            <p><span className="text-cyan-200">Education:</span> B.Tech CSE — VIT (2019-2023, CGPA: 9.18)</p>
            <p><span className="text-cyan-200">Open to:</span> AI Engineer · FDE · Backend / Full Stack · Remote &amp; Contract</p>
            <p><span className="text-cyan-200">Location:</span> India</p>
          </div>

          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.16em] text-cyan-200/80">Selected Projects</p>

            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.12em] text-cyan-300/70">Featured Systems</p>
              {featuredSystems.map((project) => (
                <a
                  key={project.name}
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open project: ${project.name}`}
                  className="block cursor-pointer overflow-hidden rounded-lg border border-white/10 bg-white/[0.03] p-3 transition hover:border-cyan-300/40 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 motion-safe:duration-200 motion-safe:hover:-translate-y-0.5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <h3 className="text-cyan-100 break-words">{project.name}</h3>
                    <span className="text-xs uppercase tracking-[0.12em] text-emerald-200 shrink-0">open ↗</span>
                  </div>
                  <p className="text-sm text-slate-300">{project.description}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.12em] text-slate-400">{project.stack}</p>
                </a>
              ))}
            </div>

            <div className="mt-3 space-y-2">
              <p className="text-xs uppercase tracking-[0.12em] text-cyan-300/70">System Interfaces</p>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {systemInterfaces.map((project) => (
                  <a
                    key={project.name}
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open project: ${project.name}`}
                    className="block cursor-pointer overflow-hidden rounded-lg border border-white/10 bg-white/[0.03] p-2.5 transition hover:border-cyan-300/40 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 motion-safe:duration-200 motion-safe:hover:-translate-y-0.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm text-cyan-100 break-words">{project.name}</h3>
                      <span className="text-[10px] uppercase tracking-[0.12em] text-emerald-200 shrink-0">open ↗</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-300">{project.description}</p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-slate-400">{project.stack}</p>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.16em] text-cyan-200/80">Experience</p>
            <div className="space-y-2 rounded-lg border border-white/10 bg-white/[0.03] p-3 text-sm text-slate-100">
              <p className="text-cyan-100">AI Engineer / FDE @ AstraZeneca <span className="text-slate-400">· Oct 2026 – Present</span></p>
              <p className="text-slate-300">
                Owning end-to-end engineering of an AI-agent-enabled enterprise planning system: data ingestion, variance analysis,
                AI-agent alerts and recommendations, human-in-the-loop approvals, auditability, and governed planning-system updates.
              </p>
              <p className="pt-1 text-cyan-100">Software Engineer @ Eli Lilly <span className="text-slate-400">· Jul 2023 – Jan 2026</span></p>
              <p className="text-slate-300">
                Production LLM and agentic workflows (RAG, embeddings, vector search, LangGraph) with guardrails and evaluation, an AWS
                contractual clause risk-analysis pipeline, end-to-end FastAPI services, concurrency-safe SNS/SQS event-driven workflows,
                large-scale PostgreSQL batch processing, and React/Vue interfaces for async and AI-driven workflows.
              </p>
              <p className="text-sm text-cyan-200">Use the experience command for the full work summary.</p>
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.16em] text-cyan-200/80">Core Skills</p>
            <div className="space-y-2">
              {Object.entries(skills).map(([category, items]) => (
                <div key={category} className="space-y-1.5">
                  <span className="block text-xs uppercase tracking-[0.12em] text-cyan-300/70">{category}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {items.map((s) => (
                      <span key={s} className="rounded-md border border-emerald-300/25 bg-emerald-400/10 px-2 py-0.5 text-xs text-emerald-100 max-w-full break-words">{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-1 rounded-lg border border-indigo-300/25 bg-indigo-400/10 p-3 text-sm text-indigo-100">
            <p>📧 <a href="mailto:apoorvs756@gmail.com" className="break-all underline hover:text-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-200/80">apoorvs756@gmail.com</a></p>
            <p>📄 <a href="https://drive.google.com/file/d/1WayhpEQit8GLjyjcf2MU362Gq0unbDzR/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="break-all underline hover:text-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-200/80">Resume</a></p>
            <p>🐙 <a href="https://github.com/apoorv-x12" target="_blank" rel="noopener noreferrer" className="break-all underline hover:text-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-200/80">github.com/apoorv-x12</a></p>
            <p>💼 <a href="https://www.linkedin.com/in/apoorv-shrivastava-25599596/" target="_blank" rel="noopener noreferrer" className="break-all underline hover:text-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-200/80">linkedin.com/in/apoorv-shrivastava-25599596</a></p>
          </div>

        </section>
      );
    }

    if (command === "help") {
      return (
        <div className="space-y-3 rounded-xl border border-cyan-400/20 bg-cyan-500/5 p-4 text-cyan-100">
          <p>Welcome to Apoorv&apos;s interactive terminal portfolio.</p>
          <p className="text-cyan-200">Click any command chip above to append that section in the terminal output.</p>

          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3 text-sm text-slate-200 space-y-1.5">
            <p><span className="text-cyan-200">overview</span> - Prints the complete profile snapshot (best first command).</p>
            <p><span className="text-cyan-200">how it works</span> - Shows this command guide.</p>
            <p><span className="text-cyan-200">about / experience / skills / projects / contact</span> - Prints only that section.</p>
            <p><span className="text-cyan-200">reset</span> - Clears previous output and starts again with a fresh overview.</p>
          </div>

          <p className="text-cyan-300">Non-obvious behavior: commands stack in history, so use reset when you want a clean screen.</p>
        </div>
      );
    }

    if (command === "about") {
      return (
        <div className="space-y-3 rounded-xl border border-cyan-400/20 bg-cyan-500/5 p-4 text-cyan-50">
          <p className="text-lg text-cyan-200 sm:text-xl">Hi, I&apos;m Apoorv Shrivastava 👋</p>
          <p className="text-sm text-slate-200">
            AI Engineer with strong <span className="text-cyan-200">backend and full-stack</span> depth, building production
            LLM, agentic, and distributed systems on cloud-native architectures.
          </p>
          <div className="text-sm text-slate-300 space-y-1">
            <p>📍 India</p>
            <p>🏢 Now: AI Engineer / FDE @ <span className="text-cyan-200">AstraZeneca</span> (Contract, Oct 2026 – Present)</p>
            <p>🏢 Previously: Software Engineer @ <span className="text-cyan-200">Eli Lilly</span> (Jul 2023 – Jan 2026)</p>
            <p>🎓 B.Tech CSE — <span className="text-cyan-200">VIT</span> · CGPA 9.18</p>
          </div>
          <p className="text-sm text-slate-300">
            I&apos;m open to AI Engineer, Forward Deployed Engineer, and Backend / Full Stack roles, especially teams
            building AI-powered products, developer tools, or SaaS platforms.
          </p>
        </div>
      );
    }

    if (command === "experience") {
      return (
        <div className="space-y-4">
          {experience.map((role) => (
            <div key={role.company} className="space-y-3 rounded-xl border border-cyan-400/20 bg-cyan-500/5 p-4 text-cyan-50">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-cyan-300/80">{role.company}</p>
                <p className="text-sm text-cyan-100">{role.title}</p>
                <p className="text-xs text-slate-400">{role.period} · {role.location}</p>
              </div>
              <div className="space-y-2 rounded-lg border border-white/10 bg-white/[0.03] p-3 text-sm text-slate-100">
                {role.bullets.map((item) => (
                  <p key={item} className="text-sm text-slate-200">
                    <span className="mr-2 text-cyan-300">•</span>
                    {item}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (command === "skills") {
      return (
        <div className="space-y-3 rounded-xl border border-cyan-400/20 bg-cyan-500/5 p-4">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category}>
              <p className="mb-1.5 text-xs uppercase tracking-[0.16em] text-cyan-300/80">{category}</p>
              <div className="flex flex-wrap gap-2">
                {items.map((s) => (
                  <span key={s} className="rounded-md border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-sm text-emerald-100 max-w-full break-words">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (command === "projects") {
      return (
        <div className="space-y-3">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.16em] text-cyan-300/80">Featured Systems</p>
            {featuredSystems.map((project) => (
              <a
                key={project.name}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open project: ${project.name}`}
                className="block cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-cyan-300/40 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 motion-safe:duration-200 motion-safe:hover:-translate-y-0.5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <h2 className="text-base text-cyan-200 sm:text-lg break-words">{project.name}</h2>
                  <span className="text-sm text-emerald-200 shrink-0">open ↗</span>
                </div>
                <p className="mt-1 text-sm text-slate-300">{project.description}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.14em] text-slate-400">{project.stack}</p>
              </a>
            ))}
          </div>

          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.16em] text-cyan-300/80">System Interfaces</p>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {systemInterfaces.map((project) => (
                <a
                  key={project.name}
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open project: ${project.name}`}
                  className="block cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] p-3 transition hover:border-cyan-300/40 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 motion-safe:duration-200 motion-safe:hover:-translate-y-0.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-sm text-cyan-200 break-words">{project.name}</h2>
                    <span className="text-[10px] uppercase tracking-[0.12em] text-emerald-200 shrink-0">open ↗</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300">{project.description}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-slate-400">{project.stack}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      );
    }

    return (
      <footer className="space-y-2 rounded-xl border border-indigo-300/20 bg-indigo-400/10 p-4 text-sm text-indigo-100">
        <p>📧 <a href="mailto:apoorvs756@gmail.com" className="break-all underline hover:text-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-200/80">apoorvs756@gmail.com</a></p>
        <p>📄 <a href="https://drive.google.com/file/d/1WayhpEQit8GLjyjcf2MU362Gq0unbDzR/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="break-all underline hover:text-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-200/80">Resume</a></p>
        <p>🐙 <a href="https://github.com/apoorv-x12" target="_blank" rel="noopener noreferrer" className="break-all underline hover:text-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-200/80">github.com/apoorv-x12</a></p>
        <p>💼 <a href="https://www.linkedin.com/in/apoorv-shrivastava-25599596/" target="_blank" rel="noopener noreferrer" className="break-all underline hover:text-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-200/80">linkedin.com/in/apoorv-shrivastava-25599596</a></p>
      </footer>
    );
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-8 sm:px-8">
      <div className="pointer-events-none absolute -left-32 top-10 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-12 h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl" />

      <section className="terminal-shell w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 shadow-[0_24px_100px_rgba(0,0,0,0.55)]">
        <header className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#0a1118] px-4 py-3">
          <div className="hidden sm:flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          </div>
          <p className="text-xs tracking-[0.1em] text-cyan-200/80 truncate">APOORV-X12@PORTFOLIO: ~</p>
          <span className="text-xs text-slate-400 shrink-0">zsh</span>
        </header>

        <div className="border-b border-white/10 bg-[#051019] px-4 py-3 sm:px-8">
          <p className="mb-1 text-xs uppercase tracking-[0.2em] text-slate-400">Click To Run Commands</p>
          <p className="mb-2 flex flex-wrap items-center gap-1.5 text-xs text-cyan-200/85">
            <span>Click</span>
            <span className="rounded border border-cyan-300/30 bg-cyan-500/10 px-1.5 py-0.5 text-cyan-100">how it works</span>
            <span>to learn each command.</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {commandList.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => runCommand(item.key)}
                style={
                  !hasInteracted && item.key === "help"
                    ? { animation: "chip-bright-pulse 1.25s ease-in-out infinite", willChange: "background-color, border-color, box-shadow" }
                    : undefined
                }
                className="cursor-pointer rounded-md border border-cyan-300/30 bg-cyan-500/10 px-3 py-1.5 text-xs text-cyan-100 transition hover:border-cyan-200/60 hover:bg-cyan-400/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#051019] sm:text-sm"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div ref={outputContainerRef} className="max-h-[62vh] space-y-5 overflow-y-auto bg-[#02060a]/95 p-5 text-sm leading-7 text-[#d3f7ff] sm:p-8 sm:text-base">
          {history.length === 0 ? (
            <p className="text-slate-400">Terminal reset. Click overview for the full profile or run any command.</p>
          ) : null}

          {history.map((entry, index) => (
            <div key={entry.id} className="animate-fade-up space-y-3" style={{ animationDelay: `${Math.min(index * 70, 280)}ms` }}>
              <div
                ref={entry.id === history[history.length - 1]?.id ? latestCommandLineRef : null}
                className="terminal-line"
              >
                <span className="text-emerald-300">visitor</span>
                <span className="text-slate-500">@</span>
                <span className="text-cyan-300">terminalfolio</span>
                <span className="text-slate-400">:</span>
                <span className="text-violet-300">~</span>
                <span className="ml-2 text-amber-200">
                  {commandList.find((item) => item.key === entry.command)?.label ?? entry.command}
                </span>
              </div>

              {renderOutput(entry.command)}
            </div>
          ))}

          <div className="terminal-line">
            <span className="text-emerald-300">visitor</span>
            <span className="text-slate-500">@</span>
            <span className="text-cyan-300">terminalfolio</span>
            <span className="text-slate-400">:</span>
            <span className="text-violet-300">~</span>
            <span className="ml-2 text-amber-200">_</span>
            <span className="terminal-cursor ml-1 inline-block h-5 w-2 bg-emerald-300 align-middle" />
          </div>
        </div>
      </section>
    </main>
  );
}
