import React from 'react';
import { AwaitingToken, LaunchedToken } from '../../types';
import { calculateTrustMeter } from '../../utils/trustMeter';
import { useNavigate } from 'react-router-dom';
import { LAMPORTS_PER_SOL } from '@solana/web3.js';
interface TokenCardProps {
  token: AwaitingToken | LaunchedToken;
  type: 'awaiting' | 'launched';
  onClick?: () => void;
}

export const TokenCard: React.FC<TokenCardProps> = ({ token, type, onClick }) => {
  // console.log("token", token);
  const isAwaiting = type === 'awaiting';
  const awaitingToken = token as AwaitingToken;
  const launchedToken = token as LaunchedToken;
  const navigate = useNavigate();
  // Calculate trust meter for awaiting tokens
  const trustMeter = isAwaiting ? calculateTrustMeter(awaitingToken) : null;

  // Calculate progress for awaiting tokens
  let progressPercent = 0;
  let progressText = '';

  if (isAwaiting) {
    if (awaitingToken.targetAmount === "Unlimited") {
      const hiddenCap = 100;
      progressPercent = Math.min((awaitingToken.currentRaised ? awaitingToken.currentRaised : 0 / hiddenCap) * 100, 100);
      progressText = '∞';
    } else {
      progressPercent = ((awaitingToken.currentRaised ? awaitingToken.currentRaised / LAMPORTS_PER_SOL : 0) / (awaitingToken.targetAmount ? awaitingToken.targetAmount as number : 1)) * 100;
      progressText = `${progressPercent.toFixed(1)}%`;
    }
  }

  return (
    <div 
      className="card-glow bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-4 md:p-6 relative overflow-hidden transition-all duration-300 cursor-pointer hover:transform hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-400/30 flex flex-col"
      onClick={type === 'awaiting' ? () => navigate(`/awaitingtokendetail/${token.mintAddr}`) : () => navigate(`/token/${token.mintAddr}`)}
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-4 md:mb-5">
        <div className="flex items-center gap-3 md:gap-4">
          <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-2xl flex items-center justify-center font-bold text-base md:text-lg text-slate-900 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-2xl filter blur-lg opacity-50 -z-10" />
            <img
                className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-2xl flex items-center justify-center font-bold text-base md:text-lg text-slate-900 relative"
                alt="item"
                style={{visibility: 'visible' }}
                src={token.logo}
            />
          </div>
          <div>
            <h3 className="text-lg md:text-xl font-bold text-white mb-1">{token.name}</h3>
            <span className="text-slate-400 text-xs md:text-sm">${token.ticker}</span>
          </div>
        </div>
        {trustMeter && (
          <span className={`px-2 md:px-3 py-1 md:py-1.5 rounded-lg text-xs md:text-sm font-bold border ${trustMeter.class}`}>
            {trustMeter.grade}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex-1">
        {/* Badges for awaiting tokens */}
        {isAwaiting && (
          <div className="flex gap-2 mb-3 md:mb-4 flex-wrap min-h-6 md:min-h-8">
            {awaitingToken.liquidityStatus === 'burned' && (
              <span className="badge badge-antidump px-2 md:px-2.5 py-1 rounded-md text-xs font-semibold">
                🛡️ LP Burned
              </span>
            )}
            {awaitingToken.liquidityStatus === 'locked_6mo' || awaitingToken.liquidityStatus === 'locked_3mo' && (
              <span className="badge badge-launch px-2 md:px-2.5 py-1 rounded-md text-xs font-semibold">
                🔒 LP Locked
              </span>
            )}
            {awaitingToken.mintAuthority === 'revoked' && (
              <span className="badge badge-antisniper px-2 md:px-2.5 py-1 rounded-md text-xs font-semibold">
                ⚡ Mint Revoked
              </span>
            )}
          </div>
        )}

        {/* Target Amount for awaiting tokens */}
        {isAwaiting && (
          <div className="bg-cyan-400/5 border border-cyan-400/20 rounded-xl p-3 md:p-4 mb-4 md:mb-5">
            <div className="flex justify-between text-xs md:text-sm mb-2">
              <span className="text-slate-400">Target Amount:</span>
              <span className="text-white">
                {awaitingToken.targetAmount === "Unlimited" 
                  ? "Unlimited" 
                  : `${awaitingToken.targetAmount} SOL`
                }
              </span>
            </div>
            <div className="text-base md:text-lg font-bold text-cyan-400 text-center">
              {awaitingToken.currentRaised / LAMPORTS_PER_SOL} SOL Raised
            </div>
          </div>
        )}

        {/* Progress for awaiting tokens */}
        {isAwaiting && (
          <div className="mb-4 md:mb-5">
            <div className="flex justify-between text-xs md:text-sm mb-2">
              <span className="text-slate-400">Progress</span>
              <span className="text-cyan-400">{progressText}</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div 
                className="progress-fill h-full bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 md:gap-4 mb-4 md:mb-5">
          {isAwaiting ? (
            <>
              <div>
                <div className="text-xs text-slate-400 mb-1">Participants</div>
                <div className="text-sm md:text-base text-white font-semibold">{awaitingToken.participants}</div>
              </div>
              <div>
                <div className="text-xs text-slate-400 mb-1">Trading Tax</div>
                <div className="text-sm md:text-base text-white font-semibold">{awaitingToken.tradingFee}%</div>
              </div>
              <div>
                <div className="text-xs text-slate-400 mb-1">Liquidity</div>
                <div className="text-sm md:text-base text-white font-semibold">
                  {awaitingToken.liquidityStatus === 'burned' ? '🔥 Burned' : 
                   awaitingToken.liquidityStatus === 'locked_6mo' ? '🔒 6mo Lock' :
                   awaitingToken.liquidityStatus === 'locked_3mo' ? '⏰ 3mo Lock' : '❌ None'}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-400 mb-1">Freeze Auth</div>
                <div className="text-sm md:text-base text-white font-semibold">
                  {awaitingToken.freezeAuthority === 'revoked' ? '✅ Revoked' : '❌ Active'}
                </div>
              </div>
            </>
          ) : (
            <>
              {/* <div>
                <div className="text-xs text-slate-400 mb-1">Market Cap</div>
                <div className="text-sm md:text-base text-white font-semibold">{launchedToken.marketCap}</div>
              </div>
              <div>
                <div className="text-xs text-slate-400 mb-1">24h Volume</div>
                <div className="text-sm md:text-base text-white font-semibold">{launchedToken.volume24h}</div>
              </div>
              <div>
                <div className="text-xs text-slate-400 mb-1">Holders</div>
                <div className="text-sm md:text-base text-white font-semibold">{launchedToken.holders}</div>
              </div> */}
              <div>
                <div className="text-xs text-slate-400 mb-1">&nbsp;</div>
                <div className="text-sm md:text-base text-white font-semibold">&nbsp;</div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center pt-4 md:pt-5 border-t border-white/10">
        <div className="flex items-center gap-2 md:gap-2.5">
          <span className="text-lg md:text-xl font-bold text-white">
            {isAwaiting ? `${awaitingToken.currentRaised / LAMPORTS_PER_SOL} SOL` : launchedToken.price}
          </span>
        </div>
        <button className={`px-4 md:px-6 py-2 md:py-2.5 bg-gradient-to-r from-cyan-400 to-purple-600 border-none rounded-xl text-slate-900 font-bold cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-400/40 text-sm md:text-base ${
          trustMeter?.class === 'grade-b' ? 'from-yellow-500 to-orange-500' :
          trustMeter?.class === 'grade-c' ? 'from-orange-500 to-red-500' :
          trustMeter?.class === 'grade-d' ? 'from-cyan-400 to-purple-600' : ''
        }`}>
          {isAwaiting ? 'Participate' : 'Trade'}
        </button>
      </div>
    </div>
  );
};

export default TokenCard;