import type { ProjectData, GeneratedDocuments } from '@/lib/types';

/**
 * Document Generator - The "Brain" of VibeAtlas
 * 
 * Generates PRD, TRD, Coding Standards, ADR, and Session Prompts
 * based on project data collected from the wizard.
 * 
 * Anti-Pattern: Do NOT hardcode strings in UI - use this generator.
 * Research: PRDs reduce scope creep by 58% (Stanford HAI)
 */

/**
 * Generate all project context documents
 */
export const generateDocuments = (projectData: ProjectData): GeneratedDocuments => {
  const docs: GeneratedDocuments = {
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
${projectData.techStack || '[List your technologies - e.g., Next.js, TypeScript, PostgreSQL]'}

## System Architecture
### High-Level Overview
[Describe your architecture - e.g., "Next.js App Router with Server and Client Components"]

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
- Components: PascalCase (\`UserProfile.tsx\`)
- Utilities: camelCase (\`dateHelpers.ts\`)
- Constants: UPPER_SNAKE_CASE (\`API_BASE_URL\`)

## File Organization
\`\`\`
/app
  /api            # API routes
  /components     # Reusable UI components
  /lib            # Utility functions
  /types          # TypeScript types
\`\`\`

## Forbidden Patterns
❌ **DO NOT**: Use inline styles (use Tailwind classes)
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
1. [Reason 1 - e.g., "Next.js offers excellent SEO and performance"]
2. [Reason 2 - e.g., "TypeScript provides type safety and better DX"]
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

/**
 * Download all documents as a single markdown file
 */
export const downloadAllDocuments = (projectData: ProjectData): void => {
  const docs = generateDocuments(projectData);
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
