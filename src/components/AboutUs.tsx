/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, Flame, Users, BookOpen, Compass, Award, ExternalLink, Send, Youtube } from 'lucide-react';
import WolfLogo from './WolfLogo';

export default function AboutUs() {
  const missionValues = [
    {
      title: "Transparency",
      description: "We are honest about gas costs, liquidity lockup terms, and reward timelines. No fake figures or clickbait claims.",
      icon: <ShieldCheck className="text-violet-400" size={28} />
    },
    {
      title: "Quality Research",
      description: "We verify capital backings, GitHub repositories, and developer audits before featuring any campaign on our interface.",
      icon: <Award className="text-[#FBBF24]" size={28} />
    },
    {
      title: "Early Discovery",
      description: "Our dedicated network discovers hidden campaigns and fast-growing protocols days before they land on mainstream Twitter/X algorithms.",
      icon: <Compass className="text-emerald-400" size={28} />
    },
    {
      title: "Community Growth",
      description: "We support over 128,000 community members across Youtube and Telegram, growing together as Web3 experts.",
      icon: <Users className="text-blue-400" size={28} />
    }
  ];

  return (
    <div id="about-us-container" className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
      
      {/* SECTION 1: WHO WE ARE */}
      <section id="about-who-we-are" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left explanation column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/5 border border-white/10 text-[#FBBF24] font-mono text-xs rounded-full">
            <Users size={12} className="text-[#FBBF24]" />
            <span>WHO WE ARE</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-none font-display">
            We Hunt the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9333EA] to-[#FBBF24]">Alpha</span>, <br />
            So You Can Collect the Rewards.
          </h1>
          <p className="text-white/60 text-sm sm:text-base leading-relaxed">
            Real Drop Hunter (RDH) is a premier decentralized crypto airdrop discovery and educational hub. Founded by a dedicated Telegram channel owner and veteran YouTuber, our primary objective is to make decentralized technology accessible to everybody.
          </p>
          <div className="space-y-4 pt-2">
            <h3 className="text-white text-base font-bold font-sans">Our Strategic Core Ecosystem Focus Areas:</h3>
            <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm text-white/80">
              <div className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6D28D9]" />
                <span>Perp DEX Volume Campaigns</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FBBF24]" />
                <span>Testnet Incentivizations</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>Gas-Free Interactive Rewards</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                <span>Retroactive Foundation Claims</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                <span>Play-to-Airdrop GameFi Modules</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                <span>DeFi Pools & Yield Multipliers</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Wolf graphic Column */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative p-12 backdrop-blur-lg bg-white/5 border border-white/10 rounded-3xl shadow-2xl overflow-hidden group w-full max-w-sm text-center">
            {/* Background elements */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#6D28D9]/10 rounded-full blur-3xl group-hover:bg-[#6D28D9]/20 duration-300 transition-colors pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-[#FBBF24]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-6">
              <WolfLogo size={120} glow={true} className="mx-auto" />
              <div className="space-y-2">
                <h3 className="text-xl font-extrabold text-white font-display">The Wolf Pack Philosophy</h3>
                <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
                  "Wolves hunt in packs. As Web3 builders and micro-investors, we leverage our collective community volume to extract optimal yields from protocols before they hit centralized exchanges."
                </p>
              </div>
              <div className="p-3.5 bg-white/5 border border-white/10 rounded-xl inline-block w-full">
                <span className="block text-[#FBBF24] font-bold font-mono text-sm">128,000+ Hunters Pack Size</span>
                <span className="block text-[10px] text-white/40 uppercase font-mono tracking-wider">Across Telegram & Youtube</span>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* SECTION 2: OUR MISSION VALUES */}
      <section id="about-our-mission" className="space-y-12">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#FBBF24]/10 border border-[#FBBF24]/20 text-[#FBBF24] font-mono text-xs rounded-full">
            <ShieldCheck size={12} />
            <span>OUR MISSION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-display">
            Built On Genuine Web3 Integrity
          </h2>
          <p className="text-white/60 max-w-xl mx-auto text-sm sm:text-base">
            Web3 can feel like a maze of risky connections and complicated steps. We build with four core commitments in mind:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {missionValues.map((value, i) => (
            <div 
              key={i}
              id={`mission-card-${i}`}
              className="p-6 rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10 hover:border-[#6D28D9]/50 transition-all duration-300 space-y-4 shadow-lg hover:shadow-xl"
            >
              <div className="p-3 w-fit rounded-xl bg-white/5 border border-white/10">
                {value.icon}
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white font-sans">{value.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: COMMUNITY OVERVIEW */}
      <section id="about-community-focus" className="p-8 sm:p-14 backdrop-blur-lg bg-white/5 border border-white/10 rounded-3xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-10 shadow-2xl">
        <div className="absolute top-0 left-0 w-2/3 h-full bg-[radial-gradient(circle_at_top_left,rgba(109,40,217,0.07),transparent)] pointer-events-none" />

        <div className="space-y-5 max-w-xl relative z-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">How We Stay United </h2>
          <p className="text-white/60 text-sm leading-relaxed">
            Every week our founder releases looking-over-the-shoulder guides on YouTube explaining complex modular bridging, staking, and node-setup contracts. In parallel, our high-frequency Telegram bot screens new pools to provide critical, real-time alerts.
          </p>
          <div className="flex flex-wrap gap-4 text-xs font-mono font-bold text-[#FBBF24]">
            <span>✓ Daily Spotlights</span>
            <span>✓ Verified Safe Bridging</span>
            <span>✓ Direct Faucet Channels</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto relative z-10 shrink-0">
          <a
            href="https://t.me"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center space-x-2 px-6 py-3.5 bg-[#6D28D9] hover:bg-[#6D28D9]/80 text-white rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-[0_4px_12px_rgba(109,40,217,0.3)]"
          >
            <Send size={14} className="fill-white" />
            <span>Join Telegram alerts</span>
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center space-x-2 px-6 py-3.5 bg-white hover:bg-neutral-200 text-black rounded-full text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer shadow shadow-white/10"
          >
            <Youtube size={14} />
            <span>Subscribe on YouTube</span>
          </a>
        </div>
      </section>

    </div>
  );
}
