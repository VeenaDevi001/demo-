/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface WolfLogoProps {
  className?: string;
  size?: number;
  glow?: boolean;
}

export default function WolfLogo({ className = '', size = 48, glow = true }: WolfLogoProps) {
  return (
    <div 
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      {glow && (
        <div 
          className="absolute inset-0 rounded-full bg-violet-600/30 blur-xl animate-pulse"
          style={{ transform: 'scale(1.2)' }}
        />
      )}
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full h-full transition-transform duration-300 hover:scale-105"
      >
        <defs>
          <linearGradient id="wolfPurpleGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9333EA" /> {/* Violet */}
            <stop offset="50%" stopColor="#7C3AED" /> {/* Medium Purple */}
            <stop offset="100%" stopColor="#F59E0B" /> {/* Gold Accents */}
          </linearGradient>
          <linearGradient id="goldAccent" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#FBBF24" />
          </linearGradient>
          <radialGradient id="eyesGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#D97706" />
          </radialGradient>
        </defs>
        
        {/* Outer Hexagon Shield Badge */}
        <path
          d="M50 2 L90 25 V75 L50 98 L10 75 V25 Z"
          stroke="url(#wolfPurpleGold)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="opacity-40"
        />

        {/* Minimal Stylized Geometric Wolf Outline */}
        {/* Forehead & Temporal lines */}
        <path
          d="M50 18 L32 36 L15 42 L25 55 L32 50 L50 40 L68 50 L75 55 L85 42 L68 36 Z"
          fill="none"
          stroke="url(#wolfPurpleGold)"
          strokeWidth="3.5"
          strokeLinejoin="miter"
        />

        {/* Snout & Nose bridge */}
        <path
          d="M50 40 L40 62 L50 82 L60 62 Z"
          fill="none"
          stroke="url(#wolfPurpleGold)"
          strokeWidth="3"
          strokeLinejoin="miter"
        />

        {/* Nose Tip */}
        <path
          d="M46 76 L50 82 L54 76 Z"
          fill="url(#goldAccent)"
        />

        {/* Inner Ears */}
        {/* Left Ear */}
        <path
          d="M32 36 L24 16 L20 18 L30 38"
          fill="none"
          stroke="url(#wolfPurpleGold)"
          strokeWidth="3.5"
          className="hover:stroke-amber-400 transition-colors duration-300"
        />
        {/* Right Ear */}
        <path
          d="M68 36 L76 16 L80 18 L70 38"
          fill="none"
          stroke="url(#wolfPurpleGold)"
          strokeWidth="3.5"
        />

        {/* Piercing Crypto-Eyes (Golden Hexagons) */}
        {/* Left Eye */}
        <polygon
          points="36,44 42,43 40,48 35,47"
          fill="url(#eyesGlow)"
          className="animate-pulse"
        />
        {/* Right Eye */}
        <polygon
          points="64,44 58,43 60,48 65,47"
          fill="url(#eyesGlow)"
          className="animate-pulse"
        />

        {/* Cyber highlights / Tech lines */}
        <path
          d="M15 42 L28 42 L32 50 M85 42 L72 42 L68 50"
          stroke="url(#wolfPurpleGold)"
          strokeWidth="1.5"
          strokeDasharray="2 2"
        />
        
        {/* Symmetrical fangs / muzzle design */}
        <path
          d="M42 66 L50 71 L58 66"
          stroke="url(#goldAccent)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
