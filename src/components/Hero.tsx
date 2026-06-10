/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { 
  ArrowRight, 
  Send, 
  Youtube, 
  Zap, 
  Coins, 
  Layers, 
  Gamepad2, 
  Flame, 
  ShieldCheck, 
  Clock, 
  Compass, 
  Users, 
  Cpu,
  Search,
  BookOpen
} from 'lucide-react';
import { Category, Stats, Airdrop } from '../types';
import { SYSTEM_STATS } from '../data/airdrops';
import WolfLogo from './WolfLogo';

interface HeroProps {
  onExploreClick: (categoryFilter?: Category) => void;
  featuredAirdrops: Airdrop[];
  onSelectAirdrop: (airdrop: Airdrop) => void;
}

export default function Hero({ onExploreClick, featuredAirdrops, onSelectAirdrop }: HeroProps) {
  const [animatedStats, setAnimatedStats] = useState<Stats>({
    activeAirdrops: 0,
    testnetsTracked: 0,
    projectsCovered: 0,
    communityMembers: "0"
  });

  // Simple count-up effect on mount
  useEffect(() => {
    let active = 0;
    let testnets = 0;
    let covered = 0;
    
    const interval = setInterval(() => {
      let done = true;
      if (active < SYSTEM_STATS.activeAirdrops) {
        active += 1;
        done = false;
      }
      if (testnets < SYSTEM_STATS.testnetsTracked) {
        testnets += 1;
        done = false;
      }
      if (covered < SYSTEM_STATS.projectsCovered) {
        covered += 2;
        if (covered > SYSTEM_STATS.projectsCovered) covered = SYSTEM_STATS.projectsCovered;
        done = false;
      }
      
      setAnimatedStats({
        activeAirdrops: active,
        testnetsTracked: testnets,
        projectsCovered: covered,
        communityMembers: SYSTEM_STATS.communityMembers
      });

      if (done) {
        clearInterval(interval);
      }
    }, 45);

    return () => clearInterval(interval);
  }, []);

  const categories = [
    {
      name: 'Perp DEX' as Category,
      description: 'Volume and trade-based campaigns on Decentralized Perpetual Swaps.',
      icon: <Layers className="text-emerald-400" size={24} />,
      colorClass: 'border-emerald-500/20 hover:border-emerald-500/50 bg-emerald-950/10'
    },
    {
      name: 'Testnet' as Category,
      description: 'Zero cost! Test emerging early chains and protocols to earn incentives.',
      icon: <Cpu className="text-violet-400" size={24} />,
      colorClass: 'border-violet-500/20 hover:border-violet-500/50 bg-violet-950/10'
    },
    {
      name: 'Free' as Category,
      description: 'No initial investment needed. High value campaigns, simple check-ins.',
      icon: <Coins className="text-amber-400" size={24} />,
      colorClass: 'border-amber-500/20 hover:border-amber-500/50 bg-amber-950/10'
    },
    {
      name: 'Retroactive' as Category,
      description: 'Ecosystem rewards dedicated for early protocols interactors.',
      icon: <RotateBackIcon />,
      colorClass: 'border-indigo-500/20 hover:border-indigo-500/50 bg-indigo-950/10'
    },
    {
      name: 'Gaming' as Category,
      description: 'Play-to-Airdrop nodes, GameFi battles, and Web3 virtual worlds.',
      icon: <Gamepad2 className="text-pink-400" size={24} />,
      colorClass: 'border-pink-500/20 hover:border-pink-500/50 bg-pink-950/10'
    },
    {
      name: 'DeFi' as Category,
      description: 'Staking networks, liquidity hubs, yield-generating vaults.',
      icon: <Zap className="text-blue-400" size={24} />,
      colorClass: 'border-blue-500/20 hover:border-blue-500/50 bg-blue-950/10'
    }
  ];

  const whyUs = [
    {
      id: "why-1",
      title: "Early Discovery",
      description: "Our dedicated network discovers hidden campaigns and fast-growing protocols days before they land on mainstream Twitter/X algorithms.",
      icon: <Compass className="text-amber-400" size={24} />
    },
    {
      id: "why-2",
      title: "Detailed Guides",
      description: "Each listing contains verified, simple, step-by-step interactive instructions designed for beginner & advanced hunters alike.",
      icon: <BookOpen className="text-violet-400" size={24} />
    },
    {
      id: "why-3",
      title: "Community Driven",
      description: "Directly synchronized with our Telegram alert channels and active YouTube guides, housing our vibrant community.",
      icon: <Users className="text-emerald-400" size={24} />
    },
    {
      id: "why-4",
      title: "Quality Research",
      description: "No spam. We screen out low-grade copycats, ensuring you only spend gas, capital, and effort on heavily backed, secure projects.",
      icon: <ShieldCheck className="text-blue-400" size={24} />
    }
  ];

  return (
    <div id="home-page-container" className="space-y-24 pb-20">
      
      {/* 1. HERO MAIN SECTION */}
      <section id="hero-main" className="relative min-h-screen pt-32 flex items-center justify-center overflow-hidden">
        {/* Ambient Blurred Vector Circles for Luxury Vibe */}
        <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-violet-800/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[35vw] h-[35vw] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />
        
        {/* Subtle Tech Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-50" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10">
          
          {/* Glowing Wolf Logo Accent */}
          <div className="flex justify-center animate-fade-in">
            <div className="p-4 rounded-3xl backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl relative">
              <WolfLogo size={110} glow={true} />
              <div className="absolute -top-1.5 -right-1.5 px-2.5 py-1 bg-[#FBBF24] text-black text-[10px] font-extrabold rounded-full uppercase tracking-wider shadow">
                Owner Approved
              </div>
            </div>
          </div>

          {/* Slogans and main copy */}
          <div className="space-y-6 max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-none text-white font-display">
              Real Drop <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9333EA] to-[#FBBF24]">Hunter</span>
            </h1>
            <div className="flex justify-center">
              <span className="inline-block px-3 py-1 rounded-full bg-[#6D28D9]/20 border border-[#6D28D9]/40 text-[#FBBF24] text-xs font-bold uppercase tracking-widest font-mono">
                "Hunt the Best Crypto Airdrops Before Everyone Else"
              </span>
            </div>
            <p className="text-white/60 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto font-sans">
              Discover verified Perp DEX, Testnet, Retroactive, DeFi, Gaming, and Free Crypto Airdrops. Complete research-backed step-by-step guides from your favorite Telegram channel & YouTuber.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <button
              onClick={() => onExploreClick()}
              id="hero-explore-btn"
              className="w-full sm:w-auto flex items-center justify-center space-x-2.5 px-8 py-4 rounded-xl bg-white text-[#0B0B0B] font-bold text-lg hover:scale-105 transition-all shadow-xl cursor-pointer"
            >
              <span>Explore Airdrops</span>
              <ArrowRight size={18} />
            </button>
            <button
              onClick={() => onExploreClick('Testnet')}
              className="w-full sm:w-auto flex items-center justify-center space-x-2.5 px-8 py-4 rounded-xl backdrop-blur-md bg-white/5 border border-white/10 text-white font-bold text-lg hover:bg-white/10 transition-colors cursor-pointer"
            >
              <span>Our Vision</span>
            </button>
          </div>

          {/* 2. STATS DOCK */}
          <div id="stats-section" className="pt-16 max-w-5xl mx-auto">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg shadow-2xl relative">
              
              {/* Active Airdrops */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1 relative" id="stat-active">
                <span className="block text-3xl sm:text-4xl font-bold text-[#FBBF24] font-display">
                  {animatedStats.activeAirdrops}+
                </span>
                <span className="block text-[10px] uppercase tracking-wider text-white/50 font-bold">Active Ops</span>
              </div>

              {/* Testnets Tracked */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1" id="stat-testnets">
                <span className="block text-3xl sm:text-4xl font-bold text-white font-display">
                  {animatedStats.testnetsTracked}+
                </span>
                <span className="block text-[10px] uppercase tracking-wider text-white/50 font-bold">Hunters</span>
              </div>

              {/* Projects Covered */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1" id="stat-covered">
                <span className="block text-3xl sm:text-4xl font-bold text-white font-display">
                  {animatedStats.projectsCovered}+
                </span>
                <span className="block text-[10px] uppercase tracking-wider text-white/50 font-bold">Distributed</span>
              </div>

              {/* Community Members */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/5 text-center space-y-1" id="stat-members">
                <span className="block text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#9333EA] to-[#FBBF24] font-display">
                  {animatedStats.communityMembers}
                </span>
                <span className="block text-[10px] uppercase tracking-wider text-white/50 font-bold">Daily Updates</span>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 3. CATEGORIES SECTION */}
      <section id="categories-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          {/* Header */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-violet-950/50 border border-violet-800/50 text-violet-300 text-xs font-mono font-medium">
              <Compass size={12} className="text-amber-400" />
              <span>CATEGORIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Scout Specific Opportunities
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base">
              Filters campaigns by Web3 structures. Select a category below to jump straight to the specific search catalog.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <div
                key={cat.name}
                id={`category-card-${cat.name.replace(' ', '-').toLowerCase()}`}
                onClick={() => onExploreClick(cat.name)}
                className="p-6 rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10 hover:border-[#6D28D9]/50 hover:-translate-y-1.5 transition-all duration-300 cursor-pointer shadow-xl group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="p-3 w-fit rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                    {cat.icon}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-white font-sans group-hover:text-[#FBBF24] transition-colors">
                      {cat.name} Airdrops
                    </h3>
                    <p className="text-white/60 text-sm leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center text-xs font-mono font-bold text-[#FBBF24] group-hover:text-white pt-6 transition-colors">
                  <span>ENTER CATALOGUE</span>
                  <ArrowRight size={14} className="ml-1.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED AIRDROPS */}
      <section id="featured-airdrops-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl backdrop-blur-lg bg-white/5 border border-white/10 shadow-3xl relative overflow-hidden">
          {/* Inner ambient light */}
          <div className="absolute top-[10%] right-[[-10%] w-[350px] h-[350px] bg-[#6D28D9] blur-[150px] opacity-10 pointer-events-none" />

          <div className="relative z-10 space-y-12">
            
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3">
                <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#FBBF24] text-xs font-mono font-medium">
                  <Flame size={12} className="text-[#FBBF24] fill-[#FBBF24] animate-pulse" />
                  <span>HOT DEALS</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  Featured Hunts
                </h2>
                <p className="text-white/60 max-w-xl text-sm sm:text-base">
                  Top-rated, verified crypto campaigns with high diagnostic potential rewards. Chosen directly by our Research DAO.
                </p>
              </div>

              <button
                onClick={() => onExploreClick()}
                id="view-all-airdrops-btn"
                className="inline-flex items-center space-x-2 text-sm font-bold text-[#FBBF24] hover:text-white transition-colors bg-[#FBBF24]/5 hover:bg-[#FBBF24]/15 border border-[#FBBF24]/25 px-5 py-2.5 rounded-xl cursor-pointer"
              >
                <span>View Full Database</span>
                <ArrowRight size={16} />
              </button>
            </div>

            {/* Featured Cards list */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredAirdrops.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  id={`featured-${item.id}`}
                  className="backdrop-blur-lg bg-white/5 border border-white/10 hover:border-[#6D28D9]/50 p-6 flex flex-col justify-between hover:scale-[1.02] duration-300 transition-all group relative overflow-hidden rounded-2xl"
                >
                  {/* Label indicators */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono uppercase bg-[#6D28D9]/20 text-white/90 border border-[#6D28D9]/40">
                      {item.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-rose-500/20 text-rose-300 border border-rose-500/15 flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping mr-1" />
                      <span>{item.status}</span>
                    </span>
                  </div>

                  {/* Body Info */}
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center space-x-3">
                      {/* Generates high fidelity gradient shield for logo */}
                      <div 
                        className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-white text-lg shadow border border-white/5"
                        style={{ background: `radial-gradient(ellipse at top left, ${item.logoSvgColor}, #09090b)` }}
                      >
                        {item.name.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white group-hover:text-[#FBBF24] duration-200 transition-colors">
                          {item.name}
                        </h3>
                        <span className="text-xs text-[#FBBF24] font-medium font-mono">
                          Est. Reward: {item.estimatedReward}
                        </span>
                      </div>
                    </div>

                    <p className="text-white/60 text-sm line-clamp-2 leading-relaxed">
                      {item.tagline}
                    </p>
                  </div>

                  {/* Highlights key metrics list */}
                  <div className="mt-5 pt-4 border-t border-white/10 space-y-2">
                    <div className="flex justify-between text-xs font-sans">
                      <span className="text-white/40">Difficulty:</span>
                      <span className={`font-semibold ${
                        item.difficulty === 'Beginner' ? 'text-emerald-400' :
                        item.difficulty === 'Intermediate' ? 'text-amber-400' : 'text-rose-400'
                       }`}>{item.difficulty}</span>
                    </div>
                    <div className="flex justify-between text-xs font-sans text-white/40">
                      <span>Investment:</span>
                      <span className="font-medium text-white">{item.investmentRequired}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onSelectAirdrop(item)}
                    id={`view-featured-guide-${item.id}`}
                    className="mt-6 w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-bold text-xs rounded-xl tracking-wider uppercase transition-colors cursor-pointer"
                  >
                    Read Guide & Claim
                  </button>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE RDH */}
      <section id="why-choose-us-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          {/* Header */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-violet-950/50 border border-violet-800/50 text-violet-300 text-xs font-mono font-medium">
              <ShieldCheck size={12} className="text-amber-400" />
              <span>THE ADVANTAGE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Why Hunt with Real Drop Hunter?
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base">
              We cut through the noise and deliver actionable alpha. Here is what makes our educational network standout:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((item) => (
              <div
                key={item.id}
                id={item.id}
                className="p-6 rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10 hover:border-[#6D28D9]/50 transition-all duration-300 space-y-4 shadow-lg hover:scale-[1.02]"
              >
                <div className="p-3 bg-white/5 w-fit rounded-xl border border-white/10">
                  {item.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white font-sans">{item.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TELEGRAM & YOUTUBE BANNER */}
      <section id="social-banner-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative p-8 sm:p-14 rounded-3xl backdrop-blur-lg bg-white/5 border border-white/10 shadow-2xl overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-10">
          
          {/* Inner visual accents */}
          <div className="absolute inset-x-0 bottom-0 top-1/2 bg-[radial-gradient(ellipse_at_bottom,rgba(109,40,217,0.1),transparent)] pointer-events-none" />
          <div className="absolute top-[-10%] left-[-10%] w-[30%] h-[50%] rounded-full bg-[#6D28D9] blur-[80px] opacity-10 pointer-events-none" />
          
          <div className="space-y-5 max-w-2xl relative z-10 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/5 border border-white/10 text-[#FBBF24] font-mono text-xs rounded-full">
               <Users size={12} />
               <span>COMMUNITY HUB</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Get Real-Time Alerts & Step Tutorials
            </h2>
            <p className="text-white/60 text-sm sm:text-base leading-relaxed">
              Never miss a critical deadline or token snapshot. Subscribe to the **YouTube guide channel** for look-over-the-shoulder video walkthroughs, and join our **Telegram broadcast** for flash airdrop launches and bot alerts.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-4 relative z-10">
            <a
              href="https://t.me"
              target="_blank"
              rel="noopener noreferrer"
              id="banner-telegram-join"
              className="flex items-center justify-center space-x-3 px-8 py-4 bg-transparent border border-[#6D28D9] hover:bg-[#6D28D9]/20 text-white font-bold rounded-xl shadow-xl transition-all hover:scale-105 text-center cursor-pointer"
            >
              <Send size={18} className="fill-white" />
              <span>Join Telegram Channel</span>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              id="banner-youtube-subscribe"
              className="flex items-center justify-center space-x-3 px-8 py-4 bg-[#FBBF24] hover:brightness-110 text-black font-bold rounded-xl shadow-xl shadow-[#FBBF24]/20 transition-all hover:scale-105 text-center cursor-pointer"
            >
              <Youtube size={18} />
              <span>Subscribe on YouTube</span>
            </a>
          </div>

        </div>
      </section>

    </div>
  );
}

// Minimal RotateBack Icon for Retroactive Category
function RotateBackIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-indigo-400"
    >
      <path d="M3 12a9 9 0 1 0 15-6.6L18 8" />
      <path d="M21 3v5h-5" />
    </svg>
  );
}
