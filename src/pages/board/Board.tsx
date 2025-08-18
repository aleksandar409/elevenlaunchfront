import { SearchIcon } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Label } from "../../components/ui/label";
import { RadioGroup, RadioGroupItemSm } from "../../components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
  SelectItem,
} from "../../components/ui/select";
import Button from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { ScrollArea } from "../../components/ui/scroll-area";
import { Header } from "../../components/Header";
import { findTokens, getKing } from "../../api/token/index";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../../components/ui/tooltip";
import { getPassedTime } from "../../engine/utils";
import { DATATYPE_LASTTOKEN, DATATYPE_LASTTRADE } from "../../engine/consts";
// import { Footer } from "../../components/Footer";
import { useWebSocket } from "../../contexts/WebSocketContext";
import { awaitingTokens, launchedTokens } from '../../data/mockData';
import AwaitingTokenCard from '../../components/Cards/AwaitingTokenCard';
import LaunchedTokenCard from '../../components/Cards/LaunchedTokenCard';

const sortType = [
  // { id: 1, name: "Sort: bump order" },
  // { id: 2, name: "Sort: last reply" },
  // { id: 3, name: "Sort: reply count" },
  { id: 1, name: "MARKET CAP" },
  { id: 2, name: "CREATED" },
];

const orderType = [
  { id: 1, name: "Descending" },
  { id: 2, name: "Ascending" },
];

export const Board = (): JSX.Element => {
  console.log("Board--::::::::--")
  const {socket} = useWebSocket();
  const [tokenList, setTokenList] = useState<any[]>([]);
  const searchTokenName = useRef<HTMLInputElement | null>(null);
  const [sortSelected, setSortSelected] = useState(sortType[1]);
  const [orderSelected, setOrderSelected] = useState(orderType[0]);
  const [includeNSFW, setIncludeNSFW] = useState(true);
  // const tokenDiv = useRef<HTMLAnchorElement | null>(null);
  const [showAnimations, setShowAnimations] = useState(true);
  const showAnimationsRef = useRef(showAnimations);
  const [creatorWallet, setCreatorWallet] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [kingTokens, setKingTokens] = useState<any[]>([]);
  const [coinType, setCoinType] = useState<string>("all");
  const [liveStatus, setLiveStatus] = useState<string>("all");
  const itemsPerPage = import.meta.env.VITE_ITEMS_PER_PAGE;

  interface KingToken {
    label: string;
    mintAddr: string;
    name: string;
    ticker: string;
    desc: string;
    logo: string;
    walletAddr: string;
    username: string;
    marketCap: number;
    replies: number;
    totalsupply: number;
    imguri: string;
    sortindex: number;
  }
  
  const [moonRuler, setMoonRuler] = useState<KingToken | null>(null);
  const [moonRocket, setMoonRocket] = useState<KingToken | null>(null);
  const [moonStar, setMoonStar] = useState<KingToken | null>(null);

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
        getTokenList(
          // searchTokenName.current!.value,
          "",
          sortSelected.name,
          orderSelected.name,
          includeNSFW,
          coinType,
          liveStatus
        );

      } else if (data.type === DATATYPE_LASTTRADE) {
        // console.log("DATATYPE_DATATYPE_LASTTRADE")
        getKingTokens();
      }
    };

    // optional cleanup
    return () => {
      socket.onmessage = null;
    };
  }, [socket]);

  useEffect(() => {
    console.log("-------------------------------")
    getTokenList(
      // searchTokenName.current!.value,
      "",
      sortSelected.name,
      orderSelected.name,
      includeNSFW,
      coinType,
      liveStatus
    );
    getKingTokens();
  }, []);

  const getTokenList = async (tokenName: string, sort: string, order: string, nsfw: boolean, coinType: string, liveStatus: string) => {
    const result = await findTokens(
      tokenName,
      sort,
      order,
      nsfw === true ? 1 : 0,
      coinType,
      liveStatus
    );
    console.log('getTokenList---', result)
    setTokenList(Array.isArray(result) ? result : []);
  };

  const getKingTokens = async () => {
    const result = await getKing();
    // setKingTokens(Array.isArray(result) ? result : []);
    if (!Array.isArray(result)) return;

    for (const token of result) {
      switch (token.label) {
        case 'MOON RULER':
          setMoonRuler(token);
          break;
        case 'MOON ROCKET':
          setMoonRocket(token);
          break;
        case 'MOON STAR':
          setMoonStar(token);
          break;
        default:
          break;
      }
    }
  };

  const handleCreatorClick = (e: any, walletAddr: string) => {
    e.stopPropagation();
    setCreatorWallet(walletAddr);
    setTimeout(() => {
      window.location.href = `/profile/${walletAddr}`;
    }, 0);
  };

  const handleSortSelectChange = (value: string) => {
    const selected = sortType.find(type => type.name.toString() === value);
    if (selected) {
      setSortSelected(selected);
    }
    getTokenList(
      searchTokenName.current!.value,
      value,
      orderSelected.name,
      includeNSFW,
      coinType,
      liveStatus
    );
  };

  const handleOrderSelectChange = (value: string) => {
    const selected = orderType.find(type => type.name.toString() === value);
    if (selected) {
      setOrderSelected(selected);
    }
    getTokenList(
      searchTokenName.current!.value,
      sortSelected.name,
      value,
      includeNSFW,
      coinType,
      liveStatus
    );
  };

  const handleTypeChange = (value: string) => {
    setCoinType(value);
    getTokenList(
      searchTokenName.current!.value,
      sortSelected.name,
      orderSelected.name,
      includeNSFW,
      value,
      liveStatus
    );
  };

  const handleStatusChange = (value: string) => {
    setLiveStatus(value);
    getTokenList(
      searchTokenName.current!.value,
      sortSelected.name,
      orderSelected.name,
      includeNSFW,
      coinType,
      value
    );
  };

  // Calculate pagination
  const totalPages = Math.ceil(tokenList.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentCoins = tokenList.slice(startIndex, endIndex);
  
  return (
    <div className="min-h-screen bg-main-gradient text-white font-inter">
      <Header />
      <div className="py-8 mx-auto px-2 sm:px-5">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 bg-primary-gradient bg-clip-text text-transparent">
            Fair Launch Protocol
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            The most transparent, community-driven, and creator-friendly launchpad on Solana. 
            Create tokens for as low as 0.005 SOL (~$1) - the cheapest rate anywhere.
          </p>
          
          {/* Benefits */}
          <div className="flex flex-col gap-4 max-w-4xl mx-auto mb-8">
            {[
              {
                emoji: "💰",
                title: "Ultra-Low Fees",
                description: "Only 0.005 SOL (~$1) for single launch, shared launches fee-free until success"
              },
              {
                emoji: "🚀",
                title: "Community-Boosted Liquidity",
                description: "Shared launches with escrow-based protection"
              },
              {
                emoji: "📊",
                title: "Instant Major Listings",
                description: "Automatic listings on DexScreener, Birdeye, CoinGecko & more"
              }
            ].map((benefit, index) => (
              <div key={index} className="flex items-center gap-4 p-6 bg-white/5 border border-primary-500/20 rounded-xl text-white transition-all duration-300 hover:bg-primary-500/10 hover:border-primary-500 hover:translate-x-2">
                <span className="text-2xl flex-shrink-0">{benefit.emoji}</span>
                <div className="text-left">
                  <strong>{benefit.title}</strong> - {benefit.description}
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="/create">
              <Button>
                Create a Token
              </Button>
            </a>
            <a href="/about">
              <Button variant="secondary">
                Learn More
              </Button>
            </a>
          </div>
        </div>

        <div className="max-w-7xl justify-self-center">
          {/* Awaiting Launch Section */}
          <section className="mb-16">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-white">🚀 Awaiting Launch</h2>
              <a href="#" className="text-primary-500 font-medium hover:text-primary-400">
                View All
              </a>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {awaitingTokens.map((token) => (
                <AwaitingTokenCard key={token.id} token={token} />
              ))}
            </div>
          </section>

          {/* Already Launched Section */}
          <section className="mb-16">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-white">✅ Already Launched</h2>
              <a href="#" className="text-primary-500 font-medium hover:text-primary-400">
                View All
              </a>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {tokenList.map((token, index) => (
                <Link
                  key={index}
                  to={`/token/${token.mintAddr}`}
                >
                <LaunchedTokenCard key={index} token={token} />
                </Link>
              ))}
            </div>
          </section>
        </div>
        

        {/* SearchIcon and Create New Coin section */}
        {/* <div className="relative z-10 flex flex-col md:flex-row justify-between items-center px-4 md:px-[50px] mt-6 md:mt-[61px] gap-4">
          <div className="p-[1px] relative w-full md:w-[498px] h-[47px] bg-gradient-to-r from-[#DC00D3] to-[#0CFAF5] rounded-[19px]">
            <Input
              ref={searchTokenName}
              className="h-[45px] pl-6 pr-12 rounded-[19px] text-lg md:text-xl text-[#787878] border-none bg-[#32224b] w-full"
              placeholder="Search"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  getTokenList(
                    searchTokenName.current!.value,
                    sortSelected.name,
                    orderSelected.name,
                    includeNSFW,
                    "all",
                    "all"
                  );
                }
              }}
            />
            <button
              onClick={() => {
                getTokenList(
                  searchTokenName.current!.value,
                  sortSelected.name,
                  orderSelected.name,
                  includeNSFW,
                  "all",
                  "all"
                );
              }}
            >
              <SearchIcon className="absolute w-[18px] h-[18px] top-3.5 right-4 text-[#787878]" />
            </button>
          </div>

          <a href="/create">
            <Button className="h-[45px] w-full md:w-[219px] rounded-[19px] [background:linear-gradient(90deg,rgb(220,0,211)_36.87%,rgb(12,250,245)_100%)] [font-family:'Inter',Helvetica] font-medium text-[#fcfbfb] text-lg md:text-xl shadow-[-1px_-1px_4px_#00000040]">
              Create New Coin
            </Button>
          </a>
        </div> */}

        {/* Coin cards grid */}
        {/* <ScrollArea className="relative z-10 h-auto mx-1 sm:mx-2 md:mx-4 lg:mx-[50px] mt-6 md:mt-[40px]">
          <>
            <h2 className="text-lg sm:text-xl italic font-semibold text-white mb-6 px-4 mt-6">
              Top 3 Moon Rulers
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 [@media(min-width:1280px)]:grid-cols-3 md:gap-x-4 lg:gap-x-[66px] space-y-[45px] mb-4 sm:mb-6 items-end">
              {moonRuler ? (
                <div key='moonruler' className="p-[1px] rounded-[19px] bg-gradient-to-b from-[#DC00D3] to-[#0CFAF5]">
                  <Card
                    className="w-full bg-[#24223c] rounded-[19px] shadow-[-1px_-1px_4px_#00000040] border-none relative min-w-[350px]"
                  >
                    <Link
                      key='moonruler'
                      to={`/token/${moonRuler.mintAddr}`}
                    >
                      <CardContent className="p-0 flex gap-2">
                        <img
                          className="rounded-[19px] object-fill w-[135px] sm:w-[150px] h-[135px] sm:h-[150px]"
                          alt="item"
                          style={{visibility: 'visible' }}
                          src={moonRuler.logo}
                        />
                        <div className="flex ml-1 flex-col">
                          <div className={`text-[25px] w-fit font-pepsi bg-gradient-to-r pt-2 pb-0 sm:pb-2 from-[#95B2F1] via-white to-[#2C66E3] bg-clip-text text-transparent`}>
                            {moonRuler.label}
                          </div>
                          <div>
                            <p className={`text-base text-blue-100 w-full break-words break-normal`} style={{ overflowWrap: 'anywhere'}}>
                              <span className="text-blue-100 font-bold line-clamp-1">{moonRuler.name} {`(${moonRuler.ticker})`}</span>
                            </p>
                            <div className="flex gap-2 items-center">
                              <p className={`text-sm text-blue-200`}>
                                Created by
                              </p>
                              <button
                                onClick={(e) => handleCreatorClick(e, moonRuler.walletAddr)}
                                className={`text-sm text-blue-300 font-semibold hover:underline`}
                              >
                                {moonRuler.username}
                              </button>
                            </div>
                            <div className="flex">
                              <TooltipProvider>
                              <div className="flex items-center">
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <p className="text-sm text-green-300 font-bold">MC:</p>
                                  </TooltipTrigger>
                                  <TooltipContent>
                                    <div>Market Cap</div>
                                  </TooltipContent>
                                </Tooltip>
                                <span className="text-white">&nbsp;{moonRuler.marketCap.toFixed(2)}K</span>
                              </div>
                              <div className="ml-2 flex items-center">
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <p className="text-sm text-green-300 font-bold">TP:</p>
                                  </TooltipTrigger>
                                  <TooltipContent>
                                    <div>Total Supply</div>
                                  </TooltipContent>
                                </Tooltip>
                                {moonRuler.totalsupply === 1000000000 ? (
                                  <span className="text-white">&nbsp;1B</span>
                                ) : (
                                  <span className="text-white">&nbsp;{moonRuler.totalsupply/1000000}M</span>
                                )}
                              </div>
                              </TooltipProvider>
                            </div>
                            
                            <div className="flex">
                              <p className={`text-sm flex items-center`}>
                                <span className="text-green-300 font-bold">Replies:</span>
                                <span className="text-white">&nbsp;{moonRuler.replies}</span>
                              </p>
                            </div>
                          </div>
                          <img
                            className="absolute top-[-46px] lg:-top-10 right-[-21px] sm:right-[-35px] lg:-right-6 z-30 scale-75 sm:scale-80 lg:scale-100"
                            alt="Astronaut"
                            src={moonRuler.imguri}
                          />
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <img
                                  className="absolute top-[114px] right-[10px] sm:top-[122px] sm:right-[15px] z-30"
                                  alt="Astronaut"
                                  src="/tooltip-info.svg"
                                />
                              </TooltipTrigger>
                              <TooltipContent>
                                <div>The top-performing coin by market cap created on LaunchEleven in the last 30 days.</div>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>
                      </CardContent>
                    </Link>
                  </Card>
                </div>
              ) : (
                <div key='moonruler' className="p-[1px] rounded-[19px] bg-gradient-to-b from-[#DC00D3] to-[#0CFAF5]">
                  <Card
                    className="w-full bg-[#24223c] rounded-[19px] shadow-[-1px_-1px_4px_#00000040] border-none relative min-w-[350px] h-[135px] sm:h-[150px]"
                  >
                    <CardContent className="p-0 flex">
                      <div className="flex ml-1 flex-col">
                        <div className={`text-[25px] w-fit font-pepsi bg-gradient-to-r pt-2 pb-0 sm:pb-2 from-[#95B2F1] via-white to-[#2C66E3] bg-clip-text text-transparent self-center`}>
                          MOON RULER
                        </div>
                        <div className="w-[80%] self-center text-center">
                          <p className={`text-base w-full break-words break-normal`} style={{ overflowWrap: 'anywhere'}}>
                            <span className="text-white">
                              The top-performing coin by market cap created on LaunchEleven in the last 30 days.
                            </span>
                          </p>
                        </div>
                        <img
                          className="absolute top-[-46px] lg:-top-10 right-[-21px] sm:right-[-35px] lg:-right-6 z-30 scale-75 sm:scale-80 lg:scale-100"
                          alt="Astronaut"
                          src='/moonruler.png'
                        />
                        <img
                          className="absolute bottom-[-53px] lg:bottom-[-46px] left-[-39px] sm:left-[-35px] lg:left-[-40px] z-30 scale-75 sm:scale-80 lg:scale-100"
                          alt="Astronaut"
                          src='/moonruler_empty.png'
                        />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
              
              {moonStar ? (
                <div key='moonstar' className="p-[1px] rounded-[19px] bg-gradient-to-b from-[#DC00D3] to-[#0CFAF5]">
                  <Card
                    className="w-full bg-[#24223c] rounded-[19px] shadow-[-1px_-1px_4px_#00000040] border-none relative min-w-[350px]"
                  >
                    <Link
                      key='moonstar'
                      to={`/token/${moonStar.mintAddr}`}
                    >
                      <CardContent className="p-0 flex gap-2">
                        <img
                          className="rounded-[19px] object-fill w-[135px] sm:w-[150px] h-[135px] sm:h-[150px]"
                          alt="item"
                          style={{visibility: 'visible' }}
                          src={moonStar.logo}
                        />
                        <div className="flex ml-1 flex-col">
                          <div className={`text-[25px] w-fit font-pepsi bg-gradient-to-r pt-2 pb-0 sm:pb-2 from-[#FFCD53] via-white to-[#FFCD53] bg-clip-text text-transparent`}>
                            {moonStar.label}
                          </div>
                          <div>
                            <p className={`text-base text-blue-100 w-full break-words break-normal`} style={{ overflowWrap: 'anywhere'}}>
                              <span className="text-blue-100 font-bold line-clamp-1">{moonStar.name} {`(${moonStar.ticker})`}</span>
                            </p>
                            <div className="flex gap-2 items-center">
                              <p className={`text-sm text-blue-200`}>
                                Created by
                              </p>
                              <button
                                onClick={(e) => handleCreatorClick(e, moonStar.walletAddr)}
                                className={`text-sm text-blue-300 font-semibold hover:underline`}
                              >
                                {moonStar.username}
                              </button>
                            </div>
                            <div className="flex">
                              <TooltipProvider>
                              <div className="flex items-center">
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <p className="text-sm text-green-300 font-bold">MC:</p>
                                  </TooltipTrigger>
                                  <TooltipContent>
                                    <div>Market Cap</div>
                                  </TooltipContent>
                                </Tooltip>
                                <span className="text-white">&nbsp;{moonStar.marketCap.toFixed(2)}K</span>
                              </div>
                              <div className="ml-2 flex items-center">
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <p className="text-sm text-green-300 font-bold">TP:</p>
                                  </TooltipTrigger>
                                  <TooltipContent>
                                    <div>Total Supply</div>
                                  </TooltipContent>
                                </Tooltip>
                                {moonStar.totalsupply === 1000000000 ? (
                                  <span className="text-white">&nbsp;1B</span>
                                ) : (
                                  <span className="text-white">&nbsp;{moonStar.totalsupply/1000000}M</span>
                                )}
                              </div>
                              </TooltipProvider>
                            </div>
                            
                            <div className="flex">
                              <p className={`text-sm flex items-center`}>
                                <span className="text-green-300 font-bold">Replies:</span>
                                <span className="text-white">&nbsp;{moonStar.replies}</span>
                              </p>
                            </div>
                          </div>
                          <img
                            className="absolute top-[-46px] lg:-top-10 right-[-21px] sm:right-[-35px] lg:-right-6 z-30 scale-75 sm:scale-80 lg:scale-100"
                            alt="Astronaut"
                            src={moonStar.imguri}
                          />
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <img
                                  className="absolute top-[114px] right-[10px] sm:top-[122px] sm:right-[15px] z-30"
                                  alt="Astronaut"
                                  src="/tooltip-info.svg"
                                />
                              </TooltipTrigger>
                              <TooltipContent>
                                <div>The most popular coin right now — based on hype, buys, and overall traction.</div>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>
                      </CardContent>
                    </Link>
                  </Card>
                </div>
              ) : (
                <div key='moonstar' className="p-[1px] rounded-[19px] bg-gradient-to-b from-[#DC00D3] to-[#0CFAF5]">
                  <Card
                    className="w-full bg-[#24223c] rounded-[19px] shadow-[-1px_-1px_4px_#00000040] border-none relative min-w-[350px] h-[135px] sm:h-[150px]"
                  >
                    <CardContent className="p-0 flex">
                      <div className="flex ml-1 flex-col">
                        <div className={`text-[25px] w-fit font-pepsi bg-gradient-to-r pt-2 pb-0 sm:pb-2 from-[#FFCD53] via-white to-[#FFCD53] bg-clip-text text-transparent self-center`}>
                          MOON STAR
                        </div>
                        <div className="w-[80%] self-center text-center">
                          <p className={`text-base w-full break-words break-normal`} style={{ overflowWrap: 'anywhere'}}>
                            <span className="text-white">
                              The most popular coin right now — based on hype, buys, and overall traction.
                            </span>
                          </p>
                        </div>
                        <img
                          className="absolute top-[-46px] lg:-top-10 right-[-21px] sm:right-[-35px] lg:-right-6 z-30 scale-75 sm:scale-80 lg:scale-100"
                          alt="Astronaut"
                          src='/moonstar.png'
                        />
                        <img
                          className="absolute bottom-[-29px] lg:bottom-[-19px] left-[-48px] sm:left-[-45px] lg:left-[-40px] z-30 scale-75 sm:scale-80 lg:scale-100"
                          alt="Astronaut"
                          src='/moonstar_empty.png'
                        />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {moonRocket ? (
                <div key='moonrocket' className="p-[1px] rounded-[19px] bg-gradient-to-b from-[#DC00D3] to-[#0CFAF5]">
                  <Card
                    className="w-full bg-[#24223c] rounded-[19px] shadow-[-1px_-1px_4px_#00000040] border-none relative min-w-[350px]"
                  >
                    <Link
                      key='moonrocket'
                      to={`/token/${moonRocket.mintAddr}`}
                    >
                      <CardContent className="p-0 flex gap-2">
                        <img
                          className="rounded-[19px] object-fill w-[135px] sm:w-[150px] h-[135px] sm:h-[150px]"
                          alt="item"
                          style={{visibility: 'visible' }}
                          src={moonRocket.logo}
                        />
                        <div className="flex ml-1 flex-col">
                          <div className={`text-[25px] w-fit font-pepsi bg-gradient-to-r pt-2 pb-0 sm:pb-2 from-[#EE2424] via-white to-[#EE2424] bg-clip-text text-transparent`}>
                            {moonRocket.label}
                          </div>
                          <div>
                            <p className={`text-base text-blue-100 w-full break-words break-normal`} style={{ overflowWrap: 'anywhere'}}>
                              <span className="text-blue-100 font-bold line-clamp-1">{moonRocket.name} {`(${moonRocket.ticker})`}</span>
                            </p>
                            <div className="flex gap-2 items-center">
                              <p className={`text-sm text-blue-200`}>
                                Created by
                              </p>
                              <button
                                onClick={(e) => handleCreatorClick(e, moonRocket.walletAddr)}
                                className={`text-sm text-blue-300 font-semibold hover:underline`}
                              >
                                {moonRocket.username}
                              </button>
                            </div>
                            <div className="flex">
                              <TooltipProvider>
                              <div className="flex items-center">
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <p className="text-sm text-green-300 font-bold">MC:</p>
                                  </TooltipTrigger>
                                  <TooltipContent>
                                    <div>Market Cap</div>
                                  </TooltipContent>
                                </Tooltip>
                                <span className="text-white">&nbsp;{moonRocket.marketCap.toFixed(2)}K</span>
                              </div>
                              <div className="ml-2 flex items-center">
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <p className="text-sm text-green-300 font-bold">TP:</p>
                                  </TooltipTrigger>
                                  <TooltipContent>
                                    <div>Total Supply</div>
                                  </TooltipContent>
                                </Tooltip>
                                {moonRocket.totalsupply === 1000000000 ? (
                                  <span className="text-white">&nbsp;1B</span>
                                ) : (
                                  <span className="text-white">&nbsp;{moonRocket.totalsupply/1000000}M</span>
                                )}
                              </div>
                              </TooltipProvider>
                            </div>
                            
                            <div className="flex">
                              <p className={`text-sm flex items-center`}>
                                <span className="text-green-300 font-bold">Replies:</span>
                                <span className="text-white">&nbsp;{moonRocket.replies}</span>
                              </p>
                            </div>
                          </div>
                          <img
                            className="absolute top-[-46px] lg:-top-10 right-[-21px] sm:right-[-35px] lg:-right-6 z-30 scale-75 sm:scale-80 lg:scale-100"
                            alt="Astronaut"
                            src={moonRocket.imguri}
                          />
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <img
                                  className="absolute top-[114px] right-[10px] sm:top-[122px] sm:right-[15px] z-30"
                                  alt="Astronaut"
                                  src="/tooltip-info.svg"
                                />
                              </TooltipTrigger>
                              <TooltipContent>
                                <div>This coin is skyrocketing! It’s showing the fastest growth in a short period of time.</div>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>
                      </CardContent>
                    </Link>
                  </Card>
                </div>
              ) : (
                <div key='moonrocket' className="p-[1px] rounded-[19px] bg-gradient-to-b from-[#DC00D3] to-[#0CFAF5]">
                  <Card
                    className="w-full bg-[#24223c] rounded-[19px] shadow-[-1px_-1px_4px_#00000040] border-none relative min-w-[350px] h-[135px] sm:h-[150px]"
                  >
                    <CardContent className="p-0 flex">
                      <div className="flex ml-1 flex-col">
                        <div className={`text-[25px] w-fit font-pepsi bg-gradient-to-r pt-2 pb-0 sm:pb-2 from-[#EE2424] via-white to-[#EE2424] bg-clip-text text-transparent self-center`}>
                          MOON ROCKET
                        </div>
                        <div className="w-[80%] self-center text-center">
                          <p className={`text-base w-full break-words break-normal`} style={{ overflowWrap: 'anywhere'}}>
                            <span className="text-white">
                              This coin is skyrocketing! It’s showing the fastest growth in a short period of time.
                            </span>
                          </p>
                        </div>
                        <img
                          className="absolute top-[-46px] lg:-top-10 right-[-21px] sm:right-[-35px] lg:-right-6 z-30 scale-75 sm:scale-80 lg:scale-100"
                          alt="Astronaut"
                          src='/moonrocket.png'
                        />
                        <img
                          className="absolute bottom-[-46px] lg:bottom-[-41px] left-[-31px] sm:left-[-35px] lg:left-[-35px] z-30 scale-75 sm:scale-80 lg:scale-100"
                          alt="Astronaut"
                          src='/moonrocket_empty.png'
                        />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </>
          
          <div className="relative h-[1px] mt-[35px] md:mb-[15px] mb-[35px] w-[95%] place-self-center bg-gradient-to-r from-[#E056D7] via-[#9B5CF3] to-[#3AB0EA] border-none" />

          <div className="flex flex-col lg:flex-row lg:items-center gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-6">
              <div className="flex flex-row gap-6">
                <div className="p-[1px] h-[38px] mt-2 rounded-md max-w-lg bg-gradient-to-r from-[#DC00D3] to-[#0CFAF5]">
                  <Select onValueChange={handleSortSelectChange} value={sortSelected.name}>
                    <SelectTrigger className="w-full h-9 bg-[#5c3f77] border-none text-white">
                      <SelectValue placeholder="MARKET CAP" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#5c3f77] border-none text-white">
                      {sortType.map((sort) => (
                        <SelectItem
                          key={sort.name}
                          value={sort.name}
                          className="group flex cursor-default items-center gap-2 rounded-md py-1.5 px-2 select-none data-[focus]:bg-gray-500"
                        >
                          {sort.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="p-[1px] h-[38px] mt-2 rounded-md max-w-lg bg-gradient-to-r from-[#DC00D3] to-[#0CFAF5]">
                  <Select onValueChange={handleOrderSelectChange} value={orderSelected.name}>
                    <SelectTrigger className="w-full h-9 bg-[#5c3f77] border-none text-white">
                      <SelectValue placeholder="Descending" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#5c3f77] border-none text-white">
                      {orderType.map((order) => (
                        <SelectItem
                          key={order.name}
                          value={order.name}
                          className="group flex cursor-default items-center gap-2 rounded-lg py-1.5 px-2 select-none data-[focus]:bg-gray-200"
                        >
                          {order.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="p-[1px] h-[38px] mt-2 rounded-md max-w-lg bg-gradient-to-r from-[#DC00D3] to-[#0CFAF5]">
                <div className="flex w-full h-9 bg-[#5c3f77] border-none rounded-md px-2">
                  <div className="text-white font-semibold mr-2 content-center">Type:</div>
                  <RadioGroup defaultValue="all" onValueChange={handleTypeChange} className="flex gap-2">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItemSm
                        value="all"
                        id="all"
                      />
                      <Label
                        htmlFor="all"
                        className="text-white"
                      >
                        All
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItemSm
                        value="meme"
                        id="meme"
                      />
                      <Label
                        htmlFor="meme"
                        className="text-white"
                      >
                        Meme
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItemSm
                        value="utility"
                        id="utility"
                      />
                      <Label
                        htmlFor="utility"
                        className="text-white"
                      >
                        Utility
                      </Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>
              
            </div>
            <div className="p-[1px] h-[38px] w-fit mt-2 rounded-md max-w-lg bg-gradient-to-r from-[#DC00D3] to-[#0CFAF5]">
              <div className="flex w-fit h-9 bg-[#5c3f77] border-none rounded-md px-2">
                <div className="text-white font-semibold mr-2 content-center">Status:</div>
                <RadioGroup defaultValue="live" onValueChange={handleStatusChange} className="flex gap-2">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItemSm
                      value="all"
                      id="all"
                    />
                    <Label
                      htmlFor="all"
                      className="text-white"
                    >
                      All
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItemSm
                      value="live"
                      id="live"
                    />
                    <Label
                      htmlFor="live"
                      className="text-white"
                    >
                      Live
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItemSm
                      value="finished"
                      id="finished"
                    />
                    <Label
                      htmlFor="finished"
                      className="text-white"
                    >
                      Finished
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItemSm
                      value="completed"
                      id="completed"
                    />
                    <Label
                      htmlFor="completed"
                      className="text-white"
                    >
                      Completed
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 [@media(min-width:1280px)]:grid-cols-3 md:gap-x-4 lg:gap-x-[66px] gap-y-9 mb-9 mt-9 items-baseline">
            {Array.isArray(currentCoins) && currentCoins.map((item, index) => (
              <div key={index} className="p-[1px] rounded-[19px] bg-gradient-to-b from-[#DC00D3] to-[#0CFAF5]">
                <Card
                  className="w-full bg-[#24223c] rounded-[19px] shadow-[-1px_-1px_4px_#00000040] border-none relative min-w-[350px]"
                >
                  <Link
                    key={index}
                    to={`/token/${item.mintAddr}`}
                  >
                    <CardContent className="p-0 flex gap-2">
                      <div style={{width: '128px', height: '128px', overflow: "hidden", minWidth: '135px'}}>
                        <img
                          className="rounded-[19px] object-fill"
                          style={{width: '128px', height: '128px', visibility: 'visible' }}
                          alt="item"
                          src={item.logo}
                        />
                      </div>
                      <div className="flex flex-col">
                        <p className={`text-base mt-2 text-blue-100 w-full break-words break-normal`} style={{ overflowWrap: 'anywhere'}}>
                          <span className="text-blue-100 font-bold line-clamp-1">{item.name} {`(${item.ticker})`}</span>
                          <span className="line-clamp-1">{item.desc}</span>
                        </p>
                        <div className="flex gap-2 items-center">
                          <p className={`text-sm text-blue-200`}>
                            Created by
                          </p>
                          <button
                            onClick={(e) => handleCreatorClick(e, item.walletAddr)}
                            className={`text-sm text-blue-300 font-semibold hover:underline`}
                          >
                            {item.username}
                          </button>
                        </div>
                        <div className="flex">
                          <TooltipProvider>
                          <div className="flex items-center">
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <p className="text-sm text-green-300 font-bold">MC:</p>
                              </TooltipTrigger>
                              <TooltipContent>
                                <div>Market Cap</div>
                              </TooltipContent>
                            </Tooltip>
                            <span className="text-white">&nbsp;{item.marketCap.toFixed(2)}K</span>
                          </div>
                          <div className="ml-2 flex items-center">
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <p className="text-sm text-green-300 font-bold">TP:</p>
                              </TooltipTrigger>
                              <TooltipContent>
                                <div>Total Supply</div>
                              </TooltipContent>
                            </Tooltip>
                            {item.totalsupply === 1000000000 ? (
                              <span className="text-white">&nbsp;1B</span>
                            ) : (
                              <span className="text-white">&nbsp;{item.totalsupply/1000000}M</span>
                            )}
                          </div>
                          </TooltipProvider>
                        </div>
                        
                        <div className="flex">
                          <p className={`text-sm flex items-center`}>
                            <span className="text-green-300 font-bold">Replies:</span>
                            <span className="text-white">&nbsp;{item.replies}</span>
                          </p>
                          <div>
                            <TooltipProvider>
                              {item.complete === false ? (
                                <>
                                  {item.livetime >= 0 ? (
                                    <div className="ml-2 flex items-center">
                                      <Tooltip>
                                        <TooltipTrigger asChild>
                                          <span className="text-green-300 font-bold">&nbsp;LIVE</span>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                          <div>Status</div>
                                        </TooltipContent>
                                      </Tooltip>
                                      <Tooltip>
                                        <TooltipTrigger asChild>
                                          <img alt="leftlivetime count" width={12} height={12} decoding="async" className="ml-1" src="/clock.svg" />
                                        </TooltipTrigger>
                                        <TooltipContent>
                                          <div>{getPassedTime(item.livetime)} left</div>
                                        </TooltipContent>
                                      </Tooltip>
                                    </div>
                                  ) : (
                                    <div className="ml-2 flex items-center">
                                      <Tooltip>
                                        <TooltipTrigger asChild>
                                          <span className="text-red-500 font-bold">&nbsp;FINISHED</span>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                          <div>Status</div>
                                        </TooltipContent>
                                      </Tooltip>
                                      <Tooltip>
                                        <TooltipTrigger asChild>
                                          <img alt="passlivetime count" width={12} height={12} decoding="async" className="ml-1" src="/clock.svg" />
                                        </TooltipTrigger>
                                        <TooltipContent>
                                          <div>{getPassedTime(item.livetime)} ago</div>
                                        </TooltipContent>
                                      </Tooltip>
                                    </div>
                                  )}
                                </>
                              ) : (
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <span className="text-blue-500 font-bold">&nbsp;COMPLETED</span>
                                  </TooltipTrigger>
                                  <TooltipContent>
                                    <div>Status</div>
                                  </TooltipContent>
                                </Tooltip>
                              )}
                            </TooltipProvider>
                          </div>
                        </div>
                      </div>
                      <div className="wrap min-w-[30px] w-[30px] ml-auto h-full text-white">
                        <img
                          src={
                            item.avatar === null
                              ? "/favicon-32x32.png"
                              : `${import.meta.env.VITE_PUBLIC_AVATAR_UPLOAD_URL}/${item.avatar}`
                          }
                          width={24}
                          height={24}
                          alt=""
                          className="w-[24px] h-[24px] mt-2"
                        />
                      </div>
                    </CardContent>
                  </Link>
                </Card>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 mt-8 pb-8">
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="h-10 px-4 rounded-[19px] [background:linear-gradient(90deg,rgb(220,0,211)_36.87%,rgb(12,250,245)_100%)] text-white shadow-[-1px_-1px_4px_#00000040] min-w-[100px] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <div className="flex items-center">
                <div className="p-[1px] rounded-[19px] bg-gradient-to-b from-[#DC00D3] to-[#0CFAF5]">
                  <div className="w-16 h-10 rounded-[19px] bg-[#24223c] text-white font-medium flex items-center justify-center shadow-lg">
                    {currentPage}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="h-10 px-4 rounded-[19px] [background:linear-gradient(90deg,rgb(220,0,211)_36.87%,rgb(12,250,245)_100%)] text-white shadow-[-1px_-1px_4px_#00000040] min-w-[100px] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          )}
        </ScrollArea>

        <Footer /> */}
      </div>
      
    </div>
  );
};