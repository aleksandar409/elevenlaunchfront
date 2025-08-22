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
}

export interface AwaitingToken extends Token {
  slotHold: number;
  numberOfSlots: number;
  slotPrice: number;
  mintAddr: string;
}

export interface LaunchedToken extends Token {
  price: string;
  change: number;
}

export interface TokenCreationForm {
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

export type PageType = 'discover' | 'create' | 'about';
export type WalletType = 'phantom' | 'solflare' | 'backpack';