import React from 'react';
import TokenCalculator from '@/components/Tools/TokenCalculator';
import { Metadata } from 'next';
import { HelpCircle, DollarSign, Cpu, Layers } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Free AI Token Counter & Cost Calculator (GPT-4o, Claude 3.5, Gemini)',
  description: 'Calculate token usage for LLM prompts instantly. Compare API costs for OpenAI, Anthropic, Google, and Meta models. Features conversation mode, budget alerts, and CSV export. Updated for 2026 pricing.',
  keywords: ['token counter', 'LLM cost calculator', 'GPT-4o pricing', 'Claude 3.5 token count', 'Gemini 1.5 pricing', 'AI budget calculator', 'openai token estimator'],
  openGraph: {
    title: 'Free AI Token Counter & Cost Calculator',
    description: 'Stop overpaying for AI APIs. Calculate tokens and estimated costs for GPT-4, Claude 3.5, and more.',
    type: 'website',
  }
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  'name': 'VibeAtlas Token Calculator',
  'applicationCategory': 'DeveloperApplication',
  'operatingSystem': 'Web',
  'offers': {
    '@type': 'Offer',
    'price': '0',
    'priceCurrency': 'USD'
  },
  'featureList': 'Token counting, API cost estimation, Budget alerts, CSV export'
};

export default function TokenToolsPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <div className="mb-8 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
          AI Token Counter & Cost Estimator
        </h1>
        <p className="text-xl text-gray-600">
          Accurately calculate context window usage and estimate API billing for the latest 2026 Large Language Models.
        </p>
      </div>
      
      <div className="mb-16">
        <TokenCalculator />
      </div>

      {/* SEO Content Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-12">
          
          <section className="prose max-w-none">
            <h2 className="flex items-center gap-2 text-2xl font-bold text-gray-900">
              <Cpu className="text-blue-600" />
              How Token Counting Works
            </h2>
            <p className="text-gray-700">
              Large Language Models (LLMs) like GPT-4 and Claude do not read text as words. Instead, they convert text into chunks called <strong>tokens</strong>. 
              A useful rule of thumb is that 1 token is approximately 0.75 words, or 4 characters of English text. However, this varies by model tokenizer.
            </p>
            <p className="text-gray-700">
              Our calculator uses the <code>gpt-tokenizer</code> library (based on OpenAI's <code>cl100k_base</code> encoding), which is the standard for modern models like GPT-4o, Llama 3, and Mistral.
            </p>
          </section>

          <section className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
            <h2 className="flex items-center gap-2 text-2xl font-bold text-gray-900 mb-6">
              <DollarSign className="text-green-600" />
              2026 LLM Pricing Guide
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-100 text-gray-600 uppercase font-bold">
                  <tr>
                    <th className="px-4 py-3 rounded-tl-lg">Model</th>
                    <th className="px-4 py-3">Provider</th>
                    <th className="px-4 py-3">Input ($/1M)</th>
                    <th className="px-4 py-3 rounded-tr-lg">Output ($/1M)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr><td className="px-4 py-3 font-medium">GPT-4o</td><td className="px-4 py-3 text-gray-500">OpenAI</td><td className="px-4 py-3">$2.50</td><td className="px-4 py-3">$10.00</td></tr>
                  <tr><td className="px-4 py-3 font-medium">Claude 3.5 Sonnet</td><td className="px-4 py-3 text-gray-500">Anthropic</td><td className="px-4 py-3">$3.00</td><td className="px-4 py-3">$15.00</td></tr>
                  <tr><td className="px-4 py-3 font-medium">Gemini 1.5 Pro</td><td className="px-4 py-3 text-gray-500">Google</td><td className="px-4 py-3">$1.25</td><td className="px-4 py-3">$5.00</td></tr>
                  <tr><td className="px-4 py-3 font-medium">DeepSeek Coder V2</td><td className="px-4 py-3 text-gray-500">DeepSeek</td><td className="px-4 py-3">$0.14</td><td className="px-4 py-3">$0.28</td></tr>
                  <tr><td className="px-4 py-3 font-medium">Llama 3.1 405B</td><td className="px-4 py-3 text-gray-500">Meta (Hosted)</td><td className="px-4 py-3">$3.00</td><td className="px-4 py-3">$3.00</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-500 mt-4 text-center">
              * Prices are estimates based on official API documentation as of Jan 2026. Actual billing may vary by provider implementation (Groq, Together AI, Fireworks, etc.).
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="flex items-center gap-2 text-2xl font-bold text-gray-900">
              <HelpCircle className="text-purple-600" />
              Frequently Asked Questions
            </h2>
            
            <div className="border border-gray-200 rounded-lg p-5 hover:border-blue-300 transition-colors">
              <h3 className="font-bold text-lg text-gray-900 mb-2">What counts as "Context Window"?</h3>
              <p className="text-gray-600">
                Your context window is the sum of your Input Tokens (prompt + system instructions + chat history) AND your Output Tokens (the AI's response). 
                If you exceed the model's limit (e.g., 128k for GPT-4o), the model will "forget" the beginning of the conversation.
              </p>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-5 hover:border-blue-300 transition-colors">
              <h3 className="font-bold text-lg text-gray-900 mb-2">Why use Conversation Mode?</h3>
              <p className="text-gray-600">
                Simple text counters underestimate tokens for chat apps. APIs like OpenAI inject special formatting tokens (<code className="bg-gray-100 px-1 rounded">{'<|start|>'}</code>, <code className="bg-gray-100 px-1 rounded">{'role'}</code>) for every message. 
                Our Conversation Mode adds this "overhead" logic to give you a developer-grade estimate.
              </p>
            </div>

            <div className="border border-gray-200 rounded-lg p-5 hover:border-blue-300 transition-colors">
              <h3 className="font-bold text-lg text-gray-900 mb-2">How can I reduce my API costs?</h3>
              <p className="text-gray-600">
                1. Use concise system prompts.<br/>
                2. Summarize conversation history instead of sending full transcripts.<br/>
                3. Use cheaper models (e.g., GPT-4o Mini or Gemini Flash) for simple tasks.<br/>
                4. Use our <strong>Budget Alert</strong> feature above to track costs before they happen.
              </p>
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
           <div className="bg-blue-600 text-white p-6 rounded-2xl shadow-lg">
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                <Layers className="w-5 h-5" />
                Context Limits (2026)
              </h3>
              <ul className="space-y-4">
                <li className="flex justify-between items-center border-b border-white/20 pb-2">
                  <span>Gemini 1.5 Pro</span>
                  <span className="font-mono font-bold bg-white/20 px-2 py-1 rounded text-sm">2,000,000</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/20 pb-2">
                  <span>Claude 3.5 Sonnet</span>
                  <span className="font-mono font-bold bg-white/20 px-2 py-1 rounded text-sm">200,000</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/20 pb-2">
                  <span>GPT-4o</span>
                  <span className="font-mono font-bold bg-white/20 px-2 py-1 rounded text-sm">128,000</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/20 pb-2">
                  <span>Llama 3.1 405B</span>
                  <span className="font-mono font-bold bg-white/20 px-2 py-1 rounded text-sm">128,000</span>
                </li>
              </ul>
              <div className="mt-6 text-sm opacity-90">
                Tip: Gemini has the largest context window, perfect for analyzing entire codebases or books.
              </div>
           </div>

           <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
             <h3 className="font-bold text-gray-900 mb-4">Popular Tools</h3>
             <ul className="space-y-2 text-sm text-gray-600">
               <li>• <a href="#" className="hover:text-blue-600">OpenAI Tokenizer (Official)</a></li>
               <li>• <a href="#" className="hover:text-blue-600">Anthropic Pricing Page</a></li>
               <li>• <a href="#" className="hover:text-blue-600">HuggingFace Leaderboard</a></li>
             </ul>
           </div>
        </div>
      </div>
    </div>
  );
}
