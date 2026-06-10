/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AirdropsGrid from './components/AirdropsGrid';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
import { Page, Category, Airdrop } from './types';
import { AIRDROPS_DATABASE } from './data/airdrops';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedAirdrop, setSelectedAirdrop] = useState<Airdrop | null>(null);

  // SEO & Meta Title management based on active screen
  useEffect(() => {
    let title = "Real Drop Hunter (RDH) | Hunt the Best Crypto Airdrops";
    let desc = "Discover the latest verified Perp DEX, Testnet, Retroactive, DeFi, Gaming, and Free Crypto Airdrops before everyone else. Complete step-by-step guides from YouTube and Telegram channel owner.";

    switch (currentPage) {
      case 'home':
        title = "Real Drop Hunter | Hunt Web3 Airdrops Before the Crowd";
        break;
      case 'airdrops':
        title = "Real-Time Airdrop Database | RDH Alpha Hunter Directory";
        desc = "Browse through our searchable matrix of verified testnet and retroactive airdrops. Filter by ecosystem structure, difficulty, or funds required.";
        break;
      case 'about':
        title = "Who We Are & Mission | Real Drop Hunter Network";
        desc = "Learn about the mission of RDH, led by a dedicated crypto Telegram channel owner and YouTuber. We focus on transparency, deep research, and community growth.";
        break;
      case 'contact':
        title = "Contact Handshake | Synchronize with Real Drop Hunter";
        desc = "Route partnership signals or protocol suggestions to our hunt pack. Contact us via Telegram, YouTube, Twitter or support email.";
        break;
    }

    document.title = title;

    // Dynamically insert or update Meta Description for SEO
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', desc);

    // Dynamically insert JSON-LD Structured Data Schema for Search Engines
    const existingSchema = document.getElementById('rdh-seo-schema');
    if (existingSchema) {
      existingSchema.remove();
    }

    const schemaScript = document.createElement('script');
    schemaScript.id = 'rdh-seo-schema';
    schemaScript.type = 'application/ld+json';
    schemaScript.innerHTML = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "Real Drop Hunter",
      "url": window.location.origin,
      "description": desc,
      "potentialAction": {
        "@type": "SearchAction",
        "target": `${window.location.origin}/?search={search_term_string}`,
        "query-input": "required name=search_term_string"
      },
      "publishes": {
        "@type": "CreativeWorkSeries",
        "name": "Crypto Airdrop Guides"
      }
    });
    document.head.appendChild(schemaScript);

  }, [currentPage]);

  // Transition handler when users select search category from Hero cards
  const handleExploreCategory = (categoryFilter?: Category) => {
    if (categoryFilter) {
      setSelectedCategory(categoryFilter);
    } else {
      setSelectedCategory(null);
    }
    setCurrentPage('airdrops');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handler to open guide overlay immediately
  const handleSelectAirdrop = (airdrop: Airdrop) => {
    setSelectedAirdrop(airdrop);
    setCurrentPage('airdrops');
    // Scroll window down to direct position
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderActiveScreen = () => {
    switch (currentPage) {
      case 'home':
        return (
          <motion.div
            key="home-screen"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <Hero 
              onExploreClick={handleExploreCategory} 
              featuredAirdrops={AIRDROPS_DATABASE}
              onSelectAirdrop={handleSelectAirdrop}
            />
          </motion.div>
        );
      case 'airdrops':
        return (
          <motion.div
            key="airdrops-screen"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <AirdropsGrid 
              initialCategory={selectedCategory}
              clearInitialCategory={() => setSelectedCategory(null)}
              selectedAirdrop={selectedAirdrop}
              setSelectedAirdrop={setSelectedAirdrop}
            />
          </motion.div>
        );
      case 'about':
        return (
          <motion.div
            key="about-screen"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <AboutUs />
          </motion.div>
        );
      case 'contact':
        return (
          <motion.div
            key="contact-screen"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <ContactUs />
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white flex flex-col font-sans selection:bg-violet-600/60 selection:text-white relative overflow-x-hidden">
      {/* Mesh Gradient Backgrounds */}
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#6D28D9] blur-[120px] opacity-[0.18] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[#FBBF24] blur-[150px] opacity-[0.09] pointer-events-none z-0"></div>
      <div className="fixed top-[40%] left-[60%] w-[35vw] h-[35vw] rounded-full bg-[#9333EA] blur-[140px] opacity-[0.08] pointer-events-none z-0"></div>

      {/* Dynamic Header Navbar */}
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Main Pages Canvas */}
      <main className="flex-grow relative z-10">
        <AnimatePresence mode="wait">
          {renderActiveScreen()}
        </AnimatePresence>
      </main>

      {/* Persistent Web3 Footer */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}
