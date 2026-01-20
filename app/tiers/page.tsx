import React from 'react';
import { Clock, CheckSquare, Zap } from 'lucide-react';

export const metadata = {
  title: 'Progressive Disclosure | VibeAtlas',
  description: 'Choose the right level of documentation for your project timeline.',
};

/**
 * TiersPage (Progressive Disclosure)
 * 
 * Helps users choose how much context to generate based on their time constraints.
 */
export default function TiersPage() {
  const tiers = [
    {
      name: "Minimalist",
      time: "5 Minutes",
      icon: <Zap className="w-8 h-8 text-yellow-500" />,
      description: "For hackathons or quick prototypes. Just the absolute essentials to keep AI on track.",
      includes: [
        "1-Page PRD (Objective + 3 Features)",
        "Basic TRD (Tech Stack only)",
        "The \"Session Start Prompt\"",
        "1 Key Architecture Decision (ADR)"
      ],
      idealFor: "Hackathons, weekend projects, scripts"
    },
    {
      name: "Recommended",
      time: "15 Minutes",
      icon: <CheckSquare className="w-8 h-8 text-blue-500" />,
      description: "The sweet spot. 80% of the value for 20% of the effort. Standard for most pro devs.",
      includes: [
        "Full PRD (User Stories + Metrics)",
        "Detailed TRD (API Specs)",
        "3 Critical ADRs",
        "Coding Standards (Linting/Style)",
        "Session Prompt"
      ],
      idealFor: "Production features, MVPs, team collaboration",
      recommended: true
    },
    {
      name: "Comprehensive",
      time: "1 Hour+",
      icon: <Clock className="w-8 h-8 text-purple-500" />,
      description: "For rigorous engineering. When correctness is non-negotiable and safety is paramount.",
      includes: [
        "Everything in Recommended",
        "Edge Case Documentation",
        "Security & Compliance Specs",
        "Full Testing Strategy",
        "User Flow Diagrams (Mermaid)"
      ],
      idealFor: "Fintech, Healthcare, Enterprise Systems"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Documentation Level</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          "I don't have time for docs" is the #1 reason for AI tech debt. 
          Pick a tier that fits your schedule. Even 5 minutes makes a difference.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {tiers.map((tier) => (
          <div key={tier.name} className={`relative bg-white rounded-2xl shadow-sm border-2 p-8 transition-all hover:shadow-xl ${tier.recommended ? 'border-blue-500 ring-4 ring-blue-50/50 scale-105 z-10' : 'border-gray-200 hover:border-gray-300'}`}>
            {tier.recommended && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold tracking-wide uppercase">
                Most Popular
              </div>
            )}
            
            <div className="mb-6 flex justify-center">
              <div className={`p-4 rounded-full bg-gray-50 ${tier.recommended ? 'bg-blue-50' : ''}`}>
                {tier.icon}
              </div>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 text-center mb-2">{tier.name}</h3>
            <div className="text-center mb-6">
              <span className="text-lg font-semibold text-gray-500">{tier.time} Setup</span>
            </div>

            <p className="text-gray-600 text-center mb-8 h-16">
              {tier.description}
            </p>

            <div className="space-y-4 mb-8">
              <h4 className="font-bold text-xs uppercase tracking-wider text-gray-400">Includes</h4>
              <ul className="space-y-3">
                {tier.includes.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-gray-700">
                    <span className="text-green-500 font-bold">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-gray-100">
               <p className="text-xs text-center text-gray-500">
                 <strong>Best for:</strong> {tier.idealFor}
               </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
