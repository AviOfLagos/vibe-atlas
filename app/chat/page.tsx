import React from 'react';
import ChatInterface from '@/components/Chat/ChatInterface';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Context Chat',
  description: 'Interactive AI assistant to help you generate project documentation.',
};

export default function ChatPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Context Assistant</h1>
        <p className="text-gray-600">
          Chat with our AI to generate tailored documentation. It knows the research-backed patterns 
          for reducing hallucinations and scope creep.
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ChatInterface />
        </div>
        
        <div className="space-y-6">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h3 className="font-bold text-blue-900 mb-2">💡 Tips</h3>
            <ul className="text-sm text-blue-800 space-y-2 list-disc pl-4">
              <li>"Help me setup docs for a new project"</li>
              <li>"AI keeps giving wrong suggestions - how do I fix it?"</li>
              <li>"Generate documentation for an existing project"</li>
              <li>"I don't have time for full docs - what's the minimum?"</li>
            </ul>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-2">Why Chat?</h3>
            <p className="text-sm text-gray-600">
              Conversational interfaces allow for iterative refinement. 
              The AI can ask you clarifying questions (the "Discovery" phase) 
              which research shows leads to 70% better outcomes than generic templates.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
