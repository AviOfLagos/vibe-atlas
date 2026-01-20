# VibeAtlas: The Open Source OS for AI Engineering

![VibeAtlas Banner](https://placehold.co/1200x400/2563eb/ffffff?text=VibeAtlas:+AI+Engineering+OS)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Next.js 16](https://img.shields.io/badge/Next.js-16.1-black)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![AI SDK](https://img.shields.io/badge/Vercel-AI_SDK-gray)](https://sdk.vercel.ai)

**VibeAtlas** is a comprehensive, open-source toolkit for developers building Large Language Model (LLM) applications. We provide the essential utilities that APIs forgot—from accurate token counting to budget alerts and prompt A/B testing.

> "Stop vibe coding. Start engineering."

---

## 🧰 The Tool Suite

We are building 15+ utilities to solve specific AI engineering pain points.

| Category | Tool | Status | Description |
|----------|------|--------|-------------|
| **Development** | [**Token Calculator**](./components/Tools/TokenCalculator.tsx) | ✅ **Active** | Real-time cost estimator for GPT-4o, Claude 3.5, Gemini. Includes Budget Alerts & Chat Mode. |
| **Development** | [**Prompt A/B Tester**](./lib/toolsData.ts) | 🚧 Planned | Side-by-side prompt comparison tool. A lighter `promptfoo` alternative. |
| **Debugging** | [**Response Debugger**](./lib/toolsData.ts) | 🚧 Planned | Paste AI output to identify hallucinations and logic loops. |
| **Data** | [**Structured Validator**](./lib/toolsData.ts) | 🚧 Planned | Verify JSON/XML outputs against your schema. |
| **Monitoring** | [**Latency Tracker**](./lib/toolsData.ts) | 🚧 Planned | Real-time API latency benchmarks for OpenAI/Anthropic. |

👉 **[Explore the full Roadmap](./lib/toolsData.ts)**

---

## 🚀 Why Use VibeAtlas?

### For Solo Developers
*   **No monthly fees**: Why pay $20/mo for a token counter? Run it locally.
*   **Privacy first**: All active tools run **client-side**. Your prompts never leave your browser unless you explicitly use an API feature.
*   **Fast**: Built on Next.js 16 and Turbopack.

### For Teams
*   **Budgeting**: Set project limits in the Token Calculator to prevent billing shock.
*   **Standardization**: Generate PRDs, ADRs, and Coding Standards using our [Wizard](./components/Wizard/WizardModal.tsx) to keep your team aligned.

---

## 🛠️ Tech Stack

*   **Framework**: Next.js 16.1 (App Router)
*   **Language**: TypeScript 5
*   **Styling**: Tailwind CSS 4.0
*   **AI Integration**: Vercel AI SDK + Google Gemini
*   **State**: TanStack Query v5

---

## 🤝 Contributing

We welcome contributions from everyone—including **Vibecoders** (developers using AI assistants).

If you have a script or tool that helps your AI workflow, **we want it in VibeAtlas**.

1.  Read our [**CONTRIBUTING.md**](./CONTRIBUTING.md) guide.
2.  Add your tool metadata to `lib/toolsData.ts`.
3.  Build your UI component.
4.  Open a PR!

### "I code with Claude/Cursor. Can I contribute?"
**YES.** We care about *utility*, not just code aesthetic. If it works and solves a problem, send it in. We just ask for:
*   Type safety (no `any` if possible).
*   Cleanliness (remove `console.log`).

---

## 📦 quick Start

```bash
# 1. Clone the repo
git clone https://github.com/avi-of-lagos/vibe-atlas.git

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev
```

Visit `http://localhost:3000` to see the hub.

---

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Built with ❤️ by the <a href="https://github.com/avi-of-lagos">AviOfLagos</a> team.
</p>
