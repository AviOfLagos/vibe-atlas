import React from 'react';
import Link from 'next/link';
import * as LucideIcons from 'lucide-react';
import { toolsData } from '@/lib/toolsData';

export const metadata = {
  title: 'AI Developer Tools Hub | VibeAtlas',
  description: 'Collection of free tools for AI engineering: Token counters, prompt testers, debuggers, and data generators.',
};

export default function ToolsHubPage() {
  const categories = Array.from(new Set(toolsData.map(t => t.category)));

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          AI Engineering Toolkit
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          Essential utilities for building, testing, and monitoring LLM applications. 
          Open source and privacy-focused.
        </p>

        {/* Contribution CTA */}
        <div className="inline-flex items-center gap-4 bg-blue-50 border border-blue-100 rounded-full px-6 py-2 transition-all hover:bg-blue-100 hover:border-blue-200">
          <span className="text-sm text-blue-800 font-medium">Have an idea for a tool?</span>
          <a 
            href="https://github.com/avi-of-lagos/vibe-atlas/blob/main/CONTRIBUTING.md" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm font-bold text-blue-600 flex items-center gap-1 hover:underline"
          >
            Submit a Community Tool <LucideIcons.ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="space-y-16">
        {categories.map((category) => (
          <div key={category}>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2 border-b border-gray-200 pb-2">
              {category === 'Development' && <LucideIcons.Code2 className="text-blue-600" />}
              {category === 'Monitoring' && <LucideIcons.Activity className="text-green-600" />}
              {category === 'Data' && <LucideIcons.Database className="text-purple-600" />}
              {category === 'Utilities' && <LucideIcons.Wrench className="text-orange-600" />}
              {category === 'Debugging' && <LucideIcons.Bug className="text-red-600" />}
              {category}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {toolsData.filter(t => t.category === category).map((tool) => {
                const Icon = (LucideIcons as any)[tool.icon] || LucideIcons.Box;
                
                return (
                  <Link 
                    key={tool.id} 
                    href={`/tools/${tool.slug}`}
                    className="group block h-full"
                  >
                    <div className="bg-white rounded-xl border border-gray-200 p-6 h-full transition-all duration-200 hover:shadow-lg hover:border-blue-300 relative overflow-hidden">
                      {tool.status === 'coming_soon' && (
                        <div className="absolute top-3 right-3">
                           <span className="bg-yellow-100 text-yellow-800 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wide">
                             Coming Soon
                           </span>
                        </div>
                      )}
                      
                      <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-50 transition-colors">
                        <Icon className="w-6 h-6 text-gray-600 group-hover:text-blue-600" />
                      </div>
                      
                      <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {tool.name}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {tool.shortDescription}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
