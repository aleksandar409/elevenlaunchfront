import { AwaitingToken, TrustMeter } from '../types';

export function calculateTrustMeter(token: AwaitingToken): TrustMeter {
  let score = 0;
  
  // Liquidity (40% weight)
  switch(token.liquidityStatus) {
    case 'burned':
      score += 40;
      break;
    case 'locked_6mo':
      score += 30;
      break;
    case 'locked_3mo':
      score += 20;
      break;
    case 'none':
      score += 0;
      break;
  }
  
  // Mint Authority (20% weight)
  if (token.mintAuthority === 'revoked') {
    score += 20;
  }
  
  // Freeze Authority (10% weight)
  if (token.freezeAuthority === 'revoked') {
    score += 10;
  }
  
  // Trading Tax (20% weight)
  if (token.tradingTax! <= 5) {
    score += 20;
  } else if (token.tradingTax! <= 10) {
    score += 10;
  } else if (token.tradingTax! <= 20) {
    score += 5;
  }
  
  // Determine grade
  if (score >= 85) return { grade: 'A+', class: 'grade-a', score };
  if (score >= 70) return { grade: 'B', class: 'grade-b', score };
  if (score >= 50) return { grade: 'C', class: 'grade-c', score };
  return { grade: 'D', class: 'grade-d', score };
}