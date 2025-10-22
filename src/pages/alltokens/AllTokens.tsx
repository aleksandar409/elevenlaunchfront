import React, { useState, useEffect } from 'react';
import BackButton from '../../components/ui/backButton';
import TokenCard from '../../components/Cards/TokenCard';
import { findTokens } from '../../api/token/index';
import FormSelect from '../../components/Forms/FormSelect';

const sortType = [
  { id: 1, name: "MARKET CAP" },
  { id: 2, name: "CREATED" },
];

const orderType = [
  { id: 1, name: "Descending" },
  { id: 2, name: "Ascending" },
];


export const AllTokens = (): JSX.Element => {
  const [currentTab, setCurrentTab] = useState<'awaiting' | 'launched'>('awaiting');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [launchedTokenList, setLaunchedTokenList] = useState<any[]>([]);
  const [awaitingTokenList, setAwaitingTokenList] = useState<any[]>([]);
  const [sortSelected, setSortSelected] = useState(sortType[1]);
  const [orderSelected, setOrderSelected] = useState(orderType[0]);
  const [includeNSFW, setIncludeNSFW] = useState(true);
  const [coinType, setCoinType] = useState<string>("all");

  const filterTokens = (tokens: any[], search: string) => {
    return tokens.filter(token =>
      token.name.toLowerCase().includes(search.toLowerCase()) ||
      token.ticker.toLowerCase().includes(search.toLowerCase())
    );
  };

  const filteredAwaitingTokens = filterTokens(awaitingTokenList, searchTerm);
  const filteredLaunchedTokens = filterTokens(launchedTokenList, searchTerm);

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

  useEffect(() => {
    if (currentTab === 'awaiting') {
      if (sortBy === 'newest') {
        const temp =awaitingTokenList.sort((a, b) => new Date(a.cdate).getTime() - new Date(b.cdate).getTime());
        setAwaitingTokenList(temp);
      } else if (sortBy === 'oldest') {
        const temp =awaitingTokenList.sort((a, b) => new Date(b.cdate).getTime() - new Date(a.cdate).getTime());
        setAwaitingTokenList(temp);
      } else if (sortBy === 'highest') {
        const temp =awaitingTokenList.sort((a, b) => Number(a.currentRaised) - Number(b.currentRaised));
        setAwaitingTokenList(temp);
      } else if (sortBy === 'lowest') {
        const temp =awaitingTokenList.sort((a, b) => Number(b.currentRaised) - Number(a.currentRaised));
        setAwaitingTokenList(temp);
      }
    } else {
      if (sortBy === 'newest') {
        const temp =launchedTokenList.sort((a, b) => new Date(a.completeDate).getTime() - new Date(b.completeDate).getTime());
        console.log('temp---', temp)
        setLaunchedTokenList(temp);
      } else if (sortBy === 'oldest') {
        const temp =launchedTokenList.sort((a, b) => new Date(b.completeDate).getTime() - new Date(a.completeDate).getTime());
        setLaunchedTokenList(temp);
      }
    }
    
  }, [sortBy, currentTab, awaitingTokenList, launchedTokenList]);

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
    <div className="max-w-7xl mx-auto px-2 sm:px-4">
      <BackButton />

      {/* Page Header */}
      <div className="text-center mb-8 md:mb-10 py-6 md:py-10">
        <h1
          className="text-3xl md:text-4xl lg:text-5xl font-black mb-4 bg-gradient-to-r from-[#00ffcc] via-[#7b3ff2] to-[#ff3366] bg-clip-text text-transparent px-4"
          style={{
            backgroundSize: '200% auto',
            animation: 'gradient-shift 3s ease infinite'
          }}
        >
          All Tokens
        </h1>
        <p className="text-base md:text-lg text-gray-400 px-4">
          Explore all tokens launched on LaunchEleven platform
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-5 mb-8 md:mb-10">
        <button
          onClick={() => setCurrentTab('awaiting')}
          className={`px-5 md:px-7 py-3 md:py-4 font-semibold rounded-xl transition-all duration-300 relative overflow-hidden text-sm md:text-base ${currentTab === 'awaiting'
            ? 'bg-gradient-to-r from-[#00ffcc] to-[#7b3ff2] text-[#0a0a0f] shadow-2xl shadow-cyan-400/40'
            : 'bg-transparent border-2 border-white/30 text-gray-400 hover:border-[#00ffcc] hover:text-[#00ffcc]'
            }`}
        >
          {currentTab !== 'awaiting' && (
            <div className="absolute top-1/2 left-1/2 w-0 h-0 bg-cyan-400/10 rounded-full transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 hover:w-48 hover:h-48" />
          )}
          <span className="relative z-10">🚀 Awaiting Launch</span>
        </button>
        <button
          onClick={() => setCurrentTab('launched')}
          className={`px-5 md:px-7 py-3 md:py-4 font-semibold rounded-xl transition-all duration-300 relative overflow-hidden text-sm md:text-base ${currentTab === 'launched'
            ? 'bg-gradient-to-r from-[#00ffcc] to-[#7b3ff2] text-[#0a0a0f] shadow-2xl shadow-cyan-400/40'
            : 'bg-transparent border-2 border-white/30 text-gray-400 hover:border-[#00ffcc] hover:text-[#00ffcc]'
            }`}
        >
          {currentTab !== 'launched' && (
            <div className="absolute top-1/2 left-1/2 w-0 h-0 bg-cyan-400/10 rounded-full transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 hover:w-48 hover:h-48" />
          )}
          <span className="relative z-10">✅ Already Launched</span>
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-5 mb-6 md:mb-8">
        <div className="flex gap-3 md:gap-4 items-center">
          <FormSelect
            label=""
            value={sortBy}
            onChange={setSortBy}
            options={
              currentTab === 'awaiting' ?
                [
                  { value: "newest", label: "Newest First" },
                  { value: "oldest", label: "Oldest First" },
                  { value: "highest", label: "Highest Amount" },
                  { value: "lowest", label: "Lowest Amount" }
                ]
                :
                [
                  { value: "newest", label: "Newest First" },
                  { value: "oldest", label: "Oldest First" }
                ]
            }
            showLabel={false}
            selectClassName="p-2 md:p-3 bg-black border border-white/30 rounded-lg text-white cursor-pointer transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 text-sm md:text-base appearance-none"
          />
        </div>

        <input
          type="text"
          placeholder="Search tokens..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:w-64 p-2 md:p-3 bg-black border border-white/30 rounded-lg text-white placeholder-gray-500 transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 text-sm md:text-base"
        />
      </div>

      {/* Token Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-8 mb-12 md:mb-16">
        {(currentTab === 'awaiting' ? filteredAwaitingTokens : filteredLaunchedTokens).map((token) => (
          <TokenCard key={token.id} token={token} type={currentTab} />
        ))}
      </div>

      {/* Results Count */}
      <div className="text-center text-gray-400">
        Showing {currentTab === 'awaiting' ? filteredAwaitingTokens.length : filteredLaunchedTokens.length} tokens
      </div>
    </div>
  );
};

export default AllTokens;