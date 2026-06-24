# Autonomous Tech Blogger Agent

An autonomous AI agent built with **Vercel Eve** and **Next.js** that monitors GitHub repositories, processes code diffs, generates technical blog post drafts, and requests manual human intervention before publication.

This repository serves as a practical demonstration of Eve's filesystem-first architecture, durable execution workflows, and native human-in-the-loop capabilities.

---

## Key Features

- **Filesystem-First Tools:** Agent capabilities are defined natively inside the `agent/tools/` directory with clean Zod schema validation.
- **Durable Workflows:** Long-running evaluation tasks and state contexts survive system restarts or deployment updates seamlessly.
- **Human-in-the-Loop Gating:** Mission-critical tools (like final publishing) are explicitly halted until a user interacts with the UI.
- **Structured Instruction Contracts:** Agent roles, workflows, and guardrails are completely separated and driven by vanilla Markdown (`instructions.md`).

---

## Project Architecture

```text
├── agent/
│   ├── agent.ts                 # Model configuration (GPT-4o)
│   ├── instructions.md          # System prompts, constraints, and workflows
│   └── tools/
│       ├── github_fetcher.ts    # Extracts raw commit diffs via GitHub API
│       └── publisher.ts         # Gated target delivery tool (Requires Approval)
├── app/                         # Next.js built-in Chat & Stream tracing interface
├── package.json
└── .env.local.example
