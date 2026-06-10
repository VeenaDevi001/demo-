/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState } from 'react';
import { Youtube, Send, Twitter, Shield, Heart, CheckCircle2, ArrowRight } from 'lucide-react';
import { Page } from '../types';
import WolfLogo from './WolfLogo';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  // Newsletter logic
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubscribed(true);
      setEmail('');
    }, 1200);
  };

  const handleNavClick = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer-container" className="bg-black border-t border-violet-950 pt-16 pb-8 relative overflow-hidden">
      
      {/* Decorative Bottom Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-1/3 bg-[radial-gradient(ellipse_at_bottom,rgba(109,40,217,0.1),transparent)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Logo & Description Column (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-5">
            <div 
              onClick={() => handleNavClick('home')}
              className="flex items-center space-x-3 cursor-pointer group w-fit"
            >
              <WolfLogo size={42} glow={false} />
              <div>
                <span className="font-extrabold text-lg tracking-wider text-white group-hover:text-amber-400 transition-colors">
                  REAL DROP <span className="text-amber-400 group-hover:text-white transition-colors">HUNTER</span>
                </span>
                <span className="block text-[8px] font-mono tracking-[0.25em] text-violet-400">RDH NETWORK</span>
              </div>
            </div>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Real Drop Hunter is the ultimate Web3 high-integrity crypto airdrop aggregator & education platform. Hunt safely with community-led node walkthroughs, interactive checklist maps, and instant alerts.
            </p>
            <div className="flex items-center space-x-3">
              <a
                href="https://t.me"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="p-2 rounded-lg bg-zinc-950 hover:bg-violet-950 hover:text-white text-gray-400 border border-violet-900/10 transition-colors duration-250"
              >
                <Send size={16} className="fill-current" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="p-2 rounded-lg bg-zinc-950 hover:bg-violet-950 hover:text-white text-gray-400 border border-violet-900/10 transition-colors duration-250"
              >
                <Youtube size={16} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter/X"
                className="p-2 rounded-lg bg-zinc-950 hover:bg-violet-950 hover:text-white text-gray-400 border border-violet-900/10 transition-colors duration-250"
              >
                <Twitter size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links Column (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white text-xs uppercase font-mono tracking-widest font-extrabold text-amber-400">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <button
                  onClick={() => handleNavClick('home')}
                  id="footer-nav-home"
                  className="text-gray-400 hover:text-white transition-colors font-medium outline-none"
                >
                  Home Main
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('airdrops')}
                  id="footer-nav-airdrops"
                  className="text-gray-400 hover:text-white transition-colors font-medium outline-none"
                >
                  Airdrop database
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('about')}
                  id="footer-nav-about"
                  className="text-gray-400 hover:text-white transition-colors font-medium outline-none"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('contact')}
                  id="footer-nav-contact"
                  className="text-gray-400 hover:text-white transition-colors font-medium outline-none"
                >
                  Contact Support
                </button>
              </li>
            </ul>
          </div>

          {/* Community Portal Columns (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white text-xs uppercase font-mono tracking-widest font-extrabold text-amber-400">
              Ecosystem
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-gray-400">
              <li>
                <span className="block font-semibold text-white">YouTube walk-throughs:</span>
                <span className="block text-[11px] text-gray-500 mt-0.5">Custom video tutorials per project</span>
              </li>
              <li>
                <span className="block font-semibold text-white">Telegram Alerts:</span>
                <span className="block text-[11px] text-gray-500 mt-0.5">Instantly pushed snapshot alerts</span>
              </li>
              <li>
                <span className="block font-semibold text-white">Scam Screening:</span>
                <span className="block text-[11px] text-gray-500 mt-0.5">No phisings, real verified links only</span>
              </li>
            </ul>
          </div>

          {/* Interactive Newsletter subscription widget (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white text-xs uppercase font-mono tracking-widest font-extrabold text-amber-400">
              Airdrop Newsletter
            </h4>
            <p className="text-gray-450 text-xs leading-normal">
              Get the top 3 highest premium dynamic airdrop opportunities delivered directly to your inbox every Thursday.
            </p>

            {isSubscribed ? (
              <div id="newsletter-success" className="p-3 bg-violet-950/20 rounded-xl border border-violet-500/10 flex items-center space-x-2 text-amber-400">
                <CheckCircle2 size={16} className="text-amber-400 shrink-0" />
                <span className="text-[11px] font-semibold leading-none">Subscription secured. Welcome to the pack!</span>
              </div>
            ) : (
              <form id="newsletter-subscribe-form" onSubmit={handleSubscribe} className="relative flex items-center mt-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.com"
                  required
                  className="w-full bg-zinc-950 border border-violet-900/30 focus:border-violet-500/60 focus:ring-1 focus:ring-violet-500 outline-none text-xs text-white rounded-xl py-3 pl-4 pr-10 placeholder-gray-600 transition-colors"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="absolute right-1.5 p-2 bg-violet-600 hover:bg-violet-700 disabled:opacity-40 text-white rounded-lg transition-colors cursor-pointer"
                >
                  {isSubmitting ? (
                    <div className="w-3.5 h-3.5 border border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <ArrowRight size={14} />
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Credits Div, Privacy, robots note */}
        <div className="pt-8 border-t border-violet-900/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-500">
          <div className="flex items-center space-x-1.5">
            <Shield size={12} className="text-violet-500" />
            <span>© 2026 Real Drop Hunter (RDH). All Rights Reserved.</span>
          </div>

          <div className="font-mono text-[10px] uppercase tracking-wider text-gray-600 flex items-center space-x-1.5 bg-neutral-950 px-3 py-1 rounded border border-neutral-900">
            <span>Transmission Secure (2026-06-10)</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
