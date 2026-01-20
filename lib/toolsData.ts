import { ToolData } from './types';

export const toolsData: ToolData[] = [
  // ----------------------------------------------------
  // ACTIVE TOOLS
  // ----------------------------------------------------
  {
    id: 'token-calculator',
    slug: 'token-calculator',
    name: 'Token Counter & Cost Calculator',
    shortDescription: 'Real-time token counting and cost estimation for GPT-4, Claude 3, and Gemini models.',
    category: 'Development',
    status: 'active',
    icon: 'Calculator',
    seo: {
      title: 'Free AI Token Counter & LLM Cost Calculator',
      description: 'Calculate token usage and API costs for OpenAI, Anthropic, and Google models. Includes budget alerts and conversation mode.',
      keywords: ['token counter', 'LLM cost calculator', 'GPT-4 pricing']
    },
    content: {
      problem: 'Developers often struggle to estimate API costs before sending prompts.',
      features: ['Multi-model pricing', 'Conversation simulation', 'Budget alerts', 'CSV Export'],
      comparison: 'More detailed than single-input counters.',
      faq: []
    }
  },

  // ----------------------------------------------------
  // COMING SOON: PRIORITY
  // ----------------------------------------------------
  {
    id: 'prompt-tester',
    slug: 'prompt-tester',
    name: 'Prompt Comparison & A/B Tester',
    shortDescription: 'Test prompts side-by-side. Compare outputs from different models instantly.',
    category: 'Development',
    status: 'coming_soon',
    icon: 'SplitSquareHorizontal',
    seo: {
      title: 'Free AI Prompt Comparison Tool & A/B Tester',
      description: 'The fastest way to A/B test LLM prompts. Compare outputs side-by-side, score results, and optimize system prompts.',
      keywords: ['prompt testing tool', 'prompt A/B testing', 'promptfoo alternative', 'LLM evaluation']
    },
    content: {
      problem: 'Testing prompts across multiple models involves messy spreadsheet management.',
      features: ['Side-by-side diff view', 'Version history', 'One-click run across 5 models', 'Shareable results'],
      comparison: 'Simpler and faster than Promptfoo for solo devs. No CLI required.',
      faq: [
        { q: 'Is this free?', a: 'Yes, runs locally in your browser.' },
        { q: 'Which models are supported?', a: 'All major providers via client-side keys.' }
      ]
    },
    implementation: {
      difficulty: 'Medium',
      techDetails: ['Use Vercel AI SDK regarding generateText', 'Store API keys in localStorage only', 'Use `diff` package for text highlights'],
      uiMockup: 'Two-column layout. Left: Prompt Input (textarea) + Model Select. Right: Output comparison (A vs B). Bottom: Score/Vote buttons.'
    }
  },
  {
    id: 'response-debugger',
    slug: 'response-debugger',
    name: 'LLM Response Debugger',
    shortDescription: 'Paste AI output to identify hallucinations, loop patterns, and failure modes.',
    category: 'Debugging',
    status: 'coming_soon',
    icon: 'Bug',
    seo: {
      title: 'AI Response Debugger - Fix Hallucinations & Errors',
      description: 'Debug "almost right" AI code. Identify common failure patterns, hallucinations, and logic loops in LLM outputs.',
      keywords: ['debug AI response', 'fix LLM hallucinations', 'ai code debugger']
    },
    content: {
      problem: '45% of developers cite "almost correct" code as their biggest time sink.',
      features: ['Hallucination highlighter', 'Logic loop detector', 'Refactoring suggestions', 'Error pattern analysis'],
      comparison: 'Automated "Code Review" for your AI outputs.',
      faq: []
    },
    implementation: {
      difficulty: 'Hard',
      techDetails: ['Regex patterns for common repetition', 'Integration with a "Verifier" LLM (e.g. GPT-4o-mini)', 'Highlight.js for code blocks'],
      uiMockup: 'Input: "Paste AI Response". Output: Annotated text with yellow warnings where logic seems circular or confident hallucinations detected.'
    }
  },
  {
    id: 'json-validator',
    slug: 'structured-output-validator',
    name: 'Structured Output Validator',
    shortDescription: 'Validate if your prompt consistently returns valid JSON/XML against a schema.',
    category: 'Data',
    status: 'coming_soon',
    icon: 'Braces',
    seo: {
      title: 'LLM JSON Schema Validator & Output Tester',
      description: 'Ensure your AI prompts return valid JSON every time. Paste your schema and stress-test your prompts against extended inputs.',
      keywords: ['json schema validator ai', 'xml output tester', 'reliable structured output']
    },
    content: {
      problem: 'LLMs frequently output broken JSON or add explanatory text that breaks parsers.',
      features: ['Schema compliance check', 'Batch testing', 'Auto-fix prompt suggestion'],
      comparison: 'Focuses specifically on structure reliability.',
      faq: []
    },
    implementation: {
      difficulty: 'Easy',
      techDetails: ['Use `ajv` or `zod` for client-side schema validation', 'JSON.parse wrapped in try/catch to identifying trailing commas'],
      uiMockup: 'Split Screen. Left: JSON Schema editor. Right: Prompt Output Textarea. Status Bar: "Valid" (Green) or "Error at line 5" (Red).'
    }
  },
  {
    id: 'context-visualizer',
    slug: 'context-window-visualizer',
    name: 'Context Window Visualizer',
    shortDescription: 'Visualize how your prompt consumes context. Optimize system instruction usage.',
    category: 'Utilities',
    status: 'coming_soon',
    icon: 'PieChart',
    seo: {
      title: 'LLM Context Window Visualizer & Optimizer',
      description: 'See exactly where your tokens go. Visualize system prompt vs. history vs. RAG context usage.',
      keywords: ['context window visualizer', 'optimize token usage', 'RAG context budgeting']
    },
    content: {
      problem: 'Developers blindly stuff data into context without understanding what gets prioritized.',
      features: ['Visual breakdown bar', 'Component weighting', 'Optimization tips'],
      comparison: 'Visual "Disk Usage" analyzer but for Prompt Context.',
      faq: []
    }
  },

  // ----------------------------------------------------
  // COMING SOON: SECONDARY
  // ----------------------------------------------------
  {
    id: 'latency-tracker',
    slug: 'api-latency-tracker',
    name: 'API Latency Tracker',
    shortDescription: 'Real-time dashboard of response times for OpenAI, Anthropic, and Groq.',
    category: 'Monitoring',
    status: 'coming_soon',
    icon: 'Activity',
    seo: {
      title: 'LLM API Latency Tracker & Status Dashboard',
      description: 'Live latency benchmarks for major AI providers. See which model is fastest right now.',
      keywords: ['llm latency tracker', 'openai response time', 'fastest ai api']
    },
    content: {
      problem: 'Is it my app code or is OpenAI slow today?',
      features: ['Live ping charts', 'P95/P99 stats', 'Regional comparisons'],
      comparison: 'Downdetector for AI APIs.',
      faq: []
    }
  },
  {
    id: 'diff-viewer',
    slug: 'prompt-diff-viewer',
    name: 'Prompt Version Diff Viewer',
    shortDescription: 'Compare two prompt versions and highlight exactly what changed.',
    category: 'Development',
    status: 'coming_soon',
    icon: 'GitCompare',
    seo: {
      title: 'Prompt Version Diff Viewer',
      description: 'Track changes in your prompt engineering. sophisticated diff tool optimized for long text headers.',
      keywords: ['prompt diff tool', 'text comparison', 'prompt versioning']
    },
    content: {
      problem: 'Hard to spot subtle wording changes in massive system prompts.',
      features: ['Word-level diff', 'Semantic grouping', 'Change impact estimation'],
      comparison: 'Git diff but for prompts.',
      faq: []
    }
  },
  {
    id: 'error-analyzer',
    slug: 'error-pattern-analyzer',
    name: 'Error Pattern Analyzer',
    shortDescription: 'Paste logs to find recurring failures in your AI implementation.',
    category: 'Monitoring',
    status: 'coming_soon',
    icon: 'AlertTriangle',
    seo: {
      title: 'AI Error Log Analyzer',
      description: 'Cluster and analyze failed LLM requests to identify root causes.',
      keywords: ['ai error analysis', 'llm failure patterns', 'log analyzer']
    },
    content: {
      problem: 'Logs are noisy. It is hard to see if "RateLimit" is 10% or 90% of failures.',
      features: ['Log clustering', 'Failure categorization', 'Retry strategy recommender'],
      comparison: 'Sentry for AI interaction logs.',
      faq: []
    }
  },
  {
    id: 'hallucination-checker',
    slug: 'hallucination-spot-checker',
    name: 'Hallucination Spot Checker',
    shortDescription: 'Cross-reference AI claims against search results/knowledge base.',
    category: 'Monitoring',
    status: 'coming_soon',
    icon: 'SearchCheck',
    seo: {
      title: 'AI Hallucination Checker',
      description: 'Quickly verify facts generated by LLMs against trusted sources.',
      keywords: ['detect ai hallucinations', 'fact check llm', 'verification tool']
    },
    content: {
      problem: 'Manual fact-checking of long AI outputs is tedious.',
      features: ['Claim extraction', 'Search cross-reference', 'Confidence scoring'],
      comparison: 'Automated fact-checker.',
      faq: []
    }
  },
  {
    id: 'eval-builder',
    slug: 'eval-dataset-builder',
    name: 'Eval Dataset Builder',
    shortDescription: 'Create and manage test cases (input/output pairs) for evaluations.',
    category: 'Data',
    status: 'coming_soon',
    icon: 'Database',
    seo: {
      title: 'LLM Eval Dataset Builder',
      description: 'Build golden datasets for testing your RAG or Agent pipelines.',
      keywords: ['create eval dataset', 'llm testing data', 'test case manager']
    },
    content: {
      problem: 'Good evals require good data. Curating it in spreadsheets is painful.',
      features: ['CSV import/export', 'Synthetic case generation', 'Tagging system'],
      comparison: 'CMS for test cases.',
      faq: []
    }
  },
   {
    id: 'synthetic-data',
    slug: 'synthetic-data-generator',
    name: 'Synthetic Data Generator',
    shortDescription: 'Generate training data matching your specific schema and style.',
    category: 'Data',
    status: 'coming_soon',
    icon: 'Sparkles',
    seo: {
      title: 'Synthetic Data Generator for Fine-Tuning',
      description: 'Create high-quality training datasets for fine-tuning LLMs.',
      keywords: ['synthetic data ai', 'fine-tuning dataset generator', 'training data creation']
    },
    content: {
      problem: 'Not enough real data to fine-tune a model.',
      features: ['Schema-based generation', 'Diversity enforcement', 'Volume scaling'],
      comparison: 'Faker.js on steroids.',
      faq: []
    }
  },
  {
    id: 'finetune-calc',
    slug: 'finetuning-cost-estimator',
    name: 'Fine-Tuning ROI Estimator',
    shortDescription: 'Calculate the cost vs. benefit of fine-tuning compared to prompt engineering.',
    category: 'Utilities',
    status: 'coming_soon',
    icon: 'TrendingUp',
    seo: {
      title: 'Fine-Tuning Cost vs Performance Calculator',
      description: 'Should you fine-tune? Calculate the break-even point against RAG and Prompt Engineering.',
      keywords: ['fine-tuning cost', 'rag vs finetuning calculator', 'llm roi']
    },
    content: {
      problem: 'Fine-tuning is expensive. Is it worth it?',
      features: ['Training cost calc', 'Inference cost projection', 'Break-even visualization'],
      comparison: 'ROI calculator for AI engineering.',
      faq: []
    }
  },
  {
      id: "rate-limit-calc",
      slug: "rate-limit-calculator",
      name: "Rate Limit Calculator",
      shortDescription: "Calculate optimal throttling and batch sizing for your API tier.",
      category: "Monitoring",
      status: "coming_soon",
      icon: "Gauge",
      seo: {
          title: "API Rate Limit & Batch Calculator",
          description: "Avoid 429 errors. Calculate safe request rates for OpenAI and Anthropic tiers.",
          keywords: ["api rate limit calculator", "openai tier limits", "batch processing size"]
      },
      content: {
          problem: "Hitting rate limits breaks production apps.",
          features: ["Tier presets", "Retry strategy generator", "Time-to-complete estimator"],
          comparison: "Traffic controller for your API calls.",
          faq: []
      }
  },
  {
      id: "response-cache",
      slug: "response-cache-simulator",
      name: "Response Cache Simulator",
      shortDescription: "Estimate cost savings from caching common user queries.",
      category: "Development",
      status: "coming_soon",
      icon: "HardDrive", // Closest to 'server' or 'database'
      seo: {
          title: "LLM Cache Savings Simulator",
          description: "See how much semantic caching could save your AI bill.",
          keywords: ["semantic cache savings", "reduce api costs", "llm caching"]
      },
      content: {
          problem: "Re-generating the same answer is a waste of money.",
          features: ["Hit-rate simulation", "Cost saving projection", "Redis/Vector DB sizing"],
          comparison: "ROI calculator for caching infrastructure.",
          faq: []
      }
  }
];
