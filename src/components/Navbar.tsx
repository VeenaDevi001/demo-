/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Youtube, Send } from 'lucide-react';
import { Page } from '../types';
import WolfLogo from './WolfLogo';

interface NavbarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

export default function Navbar({ currentPage, setCurrentPage }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', id: 'home' as Page },
    { label: 'Explore Airdrops', id: 'airdrops' as Page },
    { label: 'About Us', id: 'about' as Page },
    { label: 'Contact', id: 'contact' as Page }
  ];

  const handleNavClick = (pageId: Page) => {
    setCurrentPage(pageId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/40 backdrop-blur-md border-b border-white/10 py-3 shadow-[0_8px_32px_0_rgba(109,40,217,0.1)]'
          : 'bg-black/10 backdrop-blur-md border-b border-white/5 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Brand */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <WolfLogo size={44} glow={scrolled} />
            <div>
              <span className="font-extrabold text-xl tracking-wider text-white group-hover:text-amber-400 transition-colors">
                REAL DROP <span className="text-[#FBBF24] group-hover:text-white transition-colors">HUNTER</span>
              </span>
              <span className="block text-[9px] font-mono tracking-[0.25em] text-[#9333EA]">RDH NETWORK</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex space-x-1 bg-white/5 p-1 rounded-full border border-white/10 backdrop-blur-md">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`px-5 py-2 rounded-full text-sm font-medium tracking-wide transition-all duration-200 ${
                  currentPage === item.id
                    ? 'bg-white text-[#0B0B0B] font-semibold shadow-lg outline-none'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center space-x-3">
            <a
              href="https://t.me" // Telegram placeholder
              target="_blank"
              rel="noopener noreferrer"
              id="cta-join-telegram"
              className="flex items-center space-x-1.5 px-4 py-2 bg-transparent border border-[#6D28D9] hover:bg-[#6D28D9]/20 text-white text-xs font-semibold rounded-full transition-all shadow-md"
            >
              <Send size={14} className="fill-white" />
              <span>Telegram</span>
              <ArrowUpRight size={12} className="opacity-70" />
            </a>
            <a
              href="https://youtube.com" // YouTube placeholder
              target="_blank"
              rel="noopener noreferrer"
              id="cta-subscribe-youtube"
              className="flex items-center space-x-1.5 px-4 py-2 bg-[#FBBF24] hover:brightness-110 text-[#0B0B0B] text-xs font-extrabold rounded-full transition-all shadow-md shadow-[#FBBF24]/20"
            >
              <Youtube size={14} />
              <span>YouTube</span>
              <ArrowUpRight size={12} className="opacity-70" />
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/10 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div 
          id="mobile-navigation-drawer"
          className="md:hidden absolute top-20 left-0 right-0 bg-black/90 border-b border-white/10 px-4 py-6 space-y-4 shadow-2xl backdrop-blur-lg animate-fade-in"
        >
          <div className="space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-3 rounded-lg text-base font-semibold transition-all ${
                  currentPage === item.id
                    ? 'bg-gradient-to-r from-[#6D28D9] to-indigo-700 text-white border-l-4 border-[#FBBF24] pl-4'
                    : 'text-gray-300 hover:text-white hover:bg-white/5 pl-2'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            <a
              href="https://t.me"
              target="_blank"
              rel="noopener noreferrer"
              id="mobile-cta-telegram"
              className="flex items-center justify-center space-x-2 px-4 py-3 border border-[#6D28D9] hover:bg-[#6D28D9]/20 text-white rounded-full text-sm font-bold w-full"
            >
              <Send size={16} className="fill-white" />
              <span>Telegram Channel</span>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              id="mobile-cta-youtube"
              className="flex items-center justify-center space-x-2 px-4 py-3 bg-[#FBBF24] hover:brightness-110 text-black rounded-full text-sm font-bold w-full"
            >
              <Youtube size={16} />
              <span>YouTube Channel</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
