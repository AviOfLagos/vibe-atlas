'use client';

import React from 'react';
import { BookOpen } from 'lucide-react';
import { researchSources } from '@/utils/constants';

interface ResearchLibraryProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * ResearchLibrary Component
 * 
 * Displays research sources and references in a responsive modal.
 * Mobile-First: Responsive grid layout, touch-friendly buttons.
 */
const ResearchLibrary: React.FC<ResearchLibraryProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="mb-8 bg-white border-2 border-blue-200 rounded-lg p-6 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-900">Research Sources & References</h2>
        <button
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700 text-xl w-8 h-8 flex items-center justify-center"
          aria-label="Close research sources"
        >
          ✕
        </button>
      </div>
      <p className="text-sm text-gray-600 mb-6">
        Click any link below to explore the original research papers, studies, and reports that back the recommendations in this tool.
      </p>
      <div className="space-y-6">
        {researchSources.map((category, idx) => (
          <div key={idx}>
            <h3 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-300 pb-2">
              {category.category}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {category.items.map((item, itemIdx) => (
                <a
                  key={itemIdx}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-4 border border-gray-200 rounded-lg hover:border-blue-400 hover:shadow-md transition-all group"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-blue-600 group-hover:text-blue-700 text-sm">
                      {item.title}
                    </h4>
                    <span className="text-blue-400 ml-2">↗</span>
                  </div>
                  <p className="text-xs text-gray-600">{item.description}</p>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

interface ResearchButtonProps {
  onClick: () => void;
  isOpen: boolean;
}

/**
 * ResearchButton Component
 * 
 * Toggle button to show/hide research sources.
 */
export const ResearchButton: React.FC<ResearchButtonProps> = ({ onClick, isOpen }) => {
  return (
    <button
      onClick={onClick}
      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors"
    >
      <BookOpen className="w-5 h-5" />
      {isOpen ? 'Hide' : 'View'} Research Sources
    </button>
  );
};

export default ResearchLibrary;
