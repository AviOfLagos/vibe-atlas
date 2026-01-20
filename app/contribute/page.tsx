import React from 'react';
import { toolsData } from '@/lib/toolsData';
import Link from 'next/link';
import * as LucideIcons from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contribute to VibeAtlas - Open Source AI Tools',
  description: 'Join the VibeAtlas community. Pick an Open Bounty and build an AI tool using Next.js 16 and the Vercel AI SDK.',
};

export default function ContributePage() {
  const openBounties = toolsData.filter(t => t.status === 'coming_soon');

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      {/* Hero */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 tracking-tight">
          Build the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">OS for AI</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          We don't care if you write code by hand or with Claude. We care about shipping utility.
          <br />
          <span className="font-semibold text-gray-900">Pick a bounty below and start building.</span>
        </p>
        
        <div className="flex justify-center gap-4">
          <a
            href="https://github.com/avi-of-lagos/vibe-atlas"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-lg font-bold hover:bg-gray-800 transition-colors"
          >
            <LucideIcons.Github className="w-5 h-5" />
            Fork Repository
          </a>
          <a
            href="#bounties"
            className="inline-flex items-center gap-2 bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-bold hover:bg-gray-50 transition-colors"
          >
            View Bounties
          </a>
        </div>
      </div>

      {/* Philosophy Section */}
      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-8 mb-20 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-blue-900 mb-4 flex items-center gap-2">
          <LucideIcons.Sparkles className="w-6 h-6 text-blue-600" />
          The VibeCoding Philosophy
        </h2>
        <p className="text-blue-800 mb-4">
          Most open source projects gatekeep contributions with complex style guides. We are different.
        </p>
        <ul className="space-y-2 text-blue-700">
          <li className="flex items-center gap-2">
            <LucideIcons.Check className="w-4 h-4" />
            <strong>AI-Generated Code?</strong> Yes, please. Just make sure it works.
          </li>
          <li className="flex items-center gap-2">
            <LucideIcons.Check className="w-4 h-4" />
            <strong>Messy commits?</strong> We squash merge anyway.
          </li>
          <li className="flex items-center gap-2">
            <LucideIcons.Check className="w-4 h-4" />
            <strong>Junior Dev?</strong> Welcome home.
          </li>
        </ul>
      </div>

      {/* Open Bounties Grid */}
      <div id="bounties">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
          <LucideIcons.Target className="w-8 h-8 text-red-500" />
          Open Bounties <span className="text-sm font-normal text-gray-500 bg-gray-100 px-3 py-1 rounded-full ml-auto">{openBounties.length} available</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {openBounties.map((tool) => {
            const Icon = (LucideIcons as any)[tool.icon] || LucideIcons.Box;
            const hasBlueprint = !!tool.implementation;

            return (
              <div key={tool.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow bg-white flex flex-col h-full">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <Icon className="w-6 h-6 text-gray-700" />
                  </div>
                  {hasBlueprint && (
                    <span className={`text-xs font-bold px-2 py-1 rounded-full border ${
                      tool.implementation?.difficulty === 'Easy' ? 'bg-green-50 text-green-700 border-green-100' :
                      tool.implementation?.difficulty === 'Medium' ? 'bg-yellow-50 text-yellow-700 border-yellow-100' :
                      'bg-red-50 text-red-700 border-red-100'
                    }`}>
                      {tool.implementation?.difficulty}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">{tool.name}</h3>
                <p className="text-gray-600 text-sm mb-6 flex-grow">{tool.shortDescription}</p>

                {hasBlueprint ? (
                  <div className="mb-6 bg-gray-50 p-3 rounded-md border border-gray-100">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Blueprint Spec</p>
                    <ul className="space-y-1">
                      {tool.implementation?.techDetails.slice(0, 2).map((detail, idx) => (
                        <li key={idx} className="text-xs text-gray-700 flex items-start gap-1">
                          <span className="block w-1 h-1 bg-gray-400 rounded-full mt-1.5 flex-shrink-0" />
                          {detail}
                        </li>
                      ))}
                      {tool.implementation && tool.implementation.techDetails.length > 2 && (
                         <li className="text-xs text-blue-600 italic">+ {tool.implementation.techDetails.length - 2} more specs</li>
                      )}
                    </ul>
                  </div>
                ) : (
                   <div className="mb-6 bg-gray-50 p-3 rounded-md border border-gray-100 text-center text-xs text-gray-500 italic">
                     No spec yet. Be the architect.
                   </div>
                )}

                <Link
                  href={`/tools/${tool.slug}`}
                  className="mt-auto w-full block text-center bg-gray-900 text-white font-semibold py-2 rounded-lg hover:bg-gray-800 transition-colors"
                >
                  View Blueprint & Build
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
