import React from 'react';
import Link from 'next/link';

/**
 * Footer Component
 * 
 * Standard footer with links and copyright.
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase mb-4">
              VibeAtlas
            </h3>
            <p className="text-base text-gray-500 max-w-xs">
              Research-backed context management for AI-assisted development. Stop vibe coding, start building systematically.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 col-span-1 md:col-span-2">
            
            {/* Column 1: Development */}
            <div>
              <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase mb-4">
                Development
              </h3>
              <ul className="space-y-3">
                <li><Link href="/tools/token-calculator" className="text-base text-gray-500 hover:text-blue-600">Token Cost Calc</Link></li>
                <li><Link href="/tools/prompt-tester" className="text-base text-gray-500 hover:text-blue-600">Prompt A/B Tester</Link></li>
                <li><Link href="/tools/prompt-diff-viewer" className="text-base text-gray-500 hover:text-blue-600">Prompt Diff View</Link></li>
                <li><Link href="/tools/response-debugger" className="text-base text-gray-500 hover:text-blue-600">Response Debugger</Link></li>
              </ul>
            </div>

            {/* Column 2: Data & Monitoring */}
            <div>
               <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase mb-4">
                 Data/Monitor
               </h3>
               <ul className="space-y-3">
                 <li><Link href="/tools/api-latency-tracker" className="text-base text-gray-500 hover:text-blue-600">Latency Tracker</Link></li>
                 <li><Link href="/tools/structured-output-validator" className="text-base text-gray-500 hover:text-blue-600">JSON Validator</Link></li>
                 <li><Link href="/tools/context-window-visualizer" className="text-base text-gray-500 hover:text-blue-600">Context Visualizer</Link></li>
                 <li><Link href="/tools/finetuning-cost-estimator" className="text-base text-gray-500 hover:text-blue-600">Fine-Tuning Calc</Link></li>
               </ul>
            </div>

            {/* Column 3: Platform */}
            <div>
              <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase mb-4">
                Platform
              </h3>
              <ul className="space-y-3">
                <li><Link href="/" className="text-base text-gray-500 hover:text-gray-900">Doc Generator</Link></li>
                <li><Link href="/chat" className="text-base text-gray-500 hover:text-gray-900">AI Chat</Link></li>
                <li><Link href="/tools" className="text-base text-gray-500 hover:text-gray-900">Tools Hub</Link></li>
              </ul>
            </div>

            {/* Column 4: Community */}
            <div>
              <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase mb-4">
                Community
              </h3>
              <ul className="space-y-3">
                <li><Link href="/contribute" className="text-base text-gray-500 hover:text-gray-900">Contribute <span className="text-xs text-blue-600 font-bold bg-blue-50 px-1.5 py-0.5 rounded ml-1">NEW</span></Link></li>
                <li><Link href="/community" className="text-base text-gray-500 hover:text-gray-900">Roadmap</Link></li>
                <li><Link href="/blog" className="text-base text-gray-500 hover:text-gray-900">AI News</Link></li>
                <li>
                  <a href="https://github.com/avi-of-lagos/vibe-atlas" target="_blank" rel="noopener noreferrer" className="text-base text-gray-500 hover:text-gray-900">
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-base text-gray-400">
            &copy; {currentYear} VibeAtlas. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <span className="text-sm text-gray-400 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              v2.0 (Next.js 16 + AI SDK)
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
