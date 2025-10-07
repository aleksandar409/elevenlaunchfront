export interface Token {
  id: number;
  name: string;
  ticker: string;
  logo: string;
  description: string;
  totalSupply: string;
  decimals: number;
  launchType: 'Shared Launch' | 'Single Launch';
  website?: string;
  twitter?: string;
  telegram?: string;
  mintAddr: string;
}

export interface AwaitingToken extends Token {
  slotHold: number;
  numberOfSlots: number;
  slotPrice: number;
  mintAddr: string;
  liquidityStatus: 'burned' | 'locked_6mo' | 'locked_3mo' | 'none';
  mintAuthority: 'revoked' | 'active';
  freezeAuthority: 'revoked' | 'active';
  tradingFee: number;
  targetAmount: string | number;
  currentRaised: number;
  participants: number;
}

export interface LaunchedToken extends Token {
  price: string;
  change: number;
  marketCap: string;
  volume24h: string;
  holders: number;
}

export interface TokenCreationForm {
  tradingFee: string | number | readonly string[];
  enableTradingFees: boolean;
  specifiedWallets: string | number | readonly string[];
  refundDestination: string | number | readonly string[];
  refundLaunchFees: boolean;
  afterSniperFee: string | number | readonly string[];
  feeDestination: string | number | readonly string[];
  sniperDuration: string | number | readonly string[];
  launchFee: string | number | readonly string[];
  enableSniperProtection: boolean;
  releaseInterval: string | number | readonly string[];
  releasePercentage: string | number | readonly string[];
  releaseAfterHours: string | number | readonly string[];
  releaseSchedule: string | number | readonly string[];
  enableAntiDump: boolean;
  endDate: string | number | readonly string[];
  startDate: string | number | readonly string[];
  participantsShare: string | number | readonly string[];
  launchMode: string | number | readonly string[];
  creatorBuyinShared: string | number | readonly string[];
  maxBuyin: string | number | readonly string[];
  minBuyin: string | number | readonly string[];
  tradingPoolPercent: string | number | readonly string[];
  targetAmount: string | number | readonly string[];
  liquidityPercentage: string | number | readonly string[];
  lpLockDuration: string | number | readonly string[];
  tokenDiscord: string;
  tokenName: string;
  tokenTicker: string;
  tokenImage: string;
  tokenImageName: string;
  tokenImageFile: File | null;
  tokenDescription: string;
  tokenWebsite?: string;
  tokenTwitter?: string;
  tokenTelegram?: string;
  totalSupply: string;
  decimals: string;
  launchType: 'shared' | 'single';
  priceBySol: string;
  slotPrice?: string;
  numberOfSlots?: string;
  initialLiquidity?: string;
  vestingSchedule?: string;
  enableTransferHook: boolean;
  requireStaking: boolean;
  revokeMintAuth: boolean;
  revokeFreezeAuth: boolean;
  revokeUpdateAuth: boolean;
  burnLpTokens: boolean;
  tokenHold: string;
  tokenShare: string;
  tokenPerSlot: string;
}

export interface TrustMeter {
  grade: 'A+' | 'B' | 'C' | 'D';
  class: string;
  score: number;
}

export interface Participant {
  address: string;
  amount: number;
  isCreator?: boolean;
  avatar: string;
}

export type PageType = 'discover' | 'create' | 'about';
export type WalletType = 'phantom' | 'solflare' | 'backpack';