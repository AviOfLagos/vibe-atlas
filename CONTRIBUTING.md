# Contributing to VibeAtlas

👋 **Welcome, Vibecoder!**

VibeAtlas is the Open Source OS for AI Engineering, and we believe the best tools are built by valid use-cases, not just "perfect" code. Whether you're a senior engineer or a Junior AI-native developer using Claude/Cursor😅, your tools belong here.

Avi:
## 🚀 "I built a cool tool. How do I add it?"

Atlas:
We've designed VibeAtlas to be modular. Adding a tool typically takes **less than 15 minutes**.

### The 3-Step Process

1.  **Register your tool** in `lib/toolsData.ts`.
    *   Add a new entry to the `toolsData` array.
    *   Fill in the SEO metadata (this auto-generates your Landing Page!).
    *   Set `status: 'coming_soon'` if you haven't built the UI yet, or `'active'` if ready.

2.  **Build your UI** (if active).
    *   Create `components/Tools/MyNewTool.tsx`.
    *   We use Tailwind CSS and Lucide React icons.
    *   *Tip: Ask Claude to "Create a clean UI for [Your Tool] matching VibeAtlas style".*

3.  **Submit a Pull Request**.
    *   Link your component in `app/tools/[slug]/page.tsx` (optional cost-optimization: we use dynamic routing, so usually no router changes needed unless it's complex).

## 🤖 For AI-Assisted Developers (Vibecoders)

We embrace AI-generated code. However, we ask for:
*   **Type Safety**: No `any` types if possible.
*   **Cleanliness**: Remove unused variables and console logs.
*   **Verification**: Test that it actually solves the problem you claim.

## 💡 Ideas for Contribution

Not sure what to build? Check our [Roadmap](./README.md#roadmap) or pick one of these:
*   **Prompt Version Diff Viewer**: A Git-style diff for text prompts.
*   **RAG Context Visualizer**: A bar chart showing token usage by document chunk.
*   **Embeddings Cost Estimator**: Calculate vector DB costs.

## 📦 Tech Stack
*   **Framework**: Next.js 16 (App Router)
*   **Styling**: Tailwind CSS
*   **Icons**: Lucide React
*   **AI SDK**: Vercel AI SDK

Let's build the future of AI Engineering together.
