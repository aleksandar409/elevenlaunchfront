import React from 'react';
import { AwaitingToken } from '../../types';
import { ExternalLink } from 'lucide-react';
import ProgressBar from '../ui/progressbar';

interface AwaitingTokenCardProps {
  token: AwaitingToken;
}

const AwaitingTokenCard: React.FC<AwaitingTokenCardProps> = ({ token }) => {
  const progress = (token.slotHold / token.numberOfSlots) * 100;

  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:border-primary-500 hover:shadow-lg hover:shadow-primary-500/20">
      <div className="flex items-center gap-4 mb-4">
        {/* <div className="w-12 h-12 rounded-full bg-primary-gradient flex items-center justify-center font-bold text-black">
          {token.logo}
        </div> */}
        <img
          className="w-12 h-12 rounded-full bg-primary-gradient flex items-center justify-center font-bold text-black"
          alt="item"
          style={{visibility: 'visible' }}
          src={token.logo}
        />
        <div>
          <h3 className="text-lg font-semibold text-white">{token.name}</h3>
          <div className="text-gray-300 text-sm">${token.ticker}</div>
        </div>
      </div>
      
      <div className="flex justify-between items-center my-2 text-sm text-gray-300">
        <span>Supply: {token.totalSupply}</span>
        <span>Decimals: {token.decimals}</span>
      </div>

      <div className="flex gap-3 my-3 text-sm">
        {token.website && (
          <a href={token.website} target="_blank" rel="noopener noreferrer" 
             className="text-primary-500 hover:text-primary-400 flex items-center gap-1">
            🌐 Website
            <ExternalLink size={12} />
          </a>
        )}
        {token.twitter && (
          <a href={token.twitter} target="_blank" rel="noopener noreferrer" 
             className="text-primary-500 hover:text-primary-400 flex items-center gap-1">
            🐦 Twitter
            <ExternalLink size={12} />
          </a>
        )}
        {token.telegram && (
          <a href={token.telegram} target="_blank" rel="noopener noreferrer" 
             className="text-primary-500 hover:text-primary-400 flex items-center gap-1">
            📱 Telegram
            <ExternalLink size={12} />
          </a>
        )}
      </div>

      <ProgressBar 
        progress={progress}
        current={token.slotHold}
        total={token.numberOfSlots}
      />

      <div className="flex justify-between items-center mt-4">
        <div className="text-lg font-semibold text-white">{token.slotPrice} SOL per slot</div>
        <div className="text-sm text-gray-300">Shared Launch</div>
      </div>
    </div>
  );
};

export default AwaitingTokenCard;