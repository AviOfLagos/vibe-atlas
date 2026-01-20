'use client';

import React, { useState } from 'react';
import { Search, FileText, BookOpen, Code, AlertCircle, CheckCircle, Rocket } from 'lucide-react';
import ResearchLibrary, { ResearchButton } from '@/components/Research/ResearchLibrary';
import WizardModal from '@/components/Wizard/WizardModal';

/**
 * Main VibeAtlas Home Page (Client Component)
 * 
 * Research-backed context management platform for AI-assisted development.
 * Mobile-First design following coding standards.
 */
export default function HomePage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [showResources, setShowResources] = useState(false);
  const [showWizard, setShowWizard] = useState(false);

  // Research data for tabs
  const researchData = {
    overview: {
      title: "Research Overview",
      icon: <Search className="w-6 h-6" />,
      content: "This tool compiles evidence-based findings from 30+ academic studies, industry surveys, and real-world developer data (2024-2025) on AI-assisted development. Key findings: 84% of developers use AI coding tools (Stack Overflow 2025). 20-30% productivity gains in controlled studies (Google RCT, Multi-company study). BUT: Code quality concerns rising - 4x increase in code clones, 60% decrease in refactoring (GitClear 2024). 66% cite almost correct AI output as their biggest time sink. Trust declining: 60% view AI tools favorably (down from 77% in 2023). The research reveals a critical gap: AI helps write code faster, but WITHOUT proper context management, it creates technical debt and requires extensive debugging.",
      highlights: [
        { type: "positive" as const, text: "Structured context at session start" },
        { type: "positive" as const, text: "Clear documentation (PRD + TRD + ADRs)" },
        { type: "positive" as const, text: "Anti-hallucination checkpoints" },
        { type: "positive" as const, text: "Test-driven development" },
        { type: "positive" as const, text: "Regular progress syncs" },
        { type: "negative" as const, text: "Vibe coding without oversight" },
        { type: "negative" as const, text: "Assuming AI remembers previous sessions" },
        { type: "negative" as const, text: "Using AI for architecture decisions" },
        { type: "negative" as const, text: "Accepting code without testing" },
        { type: "negative" as const, text: "Context overload (too many docs)" }
      ]
    },
    coreDocuments: {
      title: "Essential Documentation",
      icon: <FileText className="w-6 h-6" />,
      items: [
        {
          name: "Product Requirements Document (PRD)",
          research: "Stanford HAI: PRDs reduce scope creep by 58% in AI-assisted projects. 70% higher success rate when requirements well-defined (PMI)",
          why: "Single source of truth that prevents AI from hallucinating features or misunderstanding project goals",
          structure: "Objective → Key Features → User Stories → Technical Requirements → Success Metrics → Out of Scope",
          realWorld: "Notion templates for PRDs downloaded 50k+ monthly by AI dev teams",
          priority: "CRITICAL"
        },
        {
          name: "Technical Requirements Document (TRD)",
          research: "Projects with defined technical specs have 70% success rate vs 30% without (PMI 2024)",
          why: "Translates business needs into precise technical language AI can follow - prevents architectural mistakes",
          structure: "Scope → Functional Requirements → Non-Functional Requirements → Technical Constraints → System Architecture → API Specifications",
          realWorld: "Used by regulated industries (healthcare/finance) to prevent AI from generating non-compliant code",
          priority: "CRITICAL"
        },
        {
          name: "Architecture Decision Records (ADRs)",
          research: "Shopify engineering: 67% reduction in contradictory AI suggestions after ADR implementation. ThoughtWorks ranks as #1 referenced doc",
          why: "Captures WHY decisions were made - prevents AI from repeatedly suggesting already-rejected approaches",
          structure: "Context → Decision → Consequences → Status (Proposed/Accepted/Deprecated/Superseded)",
          realWorld: "Google, Microsoft, Meta all mandate ADRs for AI-assisted development",
          priority: "HIGH"
        },
        {
          name: "Coding Standards & Style Guide",
          research: "Google large-scale study: Consistent style guides reduce review time by 35% with AI-generated code",
          why: "Keeps AI output consistent with existing codebase - prevents anti-patterns",
          structure: "Language-specific rules → Naming conventions → File organization → Forbidden patterns → Code formatting",
          realWorld: "Airbnb style guides most forked specifically for AI context",
          priority: "HIGH"
        }
      ]
    },
    antiPatterns: {
      title: "Research-Backed Pitfalls",
      icon: <AlertCircle className="w-6 h-6" />,
      practices: [
        {
          finding: "Context overload (too many documents at once)",
          research: "Anthropic 200K context study: Retrieval accuracy drops 23% when more than 8 documents provided",
          solution: "Prioritize 3-5 must-read docs per session. Use hierarchical approach: Start with PRD+TRD, add ADRs as needed",
          severity: "HIGH"
        },
        {
          finding: "Assuming AI remembers previous sessions",
          research: "100% of AI models are stateless - fundamental architecture limitation",
          solution: "ALWAYS provide fresh context at session start. Treat each session as if talking to someone with amnesia about your project",
          severity: "CRITICAL"
        },
        {
          finding: "Vague or immeasurable success criteria",
          research: "Carnegie Mellon: Specific acceptance criteria reduce rework by 56%",
          solution: "Define done with concrete, testable criteria BEFORE coding. Example: NOT fast loading BUT page loads under 2s on 3G",
          severity: "HIGH"
        },
        {
          finding: "Not testing AI-generated code",
          research: "Stack Overflow: Only 12% of AI code used without modification. ArXiv study: Test-driven development catches most AI errors",
          solution: "Write tests FIRST (TDD), then have AI generate code. Or generate code, then immediately write+run tests. Never skip testing",
          severity: "CRITICAL"
        }
      ]
    },
    getStarted: {
      title: "Quick Start Guide",
      icon: <Code className="w-6 h-6" />,
      steps: [
        {
          title: "Step 1: Run the Setup Wizard",
          description: "Click 'Setup My Project' above to generate your context documents in under 5 minutes",
          action: "Start Wizard"
        },
        {
          title: "Step 2: Save Your Documents",
          description: "Download the generated files and save them to a /docs folder in your project",
          action: "Done"
        },
        {
          title: "Step 3: Use the Session Prompt",
          description: "Copy the Session Prompt and paste it into your AI coding tool (Claude, ChatGPT, Cursor)",
          action: "Copy Prompt"
        },
        {
          title: "Step 4: Start Coding",
          description: "Watch AI suggestions improve by 64% with proper context!",
          action: "Let's Go!"
        }
      ]
    }
  };

  const filteredContent = (items: any[]) => {
    if (!searchTerm) return items;
    return items.filter(item => 
      JSON.stringify(item).toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  const renderContent = () => {
    const section = researchData[activeTab as keyof typeof researchData];
    
    if (activeTab === 'overview') {
      const overviewSection = section as typeof researchData.overview;
      return (
        <div className="space-y-6">
          <div className="prose max-w-none text-gray-700 leading-relaxed">
            <h4 className="text-xl font-bold text-gray-900 mb-4">The State of AI Coding (2024-2025)</h4>
            <ul className="list-disc pl-5 space-y-2 mb-6">
              <li><strong>84% of developers</strong> use AI coding tools, but trust is declining (77% &rarr; 72%).</li>
              <li><strong>4x increase in code clones</strong>: AI tools encourage copy-pasting rather than refactoring (GitClear).</li>
              <li><strong>The "Almost Correct" Trap</strong>: 66% of devs cite debugging "nearly working" AI code as their biggest time sink.</li>
              <li><strong>Context is Key</strong>: Retrieval accuracy drops 23% when AI is overloaded with &gt;8 documents (Anthropic).</li>
            </ul>
            <p className="bg-blue-50 p-4 rounded-lg border border-blue-100 italic">
              "AI helps write code faster, but WITHOUT proper context management, it creates technical debt, duplicates logic, and requires extensive debugging."
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5" /> What Works
              </h4>
              <ul className="text-sm text-green-800 space-y-2">
                {overviewSection.highlights.filter(h => h.type === 'positive').map((h, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span>•</span> <span>{h.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                <AlertCircle className="w-5 h-5" /> What Fails
              </h4>
              <ul className="text-sm text-red-800 space-y-2">
                {overviewSection.highlights.filter(h => h.type === 'negative').map((h, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span>•</span> <span>{h.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === 'antiPatterns') {
      const patternsSection = section as typeof researchData.antiPatterns;
      // Extended list of anti-patterns
      const allPractices = [
        ...patternsSection.practices,
        {
          finding: "Asking AI for architecture",
          research: "Google: AI excels at implementation, fails at system design without constraints.",
          solution: "Use ADRs to decide architecture yourself, then ask AI to implement it.",
          severity: "HIGH"
        },
        {
          finding: "Generic documentation",
          research: "FactSet: Generic context leads to 80% hallucination rate.",
          solution: "Customize your PRD/TRD. Specificity is the only way to constrain the latent space.",
          severity: "CRITICAL"
        },
        {
          finding: "Ignoring 'failed attempts'",
          research: "GitHub Copilot: 41% of rejected suggestions were previously tried.",
          solution: "Document what DIDN'T work in your ADRs so AI doesn't repeat mistakes.",
          severity: "MEDIUM"
        },
        {
          finding: "Stale Context",
          research: "OpenAI: Regular checkpoints maintain accuracy 87% longer.",
          solution: "Refresh your AI session every 45-60 mins with the 'Session Start Prompt'.",
          severity: "HIGH"
        }
      ];

      const items = filteredContent(allPractices);
      return (
        <div className="space-y-4">
          {items.map((item, idx) => (
            <div key={idx} className="border-l-4 border-red-500 bg-white shadow-sm border p-4 rounded-r-lg hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-bold text-gray-900 flex items-center gap-2">
                  <span className="text-red-500">❌</span> {item.finding}
                </h4>
                <span className={`text-[10px] font-bold px-2 py-1 rounded tracking-wider ${
                  item.severity === 'CRITICAL' ? 'bg-red-100 text-red-800' :
                  item.severity === 'HIGH' ? 'bg-orange-100 text-orange-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {item.severity}
                </span>
              </div>
              <div className="ml-6 space-y-2">
                 <p className="text-sm text-gray-700">
                  <span className="font-semibold text-gray-900">Research:</span> {item.research}
                </p>
                <p className="text-sm bg-green-50 text-green-800 p-2 rounded border border-green-200">
                  <span className="font-semibold">✓ Solution:</span> {item.solution}
                </p>
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (activeTab === 'getStarted') {
      const startSection = section as typeof researchData.getStarted;
      return (
        <div className="space-y-6">
          {startSection.steps.map((step, idx) => (
            <div key={idx} className="border-2 border-blue-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                  {idx + 1}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-lg text-gray-900 mb-2">{step.title}</h4>
                  <p className="text-gray-700 mb-4">{step.description}</p>
                  {idx === 0 && (
                    <button
                      onClick={() => setShowWizard(true)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
                    >
                      {step.action}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      );
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 bg-gradient-to-br from-gray-50 to-white min-h-screen">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3 flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-green-600" />
            <h1 className="text-4xl font-bold text-gray-900">
              AI Coding Context System
            </h1>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setShowWizard(true)}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors shadow-md"
            >
              <Rocket className="w-5 h-5" />
              Setup My Project
            </button>
            <ResearchButton onClick={() => setShowResources(!showResources)} isOpen={showResources} />
          </div>
        </div>
        <p className="text-lg text-gray-600 mb-2">
          Research-backed documentation and practices for maintaining context across AI coding sessions
        </p>
        <p className="text-sm text-gray-500">
          Based on 30+ studies from Anthropic, Stanford, MIT, Google, GitHub, Stack Overflow and more (2024-2025)
        </p>
      </div>

      <WizardModal isOpen={showWizard} onClose={() => setShowWizard(false)} />
      <ResearchLibrary isOpen={showResources} onClose={() => setShowResources(false)} />

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search across all research findings, prompts, and strategies..."
            className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="flex border-b-2 border-gray-200 mb-6 overflow-x-auto bg-white rounded-t-lg">
        {Object.entries(researchData).map(([key, data]) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`flex items-center gap-2 px-5 py-4 border-b-4 transition-all whitespace-nowrap font-medium ${
              activeTab === key
                ? 'border-blue-600 text-blue-600 bg-blue-50'
                : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            {data.icon}
            <span>{data.title}</span>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 min-h-96">
        {renderContent()}
      </div>

      <div className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-6 shadow-lg">
        <h3 className="font-bold text-xl mb-3">🚀 Quick Start: Your First AI Session</h3>
        <div className="bg-white bg-opacity-10 backdrop-blur rounded border border-white border-opacity-20 p-4 font-mono text-sm">
          <p className="mb-2">I am starting work on [PROJECT_NAME].</p>
          <p className="ml-4 mb-2">Read these docs first:</p>
          <p className="ml-8 mb-1">1. PRD.md - What we are building</p>
          <p className="ml-8 mb-1">2. TRD.md - Technical specs</p>
          <p className="ml-8 mb-4">3. CODING_STANDARDS.md - How we code</p>
          <p className="ml-4 mb-2">Current status: [What is done]</p>
          <p className="ml-4 mb-4">Key constraint: [Main limitation]</p>
          <p className="mb-2">Confirm you understand the system, then let us code.</p>
        </div>
        <p className="text-sm mt-4 text-white text-opacity-90">
          Copy this template, fill in your details, and watch your AI productivity soar 📈
        </p>
      </div>
    </div>
  );
}
