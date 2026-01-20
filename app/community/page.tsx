import React from 'react';
import { Metadata } from 'next';
import { MessageSquare, Twitter, Users, Map } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Community & Roadmap - VibeAtlas',
  description: 'Join the VibeAtlas community. See our roadmap, join the Discord, and help shape the future of AI engineering tools.',
};

const ROADMAP = [
  {
    quarter: 'Q1 2026',
    status: 'In Progress',
    items: [
      'Token Calculator (Released)',
      'Prompt A/B Tester (Design Phase)',
      'Community Hub Launch (Done)',
    ]
  },
  {
    quarter: 'Q2 2026',
    status: 'Planned',
    items: [
      'LLM Response Debugger',
      'VS Code Extension',
      'Team Accounts',
    ]
  },
  {
    quarter: 'Q3 2026',
    status: 'Future',
    items: [
      'Self-Hosted Enterprise Edition',
      'Custom LLM Providers',
    ]
  }
];

export default function CommunityPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-black text-gray-900 mb-6 font-mono">
          COMMUNITY & <span className="underline decoration-blue-500 decoration-4">ROADMAP</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          We build in public. Join the conversation and tell us what tools you need.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        <a href="#" className="bg-[#5865F2] rounded-2xl p-8 text-white hover:bg-[#4752C4] transition-colors flex items-center justify-between group">
          <div>
            <h3 className="text-2xl font-bold mb-2">Discord Server</h3>
            <p className="text-blue-100">Chat with 2,000+ AI engineers.</p>
          </div>
          <MessageSquare className="w-12 h-12 opacity-80 group-hover:scale-110 transition-transform" />
        </a>
        
        <a href="#" className="bg-[#1DA1F2] rounded-2xl p-8 text-white hover:bg-[#1A91DA] transition-colors flex items-center justify-between group">
          <div>
            <h3 className="text-2xl font-bold mb-2">Twitter / X</h3>
            <p className="text-blue-100">Follow for shipping updates.</p>
          </div>
          <Twitter className="w-12 h-12 opacity-80 group-hover:scale-110 transition-transform" />
        </a>
      </div>

      <div className="bg-white border border-gray-200 rounded-3xl p-8 md:p-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
          <Map className="w-6 h-6 text-gray-400" />
          Public Roadmap
        </h2>
        
        <div className="space-y-8 relative before:absolute before:left-4 md:before:left-1/2 before:top-12 before:bottom-0 before:w-0.5 before:bg-gray-100">
          {ROADMAP.map((phase, idx) => (
            <div key={idx} className={`relative flex flex-col md:flex-row gap-8 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
               {/* Timeline Dot */}
               <div className="absolute left-4 md:left-1/2 -ml-1.5 w-3 h-3 bg-blue-600 rounded-full ring-4 ring-white z-10 top-6" />
               
               <div className="flex-1 md:w-1/2" />
               
               <div className="flex-1 pl-12 md:pl-0">
                 <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                   <div className="flex items-center justify-between mb-4">
                     <h3 className="font-bold text-lg text-gray-900">{phase.quarter}</h3>
                     <span className={`text-xs font-bold px-2 py-1 rounded-full uppercase ${
                       phase.status === 'In Progress' ? 'bg-green-100 text-green-700' :
                       phase.status === 'Planned' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'
                     }`}>
                       {phase.status}
                     </span>
                   </div>
                   <ul className="space-y-2">
                     {phase.items.map((item, i) => (
                       <li key={i} className="text-gray-600 flex items-center gap-2">
                         <div className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                         {item}
                       </li>
                     ))}
                   </ul>
                 </div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
