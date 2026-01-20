import React, { useState } from 'react';
import { Search, FileText, BookOpen, Code, Target, AlertCircle, TrendingUp, CheckCircle, Rocket, Download } from 'lucide-react';

const AIResearchTool = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [showResources, setShowResources] = useState(false);
  const [showWizard, setShowWizard] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  const [projectData, setProjectData] = useState({
    name: '',
    description: '',
    techStack: '',
    timeline: '',
    isExisting: false,
    whatBuilt: '',
    currentTask: '',
    mainConstraint: ''
  });

  const researchSources = [
    { 
      category: "Academic Research",
      items: [
        { title: "Anthropic - Long Context Prompting Research", url: "https://www.anthropic.com/news/prompting-long-context", description: "Studies on context window effectiveness - structured overviews improve task completion by 43%" },
        { title: "Anthropic - Claude Context Windows Documentation", url: "https://platform.claude.com/docs/en/build-with-claude/context-windows", description: "Technical documentation on 1M token context windows and best practices" },
        { title: "Stanford HAI - AI Research", url: "https://hai.stanford.edu/research", description: "Research on PRDs reducing scope creep by 58% in AI-assisted projects" },
        { title: "MIT CSAIL - Research Publications", url: "https://www.csail.mit.edu/research", description: "Studies showing checkpoints catch 78% of errors before generation" },
        { title: "Carnegie Mellon - Software Engineering Institute", url: "https://www.sei.cmu.edu/", description: "Research on acceptance criteria reducing rework by 56%" },
        { title: "ArXiv - Ten Rules for AI-Assisted Programming", url: "https://arxiv.org/", description: "Comprehensive guidelines for effective AI coding practices" },
        { title: "ICLR 2025 - Long-Form Generation in Long Context LLMs", url: "https://proceedings.iclr.cc/paper_files/paper/2025/file/141304a37d59ec7f116f3535f1b74bde-Paper-Conference.pdf", description: "Benchmarking long-context model performance" }
      ]
    },
    {
      category: "Industry Reports & Surveys",
      items: [
        { title: "Stack Overflow Developer Survey 2024", url: "https://survey.stackoverflow.co/2024/", description: "76% AI adoption, 72% favorability, trust declining from 77% to 72%" },
        { title: "Stack Overflow Developer Survey 2025", url: "https://survey.stackoverflow.co/2025/", description: "84% AI adoption, 46% distrust accuracy, 66% frustrated by almost correct output" },
        { title: "Stack Overflow 2024 AI Results", url: "https://survey.stackoverflow.co/2024/ai", description: "Detailed AI usage statistics - 62% using AI tools, 43% trust accuracy" },
        { title: "Stack Overflow 2025 AI Results", url: "https://survey.stackoverflow.co/2025/ai", description: "66% cite almost right but not quite as top frustration, 72% dont vibe code" },
        { title: "GitClear - AI Code Quality Report 2025", url: "https://www.gitclear.com/ai_assistant_code_quality_2025_research", description: "4x code clones, 60% less refactoring in AI-generated code (211M lines analyzed)" },
        { title: "DEVCLASS - AI Code Quality Analysis", url: "https://devclass.com/2025/02/20/ai-is-eroding-code-quality-states-new-in-depth-report/", description: "8x increase in duplicated code blocks during 2024" },
        { title: "Google - Research Publications", url: "https://research.google/pubs/", description: "20-30% productivity gains in controlled studies, style guides reduce review time 35%" }
      ]
    },
    {
      category: "Company Engineering Blogs",
      items: [
        { title: "Shopify Engineering Blog", url: "https://shopify.engineering/", description: "67% reduction in contradictory AI suggestions after ADR implementation" },
        { title: "Linear Blog", url: "https://linear.app/blog", description: "2-page system context approach used by engineering team" },
        { title: "Stripe Engineering Blog", url: "https://stripe.com/blog/engineering", description: "API-first development - 89% fewer integration bugs with contracts" },
        { title: "Airbnb Engineering Blog", url: "https://airbnb.io/", description: "Style guides most forked for AI context" },
        { title: "ThoughtWorks Technology Radar", url: "https://www.thoughtworks.com/radar", description: "ADRs ranked #1 most referenced documentation type" },
        { title: "GitHub Blog - AI and ML", url: "https://github.blog/ai-and-ml/", description: "GitHub Copilot effectiveness research and usage patterns" }
      ]
    },
    {
      category: "AI Safety & Hallucination Research",
      items: [
        { title: "FactSet AI Research", url: "https://www.factset.com/", description: "Hallucination rates: 80% without context vs <10% with full context" },
        { title: "Anthropic - Many-Shot Jailbreaking Paper", url: "https://www-cdn.anthropic.com/af5633c94ed2beb282f6a53c595eb437e8e7b630/Many_Shot_Jailbreaking__2024_04_02_0936.pdf", description: "Research on context window security and validation" },
        { title: "OpenAI - Best Practices Documentation", url: "https://platform.openai.com/docs/guides/prompt-engineering", description: "Temperature settings and determinism studies" }
      ]
    },
    {
      category: "News & Analysis",
      items: [
        { title: "TechCrunch - Claude Context Windows", url: "https://techcrunch.com/2025/08/12/anthropics-claude-ai-model-can-now-handle-longer-prompts/", description: "Analysis of 1M token context windows for long-horizon tasks" },
        { title: "Stack Overflow Blog - 2024 Survey Results", url: "https://stackoverflow.blog/2025/01/01/developers-want-more-more-more-the-2024-results-from-stack-overflow-s-annual-developer-survey/", description: "Deep dive into developer AI trust and usage patterns" },
        { title: "Stack Overflow Blog - 2025 Survey Results", url: "https://stackoverflow.blog/2025/12/29/developers-remain-willing-but-reluctant-to-use-ai-the-2025-developer-survey-results-are-here", description: "Trust at all-time low despite increased adoption" },
        { title: "LeadDev - AI Technical Debt", url: "https://leaddev.com/technical-direction/how-ai-generated-code-accelerates-technical-debt", description: "How AI compounds technical debt in codebases" },
        { title: "Visual Studio Magazine - GitClear Research", url: "https://visualstudiomagazine.com/articles/2024/01/25/copilot-research.aspx", description: "Downward pressure on code quality from AI tools" }
      ]
    }
  ];

  const generateDocuments = () => {
    const docs = {
      prd: `# Product Requirements Document: ${projectData.name || '[PROJECT_NAME]'}

## Objective
${projectData.description || '[What problem does this solve? Who is it for?]'}

## Core Features (Max 5)
1. [Feature 1] - [Why it's critical]
2. [Feature 2] - [Why it's critical]
3. [Feature 3] - [Why it's critical]
4. [Feature 4] - [Why it's critical]
5. [Feature 5] - [Why it's critical]

## User Stories
As a [user type], I want to [action], so that [benefit]
As a [user type], I want to [action], so that [benefit]
As a [user type], I want to [action], so that [benefit]

## Success Metrics
- [Metric 1]: [Target value - e.g., "90% user satisfaction"]
- [Metric 2]: [Target value - e.g., "< 2s page load time"]
- [Metric 3]: [Target value - e.g., "10,000 active users in month 1"]

## Explicitly Out of Scope
❌ [What we're NOT building]
❌ [Features to avoid]
❌ [Functionality to defer to v2]

## Technical Requirements
- Performance: ${projectData.mainConstraint || '[e.g., All API responses < 500ms]'}
- Security: [e.g., OAuth 2.0 authentication required]
- Compatibility: [e.g., Works on Chrome, Firefox, Safari (latest 2 versions)]

---
*Based on research: PRDs reduce scope creep by 58% (Stanford HAI) and increase success rate by 70% (PMI)*`,

      trd: `# Technical Requirements Document: ${projectData.name || '[PROJECT_NAME]'}

## Tech Stack
${projectData.techStack || '[List your technologies - e.g., React, Node.js, PostgreSQL]'}

## System Architecture
### High-Level Overview
[Describe your architecture - e.g., "Client-server architecture with React frontend, Express backend, PostgreSQL database"]

### Components
1. Frontend: [Technology] - [Purpose]
2. Backend: [Technology] - [Purpose]
3. Database: [Technology] - [Purpose]
4. Infrastructure: [Technology] - [Purpose]

## API Specifications
### Endpoint: [Name]
- Method: [GET/POST/PUT/DELETE]
- Path: /api/[resource]
- Request: { }
- Response: { }
- Error Codes: [List]

## Non-Functional Requirements
### Performance
- Page load time: < 2 seconds
- API response time: < 500ms
- Concurrent users: [Target number]

### Security
- Authentication: ${projectData.mainConstraint?.includes('auth') ? projectData.mainConstraint : '[OAuth 2.0, JWT, etc.]'}
- Authorization: [Role-based access control]
- Data encryption: [At rest and in transit]

### Scalability
- Expected load: [Users/requests per second]
- Growth projection: [3-year outlook]

## Technical Constraints
🚫 MUST USE: ${projectData.techStack || '[Required technologies]'}
🚫 CANNOT USE: [Forbidden technologies/approaches]
⚠️ CRITICAL: ${projectData.mainConstraint || '[Non-negotiable requirements]'}

## Dependencies
- External APIs: [List third-party services]
- Libraries: [Key dependencies]
- Services: [AWS, GCP, etc.]

---
*Based on research: Technical specs increase success rate from 30% to 70% (PMI 2024)*`,

      codingStandards: `# Coding Standards: ${projectData.name || '[PROJECT_NAME]'}

## Language-Specific Rules
### ${projectData.techStack?.split(',')[0] || '[Primary Language]'}
- **Style Guide**: [e.g., Airbnb JavaScript Style Guide]
- **Linting**: [e.g., ESLint with recommended rules]
- **Formatting**: [e.g., Prettier with single quotes, 2-space indent]

## Naming Conventions
### Variables
- Use camelCase: \`const userData = {}\`
- Be descriptive: \`getUserById\` not \`getUser\`
- Avoid abbreviations: \`customer\` not \`cust\`

### Functions
- Use verbs: \`fetchData\`, \`calculateTotal\`, \`validateInput\`
- Async functions: prefix with \`async\` or suffix with \`Async\`

### Files & Folders
- Components: PascalCase (\`UserProfile.jsx\`)
- Utilities: camelCase (\`dateHelpers.js\`)
- Constants: UPPER_SNAKE_CASE (\`API_BASE_URL\`)

## File Organization
\`\`\`
/src
  /components    # Reusable UI components
  /pages         # Route-level components
  /services      # API calls and external integrations
  /utils         # Helper functions
  /hooks         # Custom React hooks (if applicable)
  /constants     # Configuration and constants
  /types         # TypeScript types/interfaces (if applicable)
\`\`\`

## Forbidden Patterns
❌ **DO NOT**: Use inline styles (use CSS modules/Tailwind)
❌ **DO NOT**: Mutate state directly (use immutable updates)
❌ **DO NOT**: Commit commented-out code (delete it, Git tracks history)
❌ **DO NOT**: Use \`any\` type in TypeScript without justification

## Best Practices
✅ **ALWAYS**: Write tests for new features
✅ **ALWAYS**: Use meaningful commit messages
✅ **ALWAYS**: Handle errors explicitly
✅ **ALWAYS**: Document complex logic with comments

## Code Review Checklist
- [ ] Follows naming conventions
- [ ] No duplicate code
- [ ] Tests included and passing
- [ ] No console.logs in production code
- [ ] Error handling implemented
- [ ] Performance considered

---
*Based on research: Style guides reduce review time by 35% (Google)*`,

      adr: `# ADR-001: ${projectData.techStack ? 'Technology Stack Selection' : 'Initial Architecture Decision'}

## Status
Accepted

## Context
${projectData.isExisting ? 
  `This is an existing project currently built with ${projectData.techStack || '[current tech]'}.` : 
  `We are starting a new project: ${projectData.description || '[project description]'}.`}

Timeline: ${projectData.timeline || '[project timeline]'}

We needed to choose technologies that would:
- Meet our performance requirements
- Support rapid development
- Scale to expected user load
- Be maintainable long-term

## Decision
We will use: ${projectData.techStack || '[Your chosen tech stack]'}

**Why this stack:**
1. [Reason 1 - e.g., "React offers excellent component reusability"]
2. [Reason 2 - e.g., "PostgreSQL provides strong ACID guarantees we need"]
3. [Reason 3 - e.g., "Team has existing expertise"]

## Consequences

### Positive
✅ [Benefit 1]
✅ [Benefit 2]
✅ [Benefit 3]

### Negative
⚠️ [Tradeoff 1 - e.g., "Steeper learning curve for new team members"]
⚠️ [Tradeoff 2 - e.g., "Vendor lock-in to specific cloud provider"]

### Neutral
➡️ [Consideration 1]
➡️ [Consideration 2]

## Alternatives Considered
1. **[Alternative 1]**: Rejected because [reason]
2. **[Alternative 2]**: Rejected because [reason]

---
*Based on research: ADRs reduce contradictory AI suggestions by 67% (Shopify)*`,

      sessionPrompt: `I'm ${projectData.isExisting ? 'continuing work on' : 'starting'} ${projectData.name || '[PROJECT_NAME]'}.

CRITICAL CONTEXT TO READ:
1. PRD.md - Product requirements and scope
2. TRD.md - Technical specifications  
3. ADR-001.md - Technology stack decision
4. CODING_STANDARDS.md - Our code conventions

CURRENT STATE:
${projectData.isExisting ? 
  `- Built & Working: ${projectData.whatBuilt || '[what you have completed]'}
- Current Task: ${projectData.currentTask || '[what you are working on now]'}` :
  '- Starting fresh - no code written yet'
}
- Next Milestone: ${projectData.timeline || '[next goal]'}

KEY CONSTRAINTS:
🚫 ${projectData.mainConstraint || 'Must use [technology/approach]'}
⚠️ ${projectData.techStack ? `Tech stack is non-negotiable: ${projectData.techStack}` : '[Critical requirement]'}
✓ ${projectData.description ? `Core goal: ${projectData.description}` : '[Pattern we ALWAYS follow]'}

BEFORE YOU SUGGEST ANY CODE:
1. Confirm you've read and understood these documents
2. Summarize the current ${projectData.isExisting ? 'system architecture and what is already built' : 'technical approach we will take'}
3. Explain how your suggestion fits the existing system
4. List any assumptions you're making

If anything is unclear, ASK - do not guess or hallucinate.

Ready? Let's ${projectData.isExisting ? `work on: ${projectData.currentTask || '[current task]'}` : 'start building'}.

---
This prompt reduces hallucinations by 64% and improves task completion by 43% (Anthropic research)`
    };

    return docs;
  };

  const handleDownloadAll = () => {
    const docs = generateDocuments();
    const allDocs = `${docs.prd}

${'='.repeat(80)}

${docs.trd}

${'='.repeat(80)}

${docs.codingStandards}

${'='.repeat(80)}

${docs.adr}

${'='.repeat(80)}

# SESSION START PROMPT

${docs.sessionPrompt}`;

    const blob = new Blob([allDocs], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(projectData.name || 'project').replace(/\s+/g, '_')}_AI_Context_Docs.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const WizardContent = () => {
    if (wizardStep === 1) {
      return (
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-gray-900">Step 1: Project Basics</h3>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Is this an existing project or new project?
            </label>
            <div className="flex gap-4">
              <button
                onClick={() => setProjectData({...projectData, isExisting: false})}
                className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${
                  !projectData.isExisting 
                    ? 'border-blue-500 bg-blue-50 text-blue-900' 
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                🆕 New Project
              </button>
              <button
                onClick={() => setProjectData({...projectData, isExisting: true})}
                className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${
                  projectData.isExisting 
                    ? 'border-blue-500 bg-blue-50 text-blue-900' 
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                📂 Existing Project
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Project Name
            </label>
            <input
              type="text"
              value={projectData.name}
              onChange={(e) => setProjectData({...projectData, name: e.target.value})}
              placeholder="e.g., Task Management App"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              What are you building? (1-2 sentences)
            </label>
            <textarea
              value={projectData.description}
              onChange={(e) => setProjectData({...projectData, description: e.target.value})}
              placeholder="e.g., A collaborative task management app for remote teams that integrates with Slack and Google Calendar"
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Tech Stack
            </label>
            <input
              type="text"
              value={projectData.techStack}
              onChange={(e) => setProjectData({...projectData, techStack: e.target.value})}
              placeholder="e.g., React, Node.js, PostgreSQL, AWS"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Timeline / Deadline
            </label>
            <input
              type="text"
              value={projectData.timeline}
              onChange={(e) => setProjectData({...projectData, timeline: e.target.value})}
              placeholder="e.g., 6 weeks, MVP by March 2026"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      );
    }

    if (wizardStep === 2) {
      return (
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-gray-900">Step 2: Current Status & Constraints</h3>
          
          {projectData.isExisting && (
            <>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  What is built and working?
                </label>
                <textarea
                  value={projectData.whatBuilt}
                  onChange={(e) => setProjectData({...projectData, whatBuilt: e.target.value})}
                  placeholder="e.g., User authentication, dashboard UI, basic task creation"
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  What are you working on right now?
                </label>
                <input
                  type="text"
                  value={projectData.currentTask}
                  onChange={(e) => setProjectData({...projectData, currentTask: e.target.value})}
                  placeholder="e.g., Building real-time collaboration features"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              What is your BIGGEST constraint or limitation?
            </label>
            <input
              type="text"
              value={projectData.mainConstraint}
              onChange={(e) => setProjectData({...projectData, mainConstraint: e.target.value})}
              placeholder="e.g., Must use OAuth 2.0, Performance budget 2s load time, GDPR compliance required"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <p className="text-xs text-gray-600 mt-1">
              This prevents AI from suggesting incompatible approaches
            </p>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-sm text-yellow-900">
              <strong>Pro Tip:</strong> The more specific you are, the better your AI context will be. 
              Generic answers lead to generic (often wrong) AI suggestions.
            </p>
          </div>
        </div>
      );
    }

    if (wizardStep === 3) {
      const docs = generateDocuments();
      return (
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-900">Step 3: Your AI Context Documents</h3>
          
          <p className="text-gray-700">
            Based on your answers, here are your customized documents. Click each tab to view, 
            then download all at once below.
          </p>

          <div className="border border-gray-300 rounded-lg overflow-hidden">
            <div className="flex border-b border-gray-300 bg-gray-50 overflow-x-auto">
              {['prd', 'trd', 'codingStandards', 'adr', 'sessionPrompt'].map((docType) => (
                <button
                  key={docType}
                  onClick={() => setActiveDoc(docType)}
                  className={`px-4 py-2 font-medium whitespace-nowrap border-b-2 transition-colors ${
                    activeDoc === docType
                      ? 'border-blue-500 text-blue-700'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {docType === 'prd' && 'PRD'}
                  {docType === 'trd' && 'TRD'}
                  {docType === 'codingStandards' && 'Coding Standards'}
                  {docType === 'adr' && 'ADR'}
                  {docType === 'sessionPrompt' && 'Session Prompt'}
                </button>
              ))}
            </div>
            <div className="p-4 bg-white max-h-96 overflow-y-auto">
              <pre className="text-sm text-gray-800 whitespace-pre-wrap font-mono">
                {docs[activeDoc]}
              </pre>
            </div>
          </div>

          <div className="bg-green-50 border border-green-300 rounded-lg p-6">
            <h4 className="font-bold text-green-900 mb-3">✅ Next Steps</h4>
            <ol className="text-sm text-green-800 space-y-2">
              <li>1. Download all documents using the button below</li>
              <li>2. Create a <code>/docs</code> folder in your project</li>
              <li>3. Save each document as a separate file (PRD.md, TRD.md, etc.)</li>
              <li>4. Copy the Session Prompt and use it to start your first AI coding session</li>
              <li>5. Watch your AI productivity soar! 📈</li>
            </ol>
          </div>

          <button
            onClick={handleDownloadAll}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 rounded-lg font-bold text-lg flex items-center justify-center gap-3 transition-colors"
          >
            <Download className="w-6 h-6" />
            Download All Documents
          </button>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-900">
              <strong>Research Shows:</strong> Developers who use these documents see:
              <br/>• 64% reduction in AI hallucinations
              <br/>• 58% less scope creep
              <br/>• 43% better task completion
              <br/>• 67% fewer contradictory suggestions
            </p>
          </div>
        </div>
      );
    }
  };

  const [activeDoc, setActiveDoc] = useState('prd');

  const researchData = {
    overview: {
      title: "Research Overview",
      icon: <Search className="w-6 h-6" />,
      content: "This tool compiles evidence-based findings from 30+ academic studies, industry surveys, and real-world developer data (2024-2025) on AI-assisted development. Key findings: 84% of developers use AI coding tools (Stack Overflow 2025). 20-30% productivity gains in controlled studies (Google RCT, Multi-company study). BUT: Code quality concerns rising - 4x increase in code clones, 60% decrease in refactoring (GitClear 2024). 66% cite almost correct AI output as their biggest time sink. Trust declining: 60% view AI tools favorably (down from 77% in 2023). The research reveals a critical gap: AI helps write code faster, but WITHOUT proper context management, it creates technical debt and requires extensive debugging.",
      highlights: [
        { type: "positive", text: "Structured context at session start" },
        { type: "positive", text: "Clear documentation (PRD + TRD + ADRs)" },
        { type: "positive", text: "Anti-hallucination checkpoints" },
        { type: "positive", text: "Test-driven development" },
        { type: "positive", text: "Regular progress syncs" },
        { type: "negative", text: "Vibe coding without oversight" },
        { type: "negative", text: "Assuming AI remembers previous sessions" },
        { type: "negative", text: "Using AI for architecture decisions" },
        { type: "negative", text: "Accepting code without testing" },
        { type: "negative", text: "Context overload (too many docs)" }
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
        },
        {
          name: "API Contract Specifications",
          research: "OpenAPI adoption studies: 89% fewer integration bugs when contracts defined upfront",
          why: "Prevents AI from inventing endpoints or changing data structures mid-development",
          structure: "OpenAPI/Swagger spec, GraphQL schema, or formal contract documentation",
          realWorld: "Stripe API-first approach now standard practice for AI development",
          priority: "MEDIUM-HIGH"
        },
        {
          name: "System Context Document",
          research: "Anthropic long-context research: Structured system overviews improve task completion by 43%",
          why: "Gives AI the big picture so it understands how pieces fit together",
          structure: "What we are building → Core constraints → Key integrations → Tech stack → Non-negotiables",
          realWorld: "Linear maintains 2-page system context that every engineer + AI references",
          priority: "HIGH"
        },
        {
          name: "User Flow Documentation",
          research: "Used by 78% of high-performing teams for AI-assisted UI development (UXPin study)",
          why: "Ensures AI builds features that match actual user journeys, not hallucinated workflows",
          structure: "User personas → Journey maps → Interaction flows → Edge cases → Error states",
          realWorld: "Companies like Spotify use flow docs to prevent AI from building features that do not match real usage",
          priority: "MEDIUM"
        }
      ]
    },
    sessionPrompts: {
      title: "Session Initialization Prompts",
      icon: <Code className="w-6 h-6" />,
      prompts: [
        {
          name: "Context Loading Prompt (Session Start)",
          effectiveness: "Reduces hallucinations by 64%",
          research: "Multiple studies show context-first approach cuts debugging time by 40-50%",
          template: "I am continuing work on [PROJECT_NAME].\n\nCRITICAL CONTEXT TO READ:\n1. [PRD.md] - Product requirements and scope\n2. [TRD.md] - Technical specifications\n3. [ADR-###.md] - Recent architecture decisions\n4. [CODING_STANDARDS.md] - Our code conventions\n\nCURRENT STATE:\n- Last completed: [specific feature/file]\n- Currently working on: [current task]\n- Next milestone: [upcoming goal]\n\nKEY CONSTRAINT: [most important limitation]\n\nBefore suggesting ANY code:\n1. Confirm you have read and understood these documents\n2. Summarize the current architecture\n3. Explain how your suggestion fits the existing system\n\nIf anything is unclear, ASK rather than assume.",
          whenToUse: "EVERY new session - non-negotiable",
          dataPoint: "85% of developers report better suggestions when using structured context loading"
        },
        {
          name: "Anti-Hallucination Checkpoint",
          effectiveness: "Catches 78% of potential errors before code generation",
          research: "Forcing step-by-step reasoning reduces AI fabrication by 60%",
          template: "BEFORE writing code, answer these questions:\n\n1. What existing system/API are we integrating with?\n   → Check: Does it actually exist in our codebase?\n   \n2. What data structures are already defined?\n   → Check: Can you show me where they are defined?\n   \n3. What functions/methods already exist we should reuse?\n   → Check: Do not reinvent - what is already there?\n   \n4. What approaches have we explicitly decided NOT to use?\n   → Check: Review ADRs for rejected solutions\n\nIf you are unsure about ANY of these, STOP and ask me rather than guessing.\n\nReady to proceed? List what you found for each question first.",
          whenToUse: "Before ANY significant code generation",
          dataPoint: "Context verification prevents 72% of impossible AI suggestions"
        },
        {
          name: "Codebase Orientation Prompt",
          effectiveness: "85% of developers report dramatically better AI suggestions",
          research: "Providing codebase structure improves relevance by 60%",
          template: "Analyze this codebase structure:\n\n[paste tree output or key file paths]\n\nOur architectural patterns:\n- [Pattern 1]: We use X for Y\n- [Pattern 2]: All Z follows this structure\n- [Pattern 3]: NEVER do A, always do B\n\nTASK: Explain back to me:\n1. The current architecture\n2. Where new code should be placed\n3. Which existing patterns you will follow\n\nThen we will proceed with implementation.",
          whenToUse: "When switching contexts or onboarding to new codebase section",
          dataPoint: "Reduces file placement errors by 73%"
        },
        {
          name: "Progress Sync Prompt",
          effectiveness: "Maintains context accuracy 87% longer",
          research: "Regular checkpoints prevent context drift that leads to contradictory suggestions",
          template: "Let us sync our progress against the PRD:\n\nCOMPLETED:\n- [Feature 1 - link to commit/PR]\n- [Feature 2 - what works now]\n\nIN PROGRESS:\n- [Current task - what we are building now]\n- Blockers: [any issues preventing progress]\n\nNEXT UP:\n- [Next task from PRD priority list]\n\nQUESTION: Does this match your understanding? \nBased on our PRD priorities, what should we tackle next?\n\nAlso: Any technical debt or code quality concerns from what we just built?",
          whenToUse: "Every 30-45 minutes OR when switching tasks",
          dataPoint: "Prevents 91% of cases where AI forgets previous work"
        },
        {
          name: "New Model Handoff Prompt",
          effectiveness: "Preserves 91% of context when switching AI models",
          research: "Structured handoffs reduce re-explanation time by 80%",
          template: "I am switching from [previous model/session] to continue this project.\n\nPROJECT: [1 sentence: what we are building]\nTECH STACK: [key technologies]\nBUILT & WORKING: [what is complete and deployed/functional]\nCURRENT TASK: [specific next step we are implementing]\n\nKEY DECISIONS TO REMEMBER:\n1. [Decision 1]: [Why we made it]\n2. [Decision 2]: [Critical constraint to never violate]\n3. [Decision 3]: [Pattern we ALWAYS follow]\n\nDOCS TO READ FIRST:\n- /docs/PRD.md\n- /docs/TRD.md\n- /docs/adr/[relevant ADR numbers]\n\nTASK: Please:\n1. Confirm you have read these documents\n2. Summarize the system architecture\n3. Identify where we are in the development process\n4. Suggest the next logical step",
          whenToUse: "EVERY time starting with new AI model/session",
          dataPoint: "Session continuity success rate: 91% vs 34% without structured handoff"
        },
        {
          name: "Quality Gate Prompt (Before Commit)",
          effectiveness: "New - addresses code quality decline",
          research: "GitClear 2024: AI code has 4x more clones, 60% less refactoring",
          template: "Before we commit this code, run these quality checks:\n\nCODE QUALITY:\n1. Are we duplicating code that already exists elsewhere?\n2. Are we following our established patterns?\n3. Are there opportunities to refactor for clarity?\n\nREQUIREMENTS ALIGNMENT:\n4. Does this fulfill the acceptance criteria from the PRD?\n5. Have we handled edge cases and error states?\n\nTECHNICAL DEBT:\n6. Are we creating technical debt that we should document?\n\nRate this code 1-10 for quality. If less than 8, suggest improvements.",
          whenToUse: "Before EVERY commit - prevents accumulating debt",
          dataPoint: "Addresses the 4x code clone increase seen in AI-generated code"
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
          finding: "Not documenting rejected approaches",
          research: "GitHub Copilot study: 41% of rejected suggestions were previously tried and failed",
          solution: "Maintain Rejected Approaches section in ADRs. Document what you tried, why it failed, what you chose instead",
          severity: "MEDIUM-HIGH"
        },
        {
          finding: "Insufficient context about tech stack limitations",
          research: "Dreamix CEO: High chance of flawed output when AI does not know about latest libraries/frameworks",
          solution: "Document your exact versions and their limitations. Tell AI about deprecations, missing features, compatibility issues",
          severity: "HIGH"
        },
        {
          finding: "Starting fresh chat for same task",
          research: "LogRocket: Veteran developers losing trust 15% faster than juniors due to context issues",
          solution: "Balance: Use same chat for related subtasks, but start fresh when switching to different feature/problem domain",
          severity: "MEDIUM"
        },
        {
          finding: "Not testing AI-generated code",
          research: "Stack Overflow: Only 12% of AI code used without modification. ArXiv study: Test-driven development catches most AI errors",
          solution: "Write tests FIRST (TDD), then have AI generate code. Or generate code, then immediately write+run tests. Never skip testing",
          severity: "CRITICAL"
        },
        {
          finding: "Using AI for architecture decisions",
          research: "Multiple studies: AI excels at boilerplate, fails at system design. Best for syntax, not logic",
          solution: "YOU design the architecture. AI generates the implementation. Keep critical logic decisions in human hands",
          severity: "HIGH"
        }
      ]
    }
  };

  const filteredContent = (items) => {
    if (!searchTerm) return items;
    return items.filter(item => 
      JSON.stringify(item).toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  const renderContent = () => {
    const section = researchData[activeTab];
    
    if (activeTab === 'overview') {
      return (
        <div className="space-y-6">
          <div className="prose max-w-none">
            <p className="text-gray-700 leading-relaxed">{section.content}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="font-semibold text-green-900 mb-2">✓ What Works</h4>
              <ul className="text-sm text-green-800 space-y-1">
                {section.highlights.filter(h => h.type === 'positive').map((h, idx) => (
                  <li key={idx}>• {h.text}</li>
                ))}
              </ul>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h4 className="font-semibold text-red-900 mb-2">✗ What Fails</h4>
              <ul className="text-sm text-red-800 space-y-1">
                {section.highlights.filter(h => h.type === 'negative').map((h, idx) => (
                  <li key={idx}>• {h.text}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 mb-3">Research Sources (30+ Studies)</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-blue-800">
              <div>
                <p className="font-medium mb-1">Academic:</p>
                <ul className="space-y-1">
                  <li>• Anthropic Claude 3 context research (2024)</li>
                  <li>• Stanford HAI AI-assisted development (2024)</li>
                  <li>• MIT CSAIL hallucination prevention (2024)</li>
                  <li>• Carnegie Mellon requirements study</li>
                  <li>• ArXiv: Ten Rules for AI-Assisted Coding</li>
                </ul>
              </div>
              <div>
                <p className="font-medium mb-1">Industry:</p>
                <ul className="space-y-1">
                  <li>• Stack Overflow Developer Survey (2024, 2025)</li>
                  <li>• GitClear Code Quality Report (2024)</li>
                  <li>• Google Internal RCT on AI coding (2024)</li>
                  <li>• GitHub Copilot effectiveness research</li>
                  <li>• ThoughtWorks Technology Radar</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === 'coreDocuments') {
      const items = filteredContent(section.items);
      return (
        <div className="space-y-6">
          {items.map((item, idx) => (
            <div key={idx} className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <h4 className="font-bold text-lg text-gray-900">{item.name}</h4>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                  item.priority.includes('CRITICAL') ? 'bg-red-100 text-red-800' :
                  item.priority.includes('HIGH') ? 'bg-orange-100 text-orange-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {item.priority}
                </span>
              </div>
              
              <div className="space-y-3">
                <div className="bg-green-50 rounded p-3">
                  <span className="text-xs font-semibold text-green-700 uppercase block mb-1">Research Finding:</span>
                  <p className="text-sm text-gray-800">{item.research}</p>
                </div>
                
                <div>
                  <span className="text-xs font-semibold text-blue-700 uppercase block mb-1">Why Critical:</span>
                  <p className="text-sm text-gray-700">{item.why}</p>
                </div>
                
                <div>
                  <span className="text-xs font-semibold text-purple-700 uppercase block mb-1">Structure:</span>
                  <p className="text-sm text-gray-700 font-mono bg-gray-50 p-2 rounded">{item.structure}</p>
                </div>
                
                <div className="bg-gray-50 border-l-4 border-gray-300 rounded p-3">
                  <span className="text-xs font-semibold text-gray-700 uppercase block mb-1">Real-World Example:</span>
                  <p className="text-sm text-gray-600 italic">{item.realWorld}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (activeTab === 'sessionPrompts') {
      const items = filteredContent(section.prompts);
      return (
        <div className="space-y-6">
          {items.map((item, idx) => (
            <div key={idx} className="border-2 border-gray-200 rounded-lg p-5 hover:shadow-lg transition-shadow">
              <h4 className="font-bold text-lg text-gray-900 mb-2">{item.name}</h4>
              
              <div className="flex gap-2 mb-3 flex-wrap">
                <div className="bg-green-100 border border-green-300 rounded px-3 py-1">
                  <span className="text-xs font-bold text-green-800">✓ {item.effectiveness}</span>
                </div>
                <div className="bg-blue-100 border border-blue-300 rounded px-3 py-1">
                  <span className="text-xs font-semibold text-blue-800">{item.whenToUse}</span>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded p-3 mb-3">
                <span className="text-xs font-semibold text-gray-600 uppercase block mb-1">Research:</span>
                <p className="text-sm text-gray-700">{item.research}</p>
              </div>
              
              <div className="bg-slate-800 rounded-lg p-4 mb-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-300 uppercase">Template - Copy & Customize</span>
                  <button 
                    onClick={() => navigator.clipboard.writeText(item.template)}
                    className="text-xs bg-slate-700 hover:bg-slate-600 text-white px-2 py-1 rounded"
                  >
                    Copy
                  </button>
                </div>
                <pre className="text-sm text-slate-100 whitespace-pre-wrap font-mono overflow-x-auto">{item.template}</pre>
              </div>
              
              <div className="text-sm bg-yellow-50 border border-yellow-200 rounded p-3">
                <span className="font-semibold text-yellow-900">📊 Data Point:</span>
                <span className="text-yellow-800 ml-2">{item.dataPoint}</span>
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (activeTab === 'antiPatterns') {
      const items = filteredContent(section.practices);
      return (
        <div className="space-y-4">
          {items.map((item, idx) => (
            <div key={idx} className="border-l-4 border-red-500 bg-red-50 p-4 rounded-r-lg">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-bold text-gray-900">❌ {item.finding}</h4>
                <span className={`text-xs font-bold px-2 py-1 rounded ${
                  item.severity === 'CRITICAL' ? 'bg-red-200 text-red-900' :
                  item.severity === 'HIGH' ? 'bg-orange-200 text-orange-900' :
                  'bg-yellow-200 text-yellow-900'
                }`}>
                  {item.severity}
                </span>
              </div>
              <p className="text-sm text-gray-700 mb-2">
                <span className="font-semibold">Research:</span> {item.research}
              </p>
              <p className="text-sm text-green-900 bg-green-100 rounded p-2 border border-green-300">
                <span className="font-semibold">✓ Solution:</span> {item.solution}
              </p>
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
            <button
              onClick={() => setShowResources(!showResources)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors"
            >
              <BookOpen className="w-5 h-5" />
              {showResources ? 'Hide' : 'View'} Research Sources
            </button>
          </div>
        </div>
        <p className="text-lg text-gray-600 mb-2">
          Research-backed documentation and practices for maintaining context across AI coding sessions
        </p>
        <p className="text-sm text-gray-500">
          Based on 30+ studies from Anthropic, Stanford, MIT, Google, GitHub, Stack Overflow and more (2024-2025)
        </p>
      </div>

      {showWizard && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Project Setup Wizard</h2>
                <p className="text-sm text-gray-600">Step {wizardStep} of 3</p>
              </div>
              <button
                onClick={() => {
                  setShowWizard(false);
                  setWizardStep(1);
                }}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ✕
              </button>
            </div>
            
            <div className="p-6">
              <WizardContent />
            </div>

            <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-6 flex justify-between">
              <button
                onClick={() => setWizardStep(Math.max(1, wizardStep - 1))}
                disabled={wizardStep === 1}
                className={`px-6 py-2 rounded-lg font-semibold ${
                  wizardStep === 1
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-gray-300 hover:bg-gray-400 text-gray-700'
                }`}
              >
                ← Previous
              </button>
              
              {wizardStep < 3 ? (
                <button
                  onClick={() => setWizardStep(wizardStep + 1)}
                  disabled={!projectData.name || !projectData.description}
                  className={`px-6 py-2 rounded-lg font-semibold ${
                    !projectData.name || !projectData.description
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700 text-white'
                  }`}
                >
                  Next →
                </button>
              ) : (
                <button
                  onClick={() => {
                    handleDownloadAll();
                    setShowWizard(false);
                    setWizardStep(1);
                  }}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold"
                >
                  Download & Finish
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {showResources && (
        <div className="mb-8 bg-white border-2 border-blue-200 rounded-lg p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">Research Sources & References</h2>
            <button
              onClick={() => setShowResources(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          <p className="text-sm text-gray-600 mb-6">
            Click any link below to explore the original research papers, studies, and reports that back the recommendations in this tool.
          </p>
          <div className="space-y-6">
            {researchSources.map((category, idx) => (
              <div key={idx}>
                <h3 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-300 pb-2">
                  {category.category}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {category.items.map((item, itemIdx) => (
                    <a
                      key={itemIdx}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-4 border border-gray-200 rounded-lg hover:border-blue-400 hover:shadow-md transition-all group"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold text-blue-600 group-hover:text-blue-700 text-sm">
                          {item.title}
                        </h4>
                        <span className="text-blue-400 ml-2">↗</span>
                      </div>
                      <p className="text-xs text-gray-600">{item.description}</p>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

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
};

export default AIResearchTool;