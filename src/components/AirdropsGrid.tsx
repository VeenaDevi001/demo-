/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  HelpCircle, 
  CheckCircle2, 
  ExternalLink, 
  Calendar, 
  AlertTriangle, 
  Flame, 
  Sparkles,
  ArrowUpRight,
  BookOpen,
  ArrowLeft,
  X,
  Youtube,
  Send,
  Twitter,
  Coins
} from 'lucide-react';
import { Airdrop, Category, Difficulty, Status } from '../types';
import { AIRDROPS_DATABASE } from '../data/airdrops';

interface AirdropsGridProps {
  initialCategory?: Category | null;
  clearInitialCategory: () => void;
  selectedAirdrop: Airdrop | null;
  setSelectedAirdrop: (airdrop: Airdrop | null) => void;
}

export default function AirdropsGrid({ 
  initialCategory, 
  clearInitialCategory,
  selectedAirdrop,
  setSelectedAirdrop
}: AirdropsGridProps) {
  
  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  
  // Filter states
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | 'All'>('All');
  const [selectedStatus, setSelectedStatus] = useState<Status | 'All'>('All');

  // Triggered when categories are selected from Home Page
  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
      // Reset other filters so the user sees results
      setSearchQuery('');
      setSelectedDifficulty('All');
      setSelectedStatus('All');
      // Clear parent memory trigger
      clearInitialCategory();
    }
  }, [initialCategory, clearInitialCategory]);

  // Reset Filters helper
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedDifficulty('All');
    setSelectedStatus('All');
  };

  // Perform filtration logic
  const filteredAirdrops = useMemo(() => {
    return AIRDROPS_DATABASE.filter((drop) => {
      // 1. Search Query
      const matchesSearch = drop.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            drop.tagline.toLowerCase().includes(searchQuery.toLowerCase());
      
      // 2. Category Filter
      const matchesCategory = selectedCategory === 'All' || drop.category === selectedCategory;
      
      // 3. Difficulty Filter
      const matchesDifficulty = selectedDifficulty === 'All' || drop.difficulty === selectedDifficulty;
      
      // 4. Status Filter
      const matchesStatus = selectedStatus === 'All' || drop.status === selectedStatus;

      return matchesSearch && matchesCategory && matchesDifficulty && matchesStatus;
    });
  }, [searchQuery, selectedCategory, selectedDifficulty, selectedStatus]);

  // Status Badge color decider
  const getStatusBadge = (status: Status) => {
    switch (status) {
      case 'Active':
        return (
          <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-widest">
            <span className="w-1 h-1 rounded-full bg-emerald-400 animate-ping" />
            <span>Active</span>
          </span>
        );
      case 'Upcoming':
        return (
          <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 uppercase tracking-widest">
            <span className="w-1 h-1 rounded-full bg-amber-400" />
            <span>Upcoming</span>
          </span>
        );
      case 'Ended':
        return (
          <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-zinc-850 text-gray-500 border border-zinc-800 uppercase tracking-widest">
            <span>Ended</span>
          </span>
        );
    }
  };

  return (
    <div id="airdrops-grid-container" className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      
      {/* Page Title & Slogan */}
      <div className="space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/5 border border-white/10 text-[#FBBF24] font-mono text-xs rounded-full">
          <Sparkles size={12} className="text-[#FBBF24]" />
          <span>REAL-TIME AIRDROP BASE</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-display">
          The Alpha <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9333EA] to-[#FBBF24]">Hunter Directory</span>
        </h1>
        <p className="text-white/60 max-w-xl text-sm sm:text-base">
          Scrape through verified testnets, liquid pools, play-to-earn nodes, and protocol catalysts. Search, sort, and execute with flawless precision.
        </p>
      </div>

      {/* FILTER PANEL (Premium Modern Design) */}
      <div id="filter-controls-panel" className="p-6 backdrop-blur-lg bg-white/5 border border-white/10 shadow-2xl rounded-2xl space-y-6">
        
        {/* Search Input Row */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-1 flex items-center pointer-events-none">
            <div className="p-2 text-white/40">
              <Search size={18} />
            </div>
          </div>
          <input
            type="text"
            id="airdrop-search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by project name, ecosystem, or protocol..."
            className="w-full pl-12 pr-4 py-3.5 bg-white/5 border border-white/10 focus:border-[#6D28D9]/50 focus:ring-1 focus:ring-[#6D28D9]/30 rounded-xl text-sm text-white placeholder-white/30 outline-none transition-all"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-3.5 text-xs text-white/70 hover:text-white px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        {/* Filter Selection Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* 1. Category Filter */}
          <div className="space-y-2">
            <label className="text-xs uppercase font-mono tracking-widest text-[#FBBF24] font-bold block">
              ECOSYSTEM CATEGORY
            </label>
            <select
              id="filter-category-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as Category | 'All')}
              className="w-full bg-[#0B0B0B]/90 border border-white/10 text-white rounded-xl py-3.5 px-4 text-xs font-semibold focus:border-[#6D28D9]/50 focus:ring-1 focus:ring-[#6D28D9]/35 outline-none transition-colors cursor-pointer"
            >
              <option value="All">All Categories ({AIRDROPS_DATABASE.length})</option>
              <option value="Perp DEX">Perp DEX Opportunities</option>
              <option value="Testnet">Testnet Networks</option>
              <option value="Free">Free / Instant campaigns</option>
              <option value="Retroactive">Retroactive Snapshots</option>
              <option value="Gaming">Gaming / GameFi Nodes</option>
              <option value="DeFi">DeFi Yields & Staking</option>
            </select>
          </div>

          {/* 2. Difficulty Filter */}
          <div className="space-y-2">
            <label className="text-xs uppercase font-mono tracking-widest text-[#FBBF24] font-bold block">
              DIFFICULTY LEVEL
            </label>
            <select
              id="filter-difficulty-select"
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value as Difficulty | 'All')}
              className="w-full bg-[#0B0B0B]/90 border border-white/10 text-white rounded-xl py-3.5 px-4 text-xs font-semibold focus:border-[#6D28D9]/50 focus:ring-1 focus:ring-[#6D28D9]/35 outline-none transition-colors cursor-pointer"
            >
              <option value="All">All Difficulties</option>
              <option value="Beginner">Beginner (Fast, No Wallet setups/Code)</option>
              <option value="Intermediate">Intermediate (EVM bridge, Swap networks)</option>
              <option value="Advanced">Advanced (Node set-up, Code, Gas cost involved)</option>
            </select>
          </div>

          {/* 3. Status Filter */}
          <div className="space-y-2">
            <label className="text-xs uppercase font-mono tracking-widest text-[#FBBF24] font-bold block">
              CAMPAIGN STATUS
            </label>
            <select
              id="filter-status-select"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value as Status | 'All')}
              className="w-full bg-[#0B0B0B]/90 border border-white/10 text-white rounded-xl py-3.5 px-4 text-xs font-semibold focus:border-[#6D28D9]/50 focus:ring-1 focus:ring-[#6D28D9]/35 outline-none transition-colors cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active (Claim Live)</option>
              <option value="Upcoming">Upcoming (Stay updated)</option>
              <option value="Ended">Ended (Historical)</option>
            </select>
          </div>

        </div>

        {/* Clear Filters Action */}
        <div className="flex justify-between items-center text-xs pt-4 border-t border-white/10">
          <span className="text-white/40">
            Showing <strong className="text-white font-bold">{filteredAirdrops.length}</strong> campaigns matching criteria
          </span>
          {(searchQuery || selectedCategory !== 'All' || selectedDifficulty !== 'All' || selectedStatus !== 'All') && (
            <button
              onClick={handleResetFilters}
              id="clear-all-filters-btn"
              className="font-mono text-[#FBBF24] hover:text-white font-bold uppercase transition-colors cursor-pointer"
            >
              ✕ Clear All Filters
            </button>
          )}
        </div>

      </div>

      {/* AIRDROPS GRID MATRIX */}
      {filteredAirdrops.length === 0 ? (
        <div id="no-results-panel" className="py-20 text-center rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10 p-8 space-y-4">
          <div className="p-4 bg-white/5 max-w-fit mx-auto rounded-full text-[#FBBF24] border border-white/10">
            <AlertTriangle size={32} />
          </div>
          <h3 className="text-xl font-bold text-white">No Hunt Found</h3>
          <p className="text-white/60 max-w-md mx-auto text-sm">
            Adjust your search query, difficulty selects, or category parameters to discover relevant high-value programs.
          </p>
          <button
            onClick={handleResetFilters}
            className="px-5 py-2.5 bg-[#6D28D9] hover:bg-[#6D28D9]/80 text-white font-bold text-xs rounded-full uppercase tracking-wider transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div id="airdrops-list-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAirdrops.map((item) => (
            <div
              key={item.id}
              id={`airdrop-card-${item.id}`}
              className="backdrop-blur-lg bg-white/5 border border-white/10 hover:border-[#6D28D9]/50 rounded-2xl p-6 flex flex-col justify-between hover:scale-[1.02] transition-all duration-300 group relative shadow-lg"
            >
              {/* Badges, Hot items label */}
              <div className="flex justify-between items-center mb-5">
                <span className="px-2 py-0.5 rounded bg-[#6D28D9]/25 text-[#FBBF24] border border-[#6D28D9]/40 text-[9px] font-mono uppercase tracking-widest font-bold">
                  {item.category}
                </span>
                
                <div className="flex items-center space-x-1.5">
                  {item.isHot && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-mono bg-red-500/15 text-red-400 border border-red-500/10 uppercase tracking-widest">
                      <Flame size={10} className="fill-red-400 animate-bounce mr-1" />
                      Hot
                    </span>
                  )}
                  {item.isNew && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-mono bg-amber-500/10 text-amber-400 border border-amber-500/10 uppercase tracking-widest">
                      New
                    </span>
                  )}
                  {getStatusBadge(item.status)}
                </div>
              </div>

              {/* Central Information */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  {/* High quality custom dynamic gradient circle */}
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center font-extrabold text-white text-lg shadow border border-white/5 group-hover:scale-105 duration-300 transition-transform"
                    style={{ background: `radial-gradient(ellipse at top left, ${item.logoSvgColor}, #09090b)` }}
                  >
                    {item.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white group-hover:text-[#FBBF24] transition-colors duration-200">
                      {item.name}
                    </h2>
                    <span className="text-[11px] text-[#FBBF24] font-mono tracking-wider font-semibold">
                      Reward: {item.estimatedReward}
                    </span>
                  </div>
                </div>

                <p className="text-white/60 text-sm leading-relaxed min-h-[48px] line-clamp-2">
                  {item.tagline}
                </p>
                
                {/* Secondary Specifications panel */}
                <div className="p-3 bg-white/5 border border-white/5 rounded-xl space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/40">Requirements:</span>
                    <span className="text-white/80 text-right line-clamp-1 max-w-[140px] font-medium">
                      {item.requirements.length} Checked Steps
                    </span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-white/40">Funds Needed:</span>
                    <span className="text-white/80 font-medium">{item.investmentRequired}</span>
                  </div>
                </div>
              </div>

              {/* Primary action controls */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <span className={`text-[10px] select-none font-bold font-mono px-2 py-0.5 rounded uppercase ${
                  item.difficulty === 'Beginner' ? 'bg-emerald-950/40 text-emerald-400' :
                  item.difficulty === 'Intermediate' ? 'bg-amber-950/40 text-amber-400' :
                  'bg-rose-950/40 text-rose-400'
                }`}>
                  {item.difficulty}
                </span>

                <button
                  onClick={() => setSelectedAirdrop(item)}
                  id={`read-guide-btn-${item.id}`}
                  className="flex items-center space-x-1.5 px-4.5 py-2 bg-[#6D28D9] hover:brightness-115 text-white font-bold text-xs rounded-full transition-all cursor-pointer shadow-[0_4px_12px_rgba(109,40,217,0.3)] hover:scale-102"
                >
                  <span>Read Guide</span>
                  <ArrowUpRight size={13} className="opacity-75" />
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* DYNAMIC PARTICIPATION GUIDE DRAWER/MODAL (Fully Interactive UX) */}
      {selectedAirdrop && (
        <div 
          id="guide-drawer-backdrop" 
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fade-in"
        >
          <div 
            id="guide-inner-panel"
            className="w-full max-w-3xl backdrop-blur-xl bg-[#09090b]/95 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative my-8"
          >
            {/* Close absolute button */}
            <button
              id="guide-close-btn"
              onClick={() => setSelectedAirdrop(null)}
              className="absolute top-4 right-4 p-2 bg-white/5 hover:bg-white/15 text-white/70 hover:text-white rounded-xl transition-colors focus:outline-none cursor-pointer"
            >
              <X size={20} />
            </button>

            {/* Header / Info Block */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <span className="px-2.5 py-0.5 rounded bg-[#6D28D9]/20 text-[#FBBF24] border border-[#6D28D9]/40 text-xs font-mono uppercase">
                  {selectedAirdrop.category}
                </span>
                {getStatusBadge(selectedAirdrop.status)}
                {selectedAirdrop.isHot && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-red-500/15 text-red-400 border border-red-500/10 uppercase font-bold tracking-widest">
                    Hot Deal
                  </span>
                )}
              </div>

              <div className="flex items-center space-x-4">
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center font-extrabold text-white text-xl border border-white/10"
                  style={{ background: `radial-gradient(ellipse at top left, ${selectedAirdrop.logoSvgColor}, #09090b)` }}
                >
                  {selectedAirdrop.name.substring(0,2).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                    {selectedAirdrop.name} Alpha Guide
                  </h2>
                  <p className="text-white/60 text-xs sm:text-sm font-sans mt-0.5 font-medium leading-normal">
                    {selectedAirdrop.tagline}
                  </p>
                </div>
              </div>
            </div>

            {/* Technical Parameters Card Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl">
              <div>
                <span className="block text-[10px] font-mono text-white/40 uppercase tracking-wider">Potential Reward</span>
                <span className="font-bold text-[#FBBF24] text-sm whitespace-nowrap">{selectedAirdrop.estimatedReward}</span>
              </div>
              <div>
                <span className="block text-[10px] font-mono text-white/40 uppercase tracking-wider">Difficulty</span>
                <span className={`font-bold text-sm ${
                  selectedAirdrop.difficulty === 'Beginner' ? 'text-emerald-400' :
                  selectedAirdrop.difficulty === 'Intermediate' ? 'text-amber-400' : 'text-rose-400'
                }`}>{selectedAirdrop.difficulty}</span>
              </div>
              <div>
                <span className="block text-[10px] font-mono text-white/40 uppercase tracking-wider">Funds Required</span>
                <span className="font-bold text-white text-sm">{selectedAirdrop.investmentRequired}</span>
              </div>
              <div>
                <span className="block text-[10px] font-mono text-white/40 uppercase tracking-wider">Campaign Status</span>
                <span className="font-bold text-violet-400 text-sm uppercase tracking-wider">{selectedAirdrop.status}</span>
              </div>
            </div>

            {/* In-Depth Description */}
            <div className="space-y-2">
              <h3 className="text-sm uppercase font-mono tracking-widest text-[#FBBF24] font-extrabold">OVERVIEW</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                {selectedAirdrop.description}
              </p>
            </div>

            {/* Checklist of requirements */}
            <div className="space-y-3">
              <h3 className="text-sm uppercase font-mono tracking-widest text-[#FBBF24] font-extrabold">PREREQUISITE REQUISITES</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                {selectedAirdrop.requirements.map((req, i) => (
                  <div key={i} className="flex items-center space-x-2 text-white/80 bg-white/5 p-2 rounded-lg border border-white/5">
                    <CheckCircle2 size={16} className="text-[#6D28D9]" />
                    <span className="text-xs">{req}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Step-by-step guides with checked tasks */}
            <div className="space-y-4">
              <h3 className="text-sm uppercase font-mono tracking-widest text-[#FBBF24] font-extrabold">PARTICIPATION WORKFLOW</h3>
              <div className="space-y-4">
                {selectedAirdrop.guides.map((step) => (
                  <div 
                    key={step.step}
                    id={`guide-step-${step.step}`}
                    className="flex text-sm space-x-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors"
                  >
                    <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-white/5 text-[#FBBF24] border border-white/10 font-extrabold font-mono text-xs">
                      {step.step}
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-white text-sm">{step.title}</h4>
                      <p className="text-white/60 text-xs sm:text-sm leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Safe Official Outbound Link buttons */}
            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-3">
              <a
                href={selectedAirdrop.links.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center space-x-2 px-5 py-3 bg-white text-black hover:bg-neutral-200 font-extrabold text-xs rounded-full uppercase tracking-wider transition-all shadow shadow-white/10 cursor-pointer"
              >
                <span>VISIT OFFICIAL PROJECT SITE</span>
                <ExternalLink size={14} />
              </a>
              {selectedAirdrop.links.twitter && (
                <a
                  href={selectedAirdrop.links.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center space-x-2 px-5 py-3 bg-white/5 hover:bg-white/10 text-white font-semibold text-xs rounded-full uppercase tracking-wider transition-all border border-white/10"
                >
                  <Twitter size={14} />
                  <span>X/Twitter</span>
                </a>
              )}
              {selectedAirdrop.links.telegram && (
                <a
                  href={selectedAirdrop.links.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center space-x-2 px-5 py-3 bg-white/5 hover:bg-white/10 text-white font-semibold text-xs rounded-full uppercase tracking-wider transition-all border border-white/10"
                >
                  <Send size={14} className="fill-white" />
                  <span>Telegram Bot</span>
                </a>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
