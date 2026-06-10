/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Airdrop, Stats } from '../types';

export const SYSTEM_STATS: Stats = {
  activeAirdrops: 12,
  testnetsTracked: 18,
  projectsCovered: 45,
  communityMembers: "128,000+"
};

export const AIRDROPS_DATABASE: Airdrop[] = [
  {
    id: "hyperliquid",
    name: "Hyperliquid",
    tagline: "The premier decentralised perpetual exchange with lightning-fast performance and native L1.",
    description: "Hyperliquid is a fully decentralized perpetual exchange running on an elite-performance custom Layer 1. It operates with a fully decentralized order book and is highly anticipated to launch its native ecosystem catalyst programs. Users earn points by maintaining trading volume, providing liquidity to vaults, and actively participating in the ecosystem.",
    category: "Perp DEX",
    difficulty: "Intermediate",
    status: "Active",
    estimatedReward: "$1,000 - $15,000+",
    investmentRequired: "Trading Capital ($50+)",
    logoSeed: "hyperliquid",
    logoSvgColor: "#10B981", // Emerald Green
    isHot: true,
    isNew: false,
    requirements: [
      "EVM Compatible Web3 Wallet (Metamask/Rabby)",
      "USDC on Arbitrum Network to deposit",
      "Regular trading volume generation"
    ],
    links: {
      officialWebsite: "https://hyperliquid.xyz",
      twitter: "https://twitter.com/HyperliquidApp",
      youtubeGuide: "https://youtube.com"
    },
    guides: [
      {
        step: 1,
        title: "Connect Wallet & Bridge",
        description: "Visit Hyperliquid, connect your Arbitrum EVM wallet, and transfer USDC to the Hyperliquid Layer 1 chain. This deposit acts as your margin wallet and operates gas-free on their network."
      },
      {
        step: 2,
        title: "Generate Trading Volume",
        description: "Open and secure leveraged positions on hot perpetual pairs like BTC, ETH, and emerging altcoins. Keep trades open for at least a few minutes to generate genuine trading history."
      },
      {
        step: 3,
        title: "Deposit into Liquidity Vaults",
        description: "Deposit a slice of USDC into public vaults, such as the HL-Liquidity vault or market making scripts run by professional traders, to yield passive returns and earn extra diagnostic points."
      },
      {
        step: 4,
        title: "Complete Purr and Spot Trades",
        description: "Buy and sell spot assets on the Hyperliquid native spot exchange, such as PURR, to satisfy all on-chain interaction requirements for the prospective governance catalyst."
      }
    ]
  },
  {
    id: "monad",
    name: "Monad",
    tagline: "The ultra-high-performance EVM L1 blockchain featuring parallel execution.",
    description: "Monad is a revolutionary decentralized Layer 1 smart contract platform introducing parallel execution to achieve 10,000+ real transactions per second. This is one of the most anticipated testnets of the year, backed by leading capital firms. Engaging early with their public devnet, testnet faucets, and community forums is the key strategy to secure eligibility.",
    category: "Testnet",
    difficulty: "Advanced",
    status: "Active",
    isHot: true,
    isNew: true,
    estimatedReward: "High Allocation ($2,000 - $10,000)",
    investmentRequired: "Free (Testnet Tokens Only)",
    logoSeed: "monad",
    logoSvgColor: "#8B5CF6", // Purple
    requirements: [
      "Custom EVM wallet (Metamask, Rabby or Coinbase Wallet)",
      "Monad Testnet RPC configurations",
      "Discord and Twitter accounts for verified access"
    ],
    links: {
      officialWebsite: "https://monad.xyz",
      twitter: "https://twitter.com/monad_xyz",
      youtubeGuide: "https://youtube.com"
    },
    guides: [
      {
        step: 1,
        title: "Add Monad Testnet Network",
        description: "Navigate to Chainlist or use official Monad documentation to add the Monad Testnet Network details to your preferred EVM Web3 wallet."
      },
      {
        step: 2,
        title: "Acquire Monad Testnet Faucet Tokens",
        description: "Use the official Monad faucet daily by authenticating through Twitter or Discord to stream testnet MON tokens to your wallet address."
      },
      {
        step: 3,
        title: "Interact with Eco DApps",
        description: "Participate in testnet swappers, liquid staking protocols, and launchpads current running on Monad Devnet/Testnet. Perform swaps and add testnet liquidity."
      },
      {
        step: 4,
        title: "Acquire Discord Roles",
        description: "Join the official Monad Discord and be a helpful community contributor. Earn roles like 'Monad Companion' or creative contest badges to authenticate your human participation."
      }
    ]
  },
  {
    id: "megaeth",
    name: "MegaETH",
    tagline: "The ultra-fast real-time blockchain engine scaling Ethereum to new horizons.",
    description: "MegaETH is emerging as the premier real-time Ethereum Layer 2, delivering sub-millisecond block times and substantial throughput gains. Designed with heavy parallel processing, the core developer program and developer-centered testnet offer early supporters premium options. Follow this guide to secure early contributor status.",
    category: "Retroactive",
    difficulty: "Advanced",
    status: "Upcoming",
    isHot: false,
    isNew: true,
    estimatedReward: "Premium Ecosystem Tokens",
    investmentRequired: "Mainnet Gas fees or Development efforts",
    logoSeed: "megaeth",
    logoSvgColor: "#F59E0B", // Gold
    requirements: [
      "Active mainnet Ethereum wallet history",
      "Basic understanding of command-line tools or developer node interaction",
      "Ecosystem participation proof"
    ],
    links: {
      officialWebsite: "https://megaeth.systems",
      twitter: "https://twitter.com/megaeth_run"
    },
    guides: [
      {
        step: 1,
        title: "Join MegaETH Beta & Newsletters",
        description: "Visit MegaETH systems and apply for early developer testnet access, register your email, and complete surveys details carefully."
      },
      {
        step: 2,
        title: "Engage in Ethereum Mainnet Activities",
        description: "MegaETH evaluates retroactive eligibility based on your Ethereum Mainnet active months, gas consumed, and decentralized governance votes."
      },
      {
        step: 3,
        title: "Set up Local Ecosystem Node (Optional)",
        description: "If you have technical capability, download MegaETH dev toolkit from their GitHub and spin up a local diagnostic test node to submit valuable feedback."
      }
    ]
  },
  {
    id: "eclipse",
    name: "Eclipse L2",
    tagline: "Ethereum's fastest Layer 2 powered by the Solana Virtual Machine (SVM).",
    description: "Eclipse is Ethereum's premium Layer 2 network powered by the Solana Virtual Machine. It combines the settlement security of Ethereum with the execution speed of Solana. Early mainnet bridging has opened, offering huge rewards for users who bridge, trade on SVM DEXs, mint initial dynamic NFTs, and supply liquidity.",
    category: "DeFi",
    difficulty: "Intermediate",
    status: "Active",
    isHot: true,
    isNew: false,
    estimatedReward: "$500 - $4,000+",
    investmentRequired: "Bridge fee + gas (approx $15)",
    logoSeed: "eclipse",
    logoSvgColor: "#EC4899", // Pink
    requirements: [
      "Ethereum Web3 Wallet (Metamask/Rabby)",
      "Solana SVM compatible wallet (Backpack or Phantom)",
      "Mainnet ETH for bridging"
    ],
    links: {
      officialWebsite: "https://eclipse.xyz",
      twitter: "https://twitter.com/EclipseFND"
    },
    guides: [
      {
        step: 1,
        title: "Bridge Liquidity via Official Portal",
        description: "First, transition some ETH from Ethereum Mainnet to the Eclipse Network using the official Eclipse Mainnet bridge. (Note: Ensure proper address checks)."
      },
      {
        step: 2,
        title: "Create Eclipse Address in Phantom / Backpack",
        description: "Configure your Phantom/Backpack wallet to support Eclipse SVM. This is where your bridged assets will reside."
      },
      {
        step: 3,
        title: "Swap & Supply on Eclipse DEXs",
        description: "Interact with native apps like LiquidSwap, Save space, or Orca-clone markets on Eclipse. Trade tokens and provide liquidity to pool pools."
      }
    ]
  },
  {
    id: "berachain",
    name: "Berachain",
    tagline: "An EVM-compatible L1 powered by Proof-of-Liquidity consensus.",
    description: "Berachain is a high-performance EVM-compatible Layer 1 blockchain built on Proof-of-Liquidity consensus. It's a comedic but ultra-premium project with hundreds of millions in funding. The public testnet (Artio) is fully open, offering direct points and validation benefits for users swapping tokens, minting HONEY stablecoins, and lending assets.",
    category: "Testnet",
    difficulty: "Beginner",
    status: "Active",
    isHot: true,
    isNew: false,
    estimatedReward: "$800 - $5,000+",
    investmentRequired: "Free (Testnet)",
    logoSeed: "berachain",
    logoSvgColor: "#D97706", // Amber
    requirements: [
      "Web3 EVM Wallet (Metamask/Rabby)",
      "Twitter and Discord accounts"
    ],
    links: {
      officialWebsite: "https://berachain.com",
      twitter: "https://twitter.com/berachain"
    },
    guides: [
      {
        step: 1,
        title: "Get Bera Testnet tokens",
        description: "Input your EVM address into the official Berachain faucet to receive testnet BERA every 8 hours."
      },
      {
        step: 2,
        title: "Swap on BEX",
        description: "Visit BEX (Berachain decentralized exchange) and swap a portion of BERA for STGUSDC, BTC, or native token assets."
      },
      {
        step: 3,
        title: "Mint HONEY Stablecoin",
        description: "Use the Honey portal to collateralize your STGUSDC and mint organic HONEY stablecoins."
      },
      {
        step: 4,
        title: "Explore bend-Lending & rBGT",
        description: "Deposit assets onto Bend protocol to borrow Honey, or burn tokens to receive BGT (Berachain Governance Token) to delegate to validators."
      }
    ]
  },
  {
    id: "initia",
    name: "Initia Network",
    tagline: "A network for interwoven rollups, simplifying multi-chain app development.",
    description: "Initia is a network for interwoven rollups that unifies complex Cosmos L1s and EVM ecosystems with premium user experiences. Their interactive gamified testnet 'Initiation' allows users to care for a digital 'Jennie' pet, swap assets, and stake tokens in exchange for xp.",
    category: "Testnet",
    difficulty: "Intermediate",
    status: "Active",
    isHot: false,
    isNew: false,
    estimatedReward: "Initia tokens & premium assets",
    investmentRequired: "Free (Testnet)",
    logoSeed: "initia",
    logoSvgColor: "#3B82F6", // Blue
    requirements: [
      "Initia Wallet (browser extension)",
      "Discord and Twitter confirmation"
    ],
    links: {
      officialWebsite: "https://initia.xyz",
      twitter: "https://twitter.com/initiaFDN"
    },
    guides: [
      {
        step: 1,
        title: "Install Initia Wallet",
        description: "Download the custom Initia Wallet chrome extension. Log in with Google or recovery phrases."
      },
      {
        step: 2,
        title: "Claim initiation test tokens",
        description: "Trigger the Initia faucet inside the wallet or the web application to acquire INIT, USDC, and ETH test tokens."
      },
      {
        step: 3,
        title: "Engage with Jennie Pet & Quest board",
        description: "Adopt your digital Jennie pet, feed it items purchased with test tokens, and keep it alive daily to accumulate multiplier points."
      },
      {
        step: 4,
        title: "Staking and Voting",
        description: "Delegate INIT tokens to active testnet validators and vote on mock governance structures inside the Initia App."
      }
    ]
  },
  {
    id: "plume",
    name: "Plume Network",
    tagline: "The premier modular L2 dedicated exclusively to Real World Assets (RWAs).",
    description: "Plume is the pioneer modular L2 focused entirely on bringing Real World Assets (RWA) compliance and execution onchain. With its dynamic sandboxed testnet campaigns, users stake, mint, trade and check-in to generate 'Plume Miles'. Accumulating Miles directly shapes your future governance token allocation.",
    category: "DeFi",
    difficulty: "Beginner",
    status: "Active",
    isHot: true,
    isNew: true,
    estimatedReward: "$300 - $2,500",
    investmentRequired: "Free",
    logoSeed: "plume",
    logoSvgColor: "#EF4444", // Red/Crimson
    requirements: [
      "EVM Wallet (Metamask/Rabby)",
      "Twitter verification via OAuth"
    ],
    links: {
      officialWebsite: "https://plumenetwork.xyz",
      twitter: "https://twitter.com/plumenetwork"
    },
    guides: [
      {
        step: 1,
        title: "Connect and Check-In Daily",
        description: "Go to the Plume Nest campaigns portal and complete your daily check-in to claim check-in points instantly."
      },
      {
        step: 2,
        title: "Claim Plume Testnet Faucet",
        description: "Receive testnet PLUME, ETH, and mock RWA tokens like real estate ownership stakes in Miami or gold shares."
      },
      {
        step: 3,
        title: "Mint and Stake RWAs",
        description: "Stake mock real estate, collectibles, or debt contracts onto Plume DeFi vaults to generate yield on-chain."
      },
      {
        step: 4,
        title: "Vote and Register feedback",
        description: "Participate in local governance proposals regarding real world assets and engage verified profiles."
      }
    ]
  },
  {
    id: "pixels-gaming",
    name: "Pixels",
    tagline: "An immersive open-world web3 farming game on the Ronin L2 network.",
    description: "Pixels is an open-world farming and crafting game on the Ronin Ronin L2. They successfully delivered extensive airdrop campaigns to users ranking high in their 'Play-to-Airdrop' leaderboards, farming specialized crops, and mastering crafting.",
    category: "Gaming",
    difficulty: "Beginner",
    status: "Ended",
    isHot: false,
    isNew: false,
    estimatedReward: "$400 - $12,000 (Distributed)",
    investmentRequired: "Free (Time Invested)",
    logoSeed: "pixels",
    logoSvgColor: "#10B981",
    requirements: [
      "Ronin Wallet extension",
      "Discord verification",
      "In-game quest completion"
    ],
    links: {
      officialWebsite: "https://pixels.xyz",
      twitter: "https://twitter.com/pixels_online"
    },
    guides: [
      {
        step: 1,
        title: "Create Ronin Account & Character",
        description: "Set up a Ronin L2 wallet and connect it to Pixels to design your vintage farming avatar."
      },
      {
        step: 2,
        title: "Level Up Farming Skills",
        description: "Plant popberry seeds, harvest crops, water them timely, and sell them at the market to acquire Pixel coins."
      },
      {
        step: 3,
        title: "Complete Barney's Quests",
        description: "Follow Barney, the initial mascot NPC, to learn basic firecrafting, timber mechanics, and unlock dynamic points."
      }
    ]
  },
  {
    id: "hamster-kombat",
    name: "Hamster Kombat",
    tagline: "The record-shattering Telegram tap-to-earn exchange CEO simulation.",
    description: "Hamster Kombat revolutionized community Telegram bots with tap-to-earn gaming where you simulate being the CEO of a Tier 1 cryptocurrency exchange. This free campaign distributed substantial tokens to active players based on passive profit-per-hour Metrics and key collections.",
    category: "Free",
    difficulty: "Beginner",
    status: "Ended",
    isHot: false,
    isNew: false,
    estimatedReward: "$50 - $1,500 (Distributed)",
    investmentRequired: "Free (Telegram required)",
    logoSeed: "hamster",
    logoSvgColor: "#F59E0B",
    requirements: [
      "Smartphone with Telegram App installed",
      "TON-compatible Wallet (e.g. Tonkeeper)"
    ],
    links: {
      officialWebsite: "https://hamsterkombat.io",
      telegram: "https://t.me/hamster_kombat_bot"
    },
    guides: [
      {
        step: 1,
        title: "Start the Telegram Bot",
        description: "Load up the official Hamster Kombat application link directly inside Telegram Messenger."
      },
      {
        step: 2,
        title: "Purchase Trading & PR Upgrades",
        description: "Instead of tapping endlessly, reinvest your coins in upgrading trade cards (like licensing legal structures, PR media campaigns, or list crypto pairs) to increase 'Profit Per Hour'."
      },
      {
        step: 3,
        title: "Daily Combos and Ciphers",
        description: "Enter daily ciphers (Morse code) and card combinations to acquire bonus coin buckets (up to 5,000,000 coins daily)."
      }
    ]
  }
];
