import { AwaitingToken, LaunchedToken } from '../types';

export const awaitingTokens: AwaitingToken[] = [
  {
    id: 1,
    name: "DeFi Revolution",
    ticker: "DEFIR",
    icon: "DR",
    slotsF: 8,
    totalSlots: 11,
    slotPrice: 0.5,
    description: "Revolutionary DeFi protocol bringing fair launches to Solana. Features advanced yield farming, decentralized governance.",
    totalSupply: "1,000,000,000",
    decimals: 9,
    launchType: "Shared Launch",
    website: "https://defirevolution.com",
    twitter: "https://twitter.com/defirevolution",
    telegram: "https://t.me/defirevolution"
  },
  {
    id: 2,
    name: "Gaming Token",
    ticker: "GAME", 
    icon: "GT",
    slotsF: 15,
    totalSlots: 20,
    slotPrice: 0.3,
    description: "Next-gen gaming ecosystem on Solana blockchain. Powering play-to-earn games and NFT marketplaces.",
    totalSupply: "500,000,000",
    decimals: 6,
    launchType: "Shared Launch",
    website: "https://gametoken.gg",
    twitter: "https://twitter.com/gametoken_gg"
  }
];

export const launchedTokens: LaunchedToken[] = [
  {
    id: 3,
    name: "Moon Shot",
    ticker: "MOON",
    icon: "MS",
    price: "$0.0234",
    change: 23.4,
    description: "Community-driven meme token that went to the moon.",
    totalSupply: "1,000,000,000",
    decimals: 9,
    launchType: "Shared Launch",
    website: "https://moonshot.meme",
    twitter: "https://twitter.com/moonshot_token"
  },
  {
    id: 4,
    name: "AI Protocol",
    ticker: "AIPT",
    icon: "AI",
    price: "$0.1567",
    change: -5.2,
    description: "Artificial intelligence protocol for smart contracts.",
    totalSupply: "100,000,000",
    decimals: 6,
    launchType: "Single Launch",
    website: "https://aiprotocol.tech"
  }
];