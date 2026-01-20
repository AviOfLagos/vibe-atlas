'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Rocket, Menu, X, BookOpen, MessageSquare, Home, Info, Calculator, Github } from 'lucide-react';
import WizardModal from '@/components/Wizard/WizardModal';

/**
 * Top Navigation Component
 * 
 * Responsive navigation bar with mobile menu and "Setup Project" CTA.
 * Uses client-side state for mobile menu functionality.
 */
const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showWizard, setShowWizard] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', href: '/', icon: <Home className="w-4 h-4" /> },
    { name: 'Chat', href: '/chat', icon: <MessageSquare className="w-4 h-4" /> },
  ];

  const isActive = (path: string) => pathname === path;

  return (
    <>
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-40 bg-opacity-90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            {/* Logo and Brand */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center gap-2 group">
                <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white p-1.5 rounded-lg shadow-sm group-hover:shadow-md transition-all">
                  <Rocket className="w-5 h-5" />
                </div>
                <span className="font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-700">
                  VibeAtlas
                </span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  {link.icon}
                  {link.name}
                </Link>
              ))}

              {/* Tools Dropdown */}
              <div className="relative group">
                <button className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50">
                  <Calculator className="w-4 h-4" />
                  Tools
                </button>
                <div className="absolute left-0 mt-0 w-48 bg-white rounded-md shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="py-1">
                    <Link href="/tools" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 font-semibold border-b border-gray-100">
                      All Tools
                    </Link>
                    <Link href="/tools/token-calculator" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      Token Calculator
                    </Link>
                    <Link href="/tiers" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      Doc Levels
                    </Link>
                  </div>
                </div>
              </div>

              {/* GitHub Link */}
              <a
                href="https://github.com/avi-of-lagos/vibe-atlas"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-gray-900 transition-colors"
                aria-label="GitHub Repository"
              >
                <Github className="w-5 h-5" />
              </a>
              
              <button
                onClick={() => setShowWizard(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors shadow-sm hover:shadow flex items-center gap-2"
              >
                Setup New Project
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              >
                <span className="sr-only">Open main menu</span>
                {isMobileMenuOpen ? (
                  <X className="block w-6 h-6" aria-hidden="true" />
                ) : (
                  <Menu className="block w-6 h-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-100">
            <div className="pt-2 pb-3 space-y-1 px-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-md text-base font-medium flex items-center gap-3 ${
                    isActive(link.href)
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  {link.icon}
                  {link.name}
                </Link>
              ))}
              <button
                onClick={() => {
                  setShowWizard(true);
                  setIsMobileMenuOpen(false);
                }}
                className="w-full mt-4 flex items-center justify-center gap-2 px-4 py-2 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-blue-600 hover:bg-blue-700"
              >
                <Rocket className="w-4 h-4" />
                Setup New Project
              </button>
            </div>
          </div>
        )}
      </nav>

      <WizardModal isOpen={showWizard} onClose={() => setShowWizard(false)} />
    </>
  );
};

export default Navigation;
