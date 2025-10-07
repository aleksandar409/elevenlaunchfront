import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import Button from "../../components/ui/button";
import { Header } from "../../components/Header";
import { findTokens } from "../../api/token/index";
import { DATATYPE_LASTTOKEN, DATATYPE_LASTTRADE } from "../../engine/consts";
import { useWebSocket } from "../../contexts/WebSocketContext";
import AwaitingTokenCard from '../../components/Cards/AwaitingTokenCard';
import LaunchedTokenCard from '../../components/Cards/LaunchedTokenCard';
import TokenCard from '../../components/Cards/TokenCard';
import { LaunchedToken } from "../../types";

const sortType = [
  { id: 1, name: "MARKET CAP" },
  { id: 2, name: "CREATED" },
];

const orderType = [
  { id: 1, name: "Descending" },
  { id: 2, name: "Ascending" },
];

export const Board = (): JSX.Element => {
  const {socket} = useWebSocket();
  const [launchedTokenList, setLaunchedTokenList] = useState<any[]>([]);
  const [awaitingTokenList, setAwaitingTokenList] = useState<any[]>([]);
  console.log("eagle awaitingTokenList = ", awaitingTokenList);
  const searchTokenName = useRef<HTMLInputElement | null>(null);
  const [sortSelected, setSortSelected] = useState(sortType[1]);
  const [orderSelected, setOrderSelected] = useState(orderType[0]);
  const [includeNSFW, setIncludeNSFW] = useState(true);
  const [creatorWallet, setCreatorWallet] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [coinType, setCoinType] = useState<string>("all");
  const [liveStatus, setLiveStatus] = useState<string>("all");
  const itemsPerPage = import.meta.env.VITE_ITEMS_PER_PAGE;

  useEffect(() => {
    if (!socket) return;
    // console.log("socket ::: ", socket)
    // @ts-ignore
    socket.onmessage = (event) => {
      // console.log('Received:', event.data);
      const data = JSON.parse(atob(event.data)).message;
      // console.log("data :: ", data, ", DATATYPE_LASTTRADE = ", DATATYPE_LASTTRADE, ", DATATYPE_LASTTOKEN = ", DATATYPE_LASTTOKEN)

      if (data.type === DATATYPE_LASTTOKEN) {
        // console.log("DATATYPE_LASTTOKEN")
        getAwaitingTokenList(
          // searchTokenName.current!.value,
          "",
          sortSelected.name,
          orderSelected.name,
          includeNSFW,
          coinType
        );

      } else if (data.type === DATATYPE_LASTTRADE) {
        // console.log("DATATYPE_DATATYPE_LASTTRADE")
      }
    };

    // optional cleanup
    return () => {
      socket.onmessage = null;
    };
  }, [socket]);

  useEffect(() => {
    getLaunchedTokenList(
      // searchTokenName.current!.value,
      "",
      sortSelected.name,
      orderSelected.name,
      includeNSFW,
      coinType
    );
    getAwaitingTokenList(
      // searchTokenName.current!.value,
      "",
      sortSelected.name,
      orderSelected.name,
      includeNSFW,
      coinType
    );
  }, []);

  const getLaunchedTokenList = async (tokenName: string, sort: string, order: string, nsfw: boolean, coinType: string) => {
    const result = await findTokens(
      tokenName,
      sort,
      order,
      nsfw === true ? 1 : 0,
      coinType,
      "completed",
    );
    // console.log('getLaunchedTokenList---', result)
    setLaunchedTokenList(Array.isArray(result) ? result : []);
  };

  const getAwaitingTokenList = async (tokenName: string, sort: string, order: string, nsfw: boolean, coinType: string) => {
    const result = await findTokens(
      tokenName,
      sort,
      order,
      nsfw === true ? 1 : 0,
      coinType,
      "live",
    );
    // console.log('getAwaitingTokenList---', result)
    setAwaitingTokenList(Array.isArray(result) ? result : []);
  };

  return (
    <div className="px-[30px] sm:px-4">
      <div className="py-8 mx-auto px-2 sm:px-5">
        {/* Hero Section */}
        <section className="text-center py-8 md:py-16 relative mb-12 md:mb-16">
          <div 
            className="absolute top-1/2 left-1/2 w-64 md:w-96 h-64 md:h-96 bg-gradient-radial from-cyan-400/10 to-transparent transform -translate-x-1/2 -translate-y-1/2 blur-3xl"
            style={{ animation: 'pulse-glow 4s ease-in-out infinite' }}
          />
          
          <h1 
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-4 md:mb-5 bg-gradient-to-r from-[#00ffcc] via-[#7b3ff2] to-[#ff3366] bg-clip-text text-transparent relative z-10 px-4"
            style={{ 
              backgroundSize: '200% auto',
              animation: 'gradient-shift 3s ease infinite',
              filter: 'drop-shadow(0 0 40px rgba(0, 255, 204, 0.5))'
            }}
          >
            LAUNCH ELEVEN
          </h1>
          
          <p className="text-lg md:text-xl lg:text-2xl text-gray-400 mb-8 md:mb-12 relative z-10 px-4">
            The Future of Token Launches on Solana
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center relative z-10 px-4">
            <Link to="/create" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-6 md:px-10 py-3 md:py-4 bg-gradient-to-r from-[#00ffcc] to-[#7b3ff2] rounded-2xl text-[#0a0a0f] text-base md:text-lg font-bold transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-cyan-400/40 relative overflow-hidden group">
                <div className="absolute top-1/2 left-1/2 w-0 h-0 bg-white/30 rounded-full transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500 group-hover:w-96 group-hover:h-96" />
                <span className="relative z-10">🚀 Create Token</span>
              </button>
            </Link>
            <Link to="/about" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-6 md:px-10 py-3 md:py-4 bg-transparent border-2 border-[#00ffcc] rounded-2xl text-[#00ffcc] text-base md:text-lg font-bold transition-all duration-300 hover:-translate-y-1 hover:bg-cyan-400/10 hover:shadow-lg hover:shadow-cyan-400/30">
                Learn More
              </button>
            </Link>
          </div>
        </section>
        
        {/* Awaiting Launch Section */}
        <section className="mb-12 md:mb-16">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0 mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold flex items-center gap-3 md:gap-4 relative">
              <span>🚀</span>
              Awaiting Launch
              <div className="absolute -bottom-2 md:-bottom-3 left-0 w-16 md:w-24 h-1 bg-gradient-to-r from-[#00ffcc] to-transparent" />
            </h2>
              <Link to="/alltokens">
              <button className="px-4 md:px-6 py-2 md:py-3 bg-transparent border border-white/30 rounded-xl text-gray-400 font-medium transition-all duration-300 hover:bg-white/5 hover:border-[#00ffcc] hover:text-[#00ffcc] hover:shadow-lg hover:shadow-cyan-400/30 text-sm md:text-base">
                View All →
              </button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-8">
            {awaitingTokenList.slice(0, 3).map((token) => (
              <TokenCard key={token.mintAddr} token={token} type="awaiting" />
            ))}
          </div>
        </section>

        {/* Already Launched Section */}
        <section className="mb-12 md:mb-16">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0 mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold flex items-center gap-3 md:gap-4 relative">
              <span>✅</span>
              Already Launched
              <div className="absolute -bottom-2 md:-bottom-3 left-0 w-16 md:w-24 h-1 bg-gradient-to-r from-[#00ffcc] to-transparent" />
            </h2>
            <Link to="/alltokens">
              <button className="px-4 md:px-6 py-2 md:py-3 bg-transparent border border-white/30 rounded-xl text-gray-400 font-medium transition-all duration-300 hover:bg-white/5 hover:border-[#00ffcc] hover:text-[#00ffcc] hover:shadow-lg hover:shadow-cyan-400/30 text-sm md:text-base">
                View All →
              </button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-8">
            {launchedTokenList.slice(0, 3).map((token) => (
              <TokenCard key={token.mintAddr} token={token} type="launched" />
            ))}
          </div>
        </section>

        {/* Features Section */}
        <section>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-4xl font-bold flex items-center gap-4 relative">
              <span>✨</span>
              Platform Features
              <div className="absolute -bottom-3 left-0 w-24 h-1 bg-gradient-to-r from-[#00ffcc] to-transparent" />
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '💰',
                title: 'Ultra-Low Fees',
                description: 'Launch tokens for just 0.005 SOL ($1). The cheapest on Solana.'
              },
              {
                icon: '🛡️',
                title: 'Anti-Dump Protection',
                description: 'Time-locked releases and gradual vesting to prevent massive dumps.'
              },
              {
                icon: '⚡',
                title: 'Sniper Protection',
                description: 'Launch fees up to 99% to discourage bot sniping at launch.'
              },
              {
                icon: '🔥',
                title: 'Liquidity Options',
                description: 'Burn or lock liquidity for any duration. Full transparency.'
              },
              {
                icon: '📊',
                title: 'Instant Listings',
                description: 'Auto-listed on DexScreener, Birdeye, Jupiter & more.'
              },
              {
                icon: '🚀',
                title: 'Fair Launches',
                description: 'Community-driven shared launches with escrow protection.'
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white/3 backdrop-blur-xl border border-white/30 rounded-2xl p-8 text-center relative overflow-hidden transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl hover:shadow-cyan-400/20 hover:border-cyan-400/30 group">
                <div 
                  className="absolute -top-full left-1/2 w-full h-full bg-gradient-to-b from-cyan-400/10 to-transparent transform -translate-x-1/2 transition-all duration-500 group-hover:top-0"
                />
                
                <div className="relative w-20 h-20 mx-auto mb-5 bg-gradient-to-br from-cyan-400/20 to-purple-400/20 rounded-2xl flex items-center justify-center text-4xl">
                  <div className="absolute -inset-2 bg-gradient-to-br from-cyan-400/20 to-purple-400/20 rounded-2xl blur-lg opacity-50 -z-10" />
                  {feature.icon}
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3 relative z-10">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed relative z-10">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};