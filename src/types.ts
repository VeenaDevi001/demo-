/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Category = 'Perp DEX' | 'Testnet' | 'Free' | 'Retroactive' | 'Gaming' | 'DeFi';

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type Status = 'Active' | 'Upcoming' | 'Ended';

export interface GuideStep {
  step: number;
  title: string;
  description: string;
  linkText?: string;
  linkUrl?: string;
}

export interface Airdrop {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: Category;
  difficulty: Difficulty;
  status: Status;
  estimatedReward: string; // e.g. "$500 - $5,000", "Tokens", "High Potential"
  investmentRequired: string; // e.g. "Free", "Gas Fees ($10-$50)", "High ($500+)"
  logoSeed: string; // Seed for generating custom visual icons
  logoSvgColor: string; // Hex color for SVG accents
  launchDate?: string;
  isHot?: boolean;
  isNew?: boolean;
  guides: GuideStep[];
  requirements: string[]; // checklist, e.g. ["Telegram Account", "Discord Account", "EVM Wallet"]
  links: {
    officialWebsite: string;
    telegram?: string;
    twitter?: string;
    youtubeGuide?: string;
  };
}

export interface Stats {
  activeAirdrops: number;
  testnetsTracked: number;
  projectsCovered: number;
  communityMembers: string;
}

export type Page = 'home' | 'airdrops' | 'about' | 'contact';
