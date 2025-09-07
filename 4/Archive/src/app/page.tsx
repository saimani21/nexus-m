'use client';
import React from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  GitBranch,
  ShieldCheck,
  Workflow,
  Database,
  LineChart,
  Building2,
  Zap,
  Rocket,
  Boxes,
  BookOpen,
  Cloud,
  ArrowRight,
  Sparkles,
  Layers,
  FlaskConical,
  GitBranch as Branch,
} from "lucide-react";

// Animation presets
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: 0.1 * i, duration: 0.6 } }),
};

// Shared card styling
const glowBorder =
  "relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.03] shadow-[0_0_0_1px_rgba(255,255,255,0.05)]";

/**
 * Interactive carousel explaining Nexus architecture layers.
 */
function LayerCarousel() {
  const cards = [
    { key: "ingestion", title: "Data Ingestion", short: "Securely connect and ingest at scale.", details: ["Pre‑built connectors for lakes, DBs, APIs, files","Batch & streaming ingestion with schema hints","Policy‑aware ETL and PII redaction"], icon: Database },
    { key: "graph", title: "Quality LLM‑Based Graph DB Creation", short: "LLM‑assisted knowledge graph construction.", details: ["Ontology definition & entity/relationship extraction","Human‑in‑the‑loop validation workflow","Grounded context for retrieval and reasoning"], icon: GitBranch },
    { key: "embedding", title: "Embedding Layer", short: "High‑quality embeddings for retrieval.", details: ["Multi‑model embedding support & re‑indexing","Domain‑specific chunking & hybrid search","Drift monitoring and refresh policies"], icon: Boxes },
    { key: "vllm", title: "vLLM Serving", short: "Low‑latency, cost‑efficient inference.", details: ["Optimized batching, caching, routing","Bring‑your‑own models or Nexus‑optimized","Autoscale & failover with observability"], icon: Cpu },
    { key: "mcp", title: "MCP Tooling & Agent Classifier", short: "Selects the right agent from natural language.", details: ["Natural‑language intent classification","Tool/agent selection with guardrails","Unified connectors & SDK for actions"], icon: Workflow },
    { key: "finops", title: "FinOps Dashboard", short: "Spend, latency, and usage in one place.", details: ["Budgets, alerts, and anomaly detection","Per‑team and per‑agent breakdowns","Recommendations for routing & model choice"], icon: LineChart },
  ];
  const [active, setActive] = React.useState(0);
  return (
    <div className="mt-10">
      <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory">
        {cards.map((c, i) => (
          <motion.button key={c.key} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.99 }} onClick={() => setActive(i)} className={`${glowBorder} shrink-0 snap-start w-[260px] p-5 text-left transition border-2 ${active === i ? "border-cyan-400/60" : "border-white/10"}`} aria-pressed={active === i}>
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/5">
              <c.icon className="h-5 w-5 text-cyan-300" />
            </div>
            <div className="font-medium">{c.title}</div>
            <div className="mt-1 text-sm text-white/70">{c.short}</div>
          </motion.button>
        ))}
      </div>
      <motion.div key={cards[active].key} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="mt-6 grid gap-6 md:grid-cols-3">
        <div className={`${glowBorder} p-6 md:col-span-2`}>
          <h3 className="text-xl font-semibold">{cards[active].title}</h3>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            {cards[active].details.map((d) => (
              <li key={d} className="flex gap-2"><ArrowRight className="mt-0.5 h-4 w-4 text-cyan-300" /> {d}</li>
            ))}
          </ul>
        </div>
        {/* <div className={`${glowBorder} p-6`}>
          <h4 className="font-medium">How it fits</h4>
          <p className="mt-2 text-sm text-white/70">Each layer is modular. Use them independently or as a pipeline: Ingestion → Graph Creation → Embeddings → vLLM Serving → MCP Agent Selection → FinOps Observability.</p>
        </div> */}
      </motion.div>
    </div>
  );
}

export default function NexusLanding() {
  return (
    <main className="min-h-screen bg-[#0b1020] text-white selection:bg-cyan-300/40">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-[#0b1020]/60 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-cyan-400 to-violet-400 grid place-items-center shadow-lg shadow-cyan-500/20">
              <Branch className="h-5 w-5" />
            </div>
            <span className="font-semibold tracking-tight">Nexus <span className="text-cyan-300">AI</span></span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-white/70">
            <a href="#solutions" className="hover:text-white">Solutions</a>
            <a href="#platform" className="hover:text-white">Platform</a>
            <a href="#layers" className="hover:text-white">Architecture</a>
            <a href="#mcp" className="hover:text-white">MCP</a>
            <a href="#integrate" className="hover:text-white">Integrate</a>
            <a href="#security" className="hover:text-white">Security</a>
            <a href="#pricing" className="hover:text-white">Pricing</a>
          </nav>
          <div className="flex items-center gap-3">
            <a className="text-sm text-white/70 hover:text-white" href="#login">Login</a>
            <a href="#demo" className="inline-flex items-center gap-2 rounded-xl bg-cyan-400/90 px-4 py-2 text-sm font-medium text-[#0b1020] hover:bg-cyan-300 transition">Book a Demo <ArrowRight className="h-4 w-4" /></a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(60%_60%_at_50%_0%,#000_20%,transparent_70%)]">
          <div className="absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
          <div className="absolute -top-10 left-1/3 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-violet-500/20 blur-3xl" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-20">
          <motion.div initial="hidden" animate="show" variants={fadeUp} className="mx-auto max-w-3xl text-center">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
              <ShieldCheck className="h-3.5 w-3.5" /> Deploy on your cloud • AWS • Azure • GCP
            </p>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">The <span className="text-cyan-300">Enterprise AI Utility Layer</span></h1>
            <p className="mt-5 text-lg text-white/75">Adopt AI fast—without infra headaches. Ingest data, compose agentic workflows, and operate them at scale. Save cost with Nexus‑optimized LLM & VLLM serving.</p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href="#demo" className="rounded-xl bg-white text-[#0b1020] px-5 py-3 font-medium hover:bg-white/90 transition">Book a Demo</a>
              <a href="#workspace" className="rounded-xl border border-white/15 px-5 py-3 font-medium text-white/90 hover:bg-white/5 transition">See the Workspace</a>
            </div>
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[{ icon: Database, label: "Input" }, { icon: BookOpen, label: "Ontology" }, { icon: Cpu, label: "LLM/VLLM" }, { icon: Boxes, label: "Outputs" }].map((item, i) => (
                <motion.div key={item.label} custom={i + 1} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className={`${glowBorder} px-4 py-3 text-center`}>
                  <div className="mx-auto mb-2 h-9 w-9 grid place-items-center rounded-xl bg-white/5"><item.icon className="h-5 w-5 text-cyan-300" /></div>
                  <div className="text-sm text-white/80">{item.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Architecture Layers */}
      <section id="layers" className="py-16 bg-gradient-to-b from-white/5 to-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-semibold tracking-tight">Nexus Architecture Layers</h2>
          <p className="mt-3 text-center text-white/70 max-w-3xl mx-auto">A unified fabric that turns raw data into governed, cost‑efficient, production agents. Explore each layer below.</p>
          <LayerCarousel />
        </div>
      </section>

      {/* Three Pillars */}
      <section id="platform" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.h2 initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="text-center text-3xl font-semibold tracking-tight">Integrate • Operate • Compose</motion.h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { title: "Integrate the Right Tools", desc: "Ontology Crawler, connectors, and ingestion pipelines build a knowledge fabric for grounded responses.", icon: BookOpen },
              { title: "Operate at Scale", desc: "Governance, access control, observability, auto‑scaling & failover with FinOps guardrails.", icon: ShieldCheck },
              { title: "Compose End‑to‑End", desc: "Visual Workspace and SDK to design agents, publish secure APIs, and automate outputs.", icon: Workflow },
            ].map((card, i) => (
              <motion.div key={card.title} custom={i} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className={`${glowBorder} p-6`}>
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/5"><card.icon className="h-5 w-5 text-cyan-300" /></div>
                <h3 className="text-lg font-medium">{card.title}</h3>
                <p className="mt-2 text-sm text-white/70">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5‑Step Journey */}
      <section className="py-16 bg-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-semibold tracking-tight">From Data to Deployed Agents in 5 Steps</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-5">
            {[
              { title: "Connect", desc: "Securely connect data & tools.", icon: Cloud },
              { title: "Structure", desc: "Run the Ontology Crawler.", icon: GitBranch },
              { title: "Compose", desc: "Design visually in Workspace.", icon: Workflow },
              { title: "Govern", desc: "Access policies & guardrails.", icon: ShieldCheck },
              { title: "Deploy & Monitor", desc: "APIs + FinOps observability.", icon: LineChart },
            ].map((s, i) => (
              <motion.div key={s.title} custom={i} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className={`${glowBorder} p-5 text-center`}>
                <div className="mx-auto mb-2 h-9 w-9 grid place-items-center rounded-xl bg-white/5"><s.icon className="h-5 w-5 text-cyan-300" /></div>
                <h4 className="font-medium">{s.title}</h4>
                <p className="mt-1 text-sm text-white/70">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Workspace Showcase */}
      <section id="workspace" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 items-center">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className={`${glowBorder} p-6`}>
              <h3 className="text-xl font-semibold">Compose in the Nexus Workspace</h3>
              <p className="mt-2 text-sm text-white/70">Select Input → Ontology → Model (LLM/VLLM) → Agent → Output (email, PDF, Teams, webhooks). Evaluate, version, and publish secure routes.</p>
              <ul className="mt-4 space-y-2 text-sm text-white/80">
                <li className="flex items-start gap-2"><Workflow className="mt-0.5 h-4 w-4 text-cyan-300" /> Visual builder with branching & evaluations.</li>
                <li className="flex items-start gap-2"><Cpu className="mt-0.5 h-4 w-4 text-cyan-300" /> Model‑agnostic serving with autoscale.</li>
                <li className="flex items-start gap-2"><ShieldCheck className="mt-0.5 h-4 w-4 text-cyan-300" /> Role‑based access, audit logs, guardrails.</li>
              </ul>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className={`${glowBorder} p-3`}>
              <img src="/workspace-mock.png" alt="Nexus Workspace" className="rounded-xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* MCP Example Section */}
      <section id="mcp" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-8 md:grid-cols-2 items-start">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Intelligent Tool Classifier & Orchestrator</h2>
            <p className="mt-3 text-white/70">The intelligent tool classifier that understands user intent and invokes the most relevant tool or service for any query.</p>
            <ul className="mt-6 space-y-4 text-sm text-white/80">
              <li className="flex gap-3"><Sparkles className="h-5 w-5 text-cyan-300" /> <div><strong>Intelligent Tool Classification</strong><br/>Automatically determines the right tool/service from user intent, reducing manual steps.</div></li>
              <li className="flex gap-3"><Workflow className="h-5 w-5 text-cyan-300" /> <div><strong>Automated Workflow Orchestration</strong><br/>Routes queries to tools, streamlining response times.</div></li>
              <li className="flex gap-3"><Layers className="h-5 w-5 text-cyan-300" /> <div><strong>Scalable Foundation</strong><br/>Built‑in error handling and optimization for enterprise scale.</div></li>
            </ul>
          </div>
          <div className={`${glowBorder} p-6`}>
            <h3 className="text-lg font-medium mb-4">MCP in Action</h3>
            <div className="space-y-4 text-sm">
              <div className="rounded-lg bg-white/5 p-3"><span className="text-cyan-300 font-semibold">Query:</span> "Label risk for transaction #12345"<br/><span className="text-xs text-white/60">→ Routes to Knowledge Graph (Graph DB) tool</span></div>
              <div className="rounded-lg bg-white/5 p-3"><span className="text-cyan-300 font-semibold">Query:</span> "Hi, how are you?"<br/><span className="text-xs text-white/60">→ Identifies as conversational, prevents unnecessary tool calls</span></div>
              <div className="rounded-lg bg-white/5 p-3"><span className="text-cyan-300 font-semibold">Query:</span> "Generate fraud detection report for Q4"<br/><span className="text-xs text-white/60">→ Orchestrates multiple tools: Data + Analytics + Report Generation</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Marketplace & SDK */}
      <section id="solutions" className="py-16 bg-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-semibold tracking-tight">Agents Marketplace & SDK</h2>
          <p className="mt-3 text-center text-white/70 max-w-3xl mx-auto">Start with proven templates, customize with the Nexus SDK, and publish secure endpoints instantly.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { title: "Fraud Investigation", desc: "Anomaly detection and case packets.", icon: ShieldCheck },
              { title: "FinOps Co‑Pilot", desc: "Forecast, quotas, and routing.", icon: LineChart },
              { title: "Knowledge Fabric", desc: "Org‑wide RAG over ontology.", icon: BookOpen },
            ].map((c, i) => (
              <motion.div key={c.title} custom={i} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className={`${glowBorder} p-6`}>
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/5"><c.icon className="h-5 w-5 text-cyan-300" /></div>
                <h3 className="text-lg font-medium">{c.title}</h3>
                <p className="mt-2 text-sm text-white/70">{c.desc}</p>
                <button className="mt-4 inline-flex items-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-xs hover:bg-white/5">View Template <ArrowRight className="h-3.5 w-3.5" /></button>
              </motion.div>
            ))}
          </div>

          {/* SDK Block */}
          {/* <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className={`${glowBorder} p-6`}>
              <h3 className="text-lg font-medium">Nexus SDK (OpenAI‑Compatible)</h3>
              <pre className="mt-4 rounded-xl bg-black/60 p-4 text-sm leading-6 text-white/90 overflow-x-auto">{`# Install\npip install nexus-ai-sdk\n\n# Initialize new project\nnexus init my-ai-project\n\n# Start with RAG template\nnexus template rag`}</pre>
            </div>
            <div className={`${glowBorder} p-6`}>
              <h3 className="text-lg font-medium">Auto‑Generated Endpoints</h3>
              <pre className="mt-4 rounded-xl bg-black/60 p-4 text-sm leading-6 text-white/90 overflow-x-auto">{`# OpenAI‑compatible\nPOST /v1/chat/completions\nGET  /docs\n\n# Security\nAuthorization: Bearer nexus_xxx`}</pre>
            </div>
          </div> */}
        </div>
      </section>

      {/* Developer Onboarding — Integrate in Minutes */}
      <section id="integrate" className="py-16 bg-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-semibold tracking-tight">Integrate Nexus in Minutes</h2>
          <p className="mt-3 text-center text-white/70 max-w-3xl mx-auto">SDK scaffolding, OpenAI‑compatible endpoints, and security tokens let teams plug Nexus into existing apps with almost no boilerplate.</p>
          <div className="mt-10 grid gap-8 md:grid-cols-2 items-start">
            <div className={`${glowBorder} p-6`}>
              <h3 className="text-lg font-medium">Nexus SDK Installation</h3>
              <pre className="mt-4 rounded-xl bg-black/60 p-4 text-sm leading-6 text-white/90 overflow-x-auto">{`# Install SDK and dependencies\npip install nexus-ai-sdk\n\n# Initialize new project\nnexus init my-ai-project\n\n# Start with RAG template\nnexus template rag`}</pre>
            </div>
            <div className={`${glowBorder} p-6`}>
              <ul className="space-y-6">
                <li><div className="flex items-start gap-3"><div className="mt-0.5 h-9 w-9 rounded-xl bg-white/5 grid place-items-center"><Cpu className="h-5 w-5 text-cyan-300"/></div><div><h3 className="font-semibold">Automated Scaffolding</h3><p className="text-sm text-white/70">Generates the full project structure and config—no manual setup.</p></div></div></li>
                <li><div className="flex items-start gap-3"><div className="mt-0.5 h-9 w-9 rounded-xl bg-white/5 grid place-items-center"><BookOpen className="h-5 w-5 text-cyan-300"/></div><div><h3 className="font-semibold">Pre‑Built Templates</h3><p className="text-sm text-white/70">Kick off with RAG, fraud detection, and knowledge management templates.</p></div></div></li>
                <li><div className="flex items-start gap-3"><div className="mt-0.5 h-9 w-9 rounded-xl bg-white/5 grid place-items-center"><Workflow className="h-5 w-5 text-cyan-300"/></div><div><h3 className="font-semibold">Seamless Integration</h3><p className="text-sm text-white/70">OpenAI‑compatible endpoints and security tokens plug into existing chats or workflows.</p></div></div></li>
                <li><div className="flex items-start gap-3"><div className="mt-0.5 h-9 w-9 rounded-xl bg-white/5 grid place-items-center"><LineChart className="h-5 w-5 text-cyan-300"/></div><div><h3 className="font-semibold">Lower Technical Overhead</h3><p className="text-sm text-white/70">Less boilerplate and faster deployment reduce the barrier to AI adoption.</p></div></div></li>
              </ul>
            </div>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2 items-start">
            <div className={`${glowBorder} p-6`}>
              <h3 className="text-lg font-medium">Auto‑Generated Endpoints</h3>
              <pre className="mt-4 rounded-xl bg-black/60 p-4 text-sm leading-6 text-white/90 overflow-x-auto">{`# OpenAI Compatible API\nPOST /v1/chat/completions\n\n# OpenAPI Compatible\nGET /docs\n\n# Security Token\nAuthorization: Bearer nexus_xxx`}</pre>
            </div>
            <div className={`${glowBorder} p-6`}>
              <ul className="space-y-6">
                <li><div className="flex items-start gap-3"><div className="mt-0.5 h-9 w-9 rounded-xl bg-white/5 grid place-items-center"><ShieldCheck className="h-5 w-5 text-cyan-300"/></div><div><h3 className="font-semibold">Enterprise‑Grade Security</h3><p className="text-sm text-white/70">RBAC, audit logs, and policy injection ensure safe operations.</p></div></div></li>
                <li><div className="flex items-start gap-3"><div className="mt-0.5 h-9 w-9 rounded-xl bg-white/5 grid place-items-center"><Zap className="h-5 w-5 text-cyan-300"/></div><div><h3 className="font-semibold">Fast Path to Production</h3><p className="text-sm text-white/70">Ship prototypes in hours and graduate to governed, observable services.</p></div></div></li>
                <li><div className="flex items-start gap-3"><div className="mt-0.5 h-9 w-9 rounded-xl bg-white/5 grid place-items-center"><LineChart className="h-5 w-5 text-cyan-300"/></div><div><h3 className="font-semibold">Built‑in FinOps</h3><p className="text-sm text-white/70">Budgeting, anomaly detection, and routing recommendations included.</p></div></div></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FinOps */}
      <section id="finops" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 items-center">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
              <h2 className="text-3xl font-semibold tracking-tight">FinOps Dashboard</h2>
              <p className="mt-3 text-white/70">Track cost, latency, and usage across models, agents, and teams. Set budgets and alerts, and route requests for optimal spend.</p>
              <ul className="mt-4 space-y-2 text-sm text-white/80">
                <li className="flex items-start gap-2"><LineChart className="mt-0.5 h-4 w-4 text-cyan-300" /> Centralized observability & anomaly detection.</li>
                <li className="flex items-start gap-2"><Zap className="mt-0.5 h-4 w-4 text-cyan-300" /> Autoscale & failover for reliability.</li>
                <li className="flex items-start gap-2"><Building2 className="mt-0.5 h-4 w-4 text-cyan-300" /> Per‑team governance & access control.</li>
              </ul>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className={`${glowBorder} p-3`}>
              <img src="/finops-mock.png" alt="FinOps Dashboard" className="rounded-xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="pricing" className="py-16 bg-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-semibold tracking-tight">From data to deployed agents—in days.</h2>
          <p className="mt-3 text-white/70 max-w-2xl mx-auto">Deploy in your cloud with VPC isolation. Bring your own models or use Nexus‑optimized LLM/VLLM serving for lower cost and latency.</p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <a href="#demo" className="rounded-xl bg-white text-[#0b1020] px-5 py-3 font-medium hover:bg-white/90 transition inline-flex items-center gap-2">Book a Demo <Rocket className="h-4 w-4" /></a>
            <a href="#contact" className="rounded-xl border border-white/15 px-5 py-3 font-medium text-white/90 hover:bg-white/5 transition">Contact Sales</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid gap-8 md:grid-cols-4 text-sm text-white/70">
          <div>
            <div className="flex items-center gap-2 text-white"><div className="h-7 w-7 rounded-lg bg-gradient-to-tr from-cyan-400 to-violet-400 grid place-items-center"><Branch className="h-4 w-4" /></div><span className="font-semibold">Nexus AI</span></div>
            <p className="mt-3">Model & cloud agnostic fabric to ingest data, compose agents, and operate them securely at scale.</p>
          </div>
          <div>
            <h4 className="mb-2 font-medium text-white">Platform</h4>
            <ul className="space-y-2">
              <li><a className="hover:text-white" href="#platform">Overview</a></li>
              <li><a className="hover:text-white" href="#workspace">Workspace</a></li>
              <li><a className="hover:text-white" href="#finops">FinOps</a></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-2 font-medium text-white">Solutions</h4>
            <ul className="space-y-2">
              <li><a className="hover:text-white" href="#solutions">Marketplace</a></li>
              <li><a className="hover:text-white" href="#solutions">Fraud Investigation</a></li>
              <li><a className="hover:text-white" href="#solutions">Knowledge Fabric</a></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-2 font-medium text-white">Company</h4>
            <ul className="space-y-2">
              <li><a className="hover:text-white" href="#mcp">MCP</a></li>
              <li><a className="hover:text-white" href="#integrate">Integrate</a></li>
              <li><a className="hover:text-white" href="#pricing">Pricing</a></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-10 text-center text-xs text-white/50">© {new Date().getFullYear()} Nexus AI. All rights reserved.</div>
      </footer>
    </main>
  );
}
