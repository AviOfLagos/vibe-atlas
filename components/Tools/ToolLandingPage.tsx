'use client';

import React from 'react';
import { ToolData } from '@/lib/types';
import * as LucideIcons from 'lucide-react';
import Link from 'next/link';

interface Props {
  tool: ToolData;
}

export default function ToolLandingPage({ tool }: Props) {
  // Dynamic Icon
  const Icon = (LucideIcons as any)[tool.icon] || LucideIcons.Wrench;

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center p-4 bg-blue-50 rounded-2xl mb-6">
          <Icon className="w-12 h-12 text-blue-600" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          {tool.name}
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          {tool.content.problem} <br/>
          <span className="font-semibold text-blue-600">This tool solves that.</span>
        </p>
        
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 max-w-md mx-auto relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-bl-lg z-10">
            COMING SOON
          </div>
          <h3 className="font-bold text-lg mb-2">Get Early Access</h3>
          <p className="text-sm text-gray-500 mb-4">
            Be the first to use the {tool.name}. We're launching next week!
          </p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
            />
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-blue-700 transition-colors">
              Notify Me
            </button>
          </div>
        </div>
      </div>

      {/* Blueprint Spec Section (For Contributors) */}
      {tool.status === 'coming_soon' && tool.implementation && (
        <div className="mb-16 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-8 text-white relative overflow-hidden ring-4 ring-gray-100 shadow-2xl">
           <div className="relative z-10">
             <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-gray-700 pb-6">
               <div>
                 <div className="inline-flex items-center gap-2 bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2 border border-yellow-500/30">
                   <LucideIcons.Hammer className="w-3 h-3" />
                   Open Bounty
                 </div>
                 <h2 className="text-2xl font-bold text-white">Build This Tool</h2>
                 <p className="text-gray-400 mt-1">Ready to contribute? Here is the implementation spec.</p>
               </div>
               
               <div className="flex items-center gap-4">
                 <div className="text-right">
                   <p className="text-xs text-gray-500 uppercase tracking-wide font-bold">Difficulty</p>
                   <p className={`font-bold ${
                     tool.implementation.difficulty === 'Easy' ? 'text-green-400' : 
                     tool.implementation.difficulty === 'Medium' ? 'text-yellow-400' : 'text-red-400'
                   }`}>{tool.implementation.difficulty}</p>
                 </div>
                 <a 
                   href="https://github.com/avi-of-lagos/vibe-atlas"
                   target="_blank"
                   rel="noopener noreferrer"
                   className="bg-white text-gray-900 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors flex items-center gap-2"
                 >
                   <LucideIcons.Github className="w-5 h-5" />
                   Start Building
                 </a>
               </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
               <div>
                 <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                   <LucideIcons.Code2 className="w-4 h-4" />
                   Tech Stack Advice
                 </h3>
                 <ul className="space-y-3">
                   {tool.implementation.techDetails.map((detail, idx) => (
                     <li key={idx} className="flex items-start gap-3 text-gray-300 text-sm">
                       <LucideIcons.CheckSquare className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                       {detail}
                     </li>
                   ))}
                 </ul>
               </div>

               <div>
                 <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                   <LucideIcons.LayoutTemplate className="w-4 h-4" />
                   Expected UI
                 </h3>
                 <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 text-sm text-gray-300 italic leading-relaxed">
                   "{tool.implementation.uiMockup}"
                 </div>
               </div>
             </div>
           </div>
           
           {/* Background Decoration */}
           <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
           <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
      )}

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <LucideIcons.Zap className="w-5 h-5 text-yellow-500" />
            Key Features
          </h3>
          <ul className="space-y-3">
            {tool.content.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3 text-gray-700">
                <LucideIcons.CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-blue-50 p-8 rounded-2xl border border-blue-100">
          <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">
            <LucideIcons.TrendingUp className="w-5 h-5 text-blue-600" />
            The Advantage
          </h3>
          <p className="text-blue-800 leading-relaxed text-lg font-medium">
            {tool.content.comparison}
          </p>
          <div className="mt-6 pt-6 border-t border-blue-200">
             <p className="text-sm text-blue-600">
               Unlike other tools, VibeAtlas tools are designed for solo developers and small teams who need speed without complex setup.
             </p>
          </div>
        </div>
      </div>

      {/* FAQ / Content SEO */}
      {tool.content.faq.length > 0 && (
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4 max-w-3xl mx-auto">
            {tool.content.faq.map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg border border-gray-200">
                <h4 className="font-bold text-gray-900 mb-2">{item.q}</h4>
                <p className="text-gray-600">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Related Tools */}
      <div className="text-center pt-12 border-t border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Explore Active Tools</h3>
        <Link 
          href="/tools/token-calculator"
          className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-gray-300 rounded-lg hover:border-blue-500 hover:text-blue-600 transition-all font-medium"
        >
          <LucideIcons.Calculator className="w-4 h-4" />
          Token Calculator (Active)
        </Link>
      </div>
    </div>
  );
}
