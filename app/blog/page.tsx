import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { Newspaper, ChevronRight, User, Calendar } from 'lucide-react';

export const metadata: Metadata = {
  title: 'AI Engineering Blog - VibeAtlas',
  description: 'News, tutorials, and updates on AI engineering, Large Language Models, and the VibeAtlas platform.',
};

const BLOG_POSTS = [
  {
    id: 1,
    slug: 'introducing-vibe-atlas',
    title: 'Introducing VibeAtlas: The OS for AI Engineering',
    excerpt: 'Why we are building an open-source alternative to expensive AI developer tools. Privacy-first, local-first, and built for builders.',
    author: 'Avi',
    date: 'Jan 20, 2026',
    category: 'Announcements',
  },
  {
    id: 2,
    slug: 'why-vibe-coding-wins',
    title: 'Why "Vibe Coding" is the Future of Software',
    excerpt: 'AI assistants aren\'t just autocomplete. They are junior developers. Here is how to embrace the chaos and ship faster.',
    author: 'Atlas',
    date: 'Jan 18, 2026',
    category: 'Opinion',
  },
  {
    id: 3,
    slug: 'token-counting-guide',
    title: 'The Ultimate Guide to LLM Token Counting in 2026',
    excerpt: 'Understanding BPE tokenizers, overhead costs, and how to save 30% on your OpenAI bill with smart context management.',
    author: 'Avi',
    date: 'Jan 15, 2026',
    category: 'Engineering',
  }
];

export default function BlogPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">
          AI Engineering <span className="text-blue-600">News</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Insights, updates, and rants about the state of AI development.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {BLOG_POSTS.map((post) => (
          <article key={post.id} className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
            <div className="p-6 flex-1">
              <div className="text-xs font-bold text-blue-600 uppercase tracking-wide mb-3">
                {post.category}
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition-colors">
                <Link href={`#`}>{post.title}</Link>
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {post.excerpt}
              </p>
            </div>
            
            <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                {post.author}
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {post.date}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-16 text-center">
        <p className="text-gray-500 italic">More posts coming soon.</p>
      </div>
    </div>
  );
}
