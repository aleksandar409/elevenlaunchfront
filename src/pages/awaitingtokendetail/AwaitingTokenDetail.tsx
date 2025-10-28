import React, { useState, useEffect, useContext } from 'react';
import { ArrowLeft } from 'lucide-react';
import { toast } from "react-toastify"
import { AwaitingToken, Participant } from '../../types';
import { useLocation } from 'react-router-dom';
import { useAnchorWallet } from '@solana/wallet-adapter-react';
import { getUserId } from '../../utils';
import { getToken, trade, getBuyers } from '../../api/token';
import { useNavigate } from 'react-router-dom';
import { useContract } from "../../contexts/ContractContext";
import Timer from "../../components/Timer";
import { RefreshContext } from '../../contexts/RefreshContext'

import { connection, addLookupTableInfo } from "../../engine/config";
import {
    VersionedTransaction,
    TransactionMessage,
    LAMPORTS_PER_SOL,
} from '@solana/web3.js'
import { send, sleep } from "../../engine/utils";
// import { awaitingTokens } from '../data/tokens';

interface TokenDetailsPageProps {
    tokenId: number;
    onBack: () => void;
}

interface TokenInfo {
    name: string;
    ticker: string;
    desc: string;
    logo: string;
    twitter: string;
    telegram: string;
    website: string;
    cdate: Date;
    // marketCap: number;
    // virtLiq: number;
    walletAddr: string;
    username: string;
    avatar: string;
    tokenBalance: number;
    solBalance: number;
    replies: number;
    bondingCurveProgress: number;
    crownDate: Date;
    tokensAvailableForSale: number;
    realQuoteReserve: number;
    tokenHolderDistribution: any[];
    hardcap: number;
    kingcap: number;

    totalsupply: number;
    decimals: number;
    tradingFee: number;
    revokeMintAuth: boolean;
    revokeFreezeAuth: boolean;
    revokeUpdateAuth: boolean;
    burnLpTokens: boolean;

    seedStep: number;
    raydiumpoolid: string;
    complete: boolean;
    completeDate: Date;
    type: string;

    // shared launch
    targetAmount: number;
    tradingPoolPercent: number;
    minBuyin: number;
    maxBuyin: number;
    creatorBuyinShared: number;
    launchMode: string;
    participantsShare: number;
    priceBySol: number;
    startDate: string;
    endDate: string;

    currentRaised: number;
}

const useRefresh = () => {
    const { fast, slow } = useContext(RefreshContext)
    return { fastRefresh: fast, slowRefresh: slow }
}

export const AwaitingTokenDetail = (): JSX.Element => {
    const { slowRefresh } = useRefresh();
    const location = useLocation();
    const addr = location.pathname.split("/")[2];
    const walletCtx = useAnchorWallet();
    const [amount, setAmount] = useState(0);

    const [presaleStarted, setPresaleStarted] = useState(false);
    const [countdown, setCountdown] = useState(0);
    const [presaleIndefinitely, setPresaleIndDefinitely] = useState(false);
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    const [token, setTokenInfo] = useState<TokenInfo | null>(null);
    const [buyers, setBuyersInfo] = useState<any[]>([]);
    // console.log("awaitingtokendetail token ==== ", token)
    // console.log("awaitingtokendetail buyers ==== ", buyers)
    const navigate = useNavigate();

    const contractContext = useContract();

    if (!('isContractInitialized' in contractContext)) {
        throw new Error("Invalid contract context");
    }

    const {
        isContractInitialized,
        getCreatePoolTx,
        getBuyTx,
        getCreateSingleLaunchTx,
        initializeContract,
        getCreateSharedLaunchTx
    } = contractContext;

    useEffect(() => {
        if (addr !== undefined && token === null) {
            getTokenInfo()
            getBuyersInfo()
        }
    }, [slowRefresh, addr, token])

    
    useEffect(() => {
        if (token) {
            const currentTime = parseInt((Date.now() / 1000).toString());
            if (token?.startDate !== "" && token?.endDate !== "") {
                const startTime = new Date(token.startDate,).getTime() / 1000;
                const endTime = new Date(token.endDate).getTime() / 1000;
                setStartDate(new Date(token.startDate).toUTCString());
                setEndDate(new Date(token.endDate).toUTCString());
                if (currentTime >= startTime) {
                    setPresaleStarted(true);
                    setCountdown(endTime);
                } else {
                    setPresaleStarted(false);
                    setCountdown(startTime);
                }
                setPresaleIndDefinitely(false);
            } else {
                setPresaleIndDefinitely(true);
            }
        }
    }, [token])

    const getTokenInfo = async () => {
        const userId = getUserId()
        const result = await getToken(addr, userId)
        if (result) {
            //   const selectedAmount = totalSupplyAmounts.find(amount => amount.value === result.totalsupply);
            //   if (selectedAmount) {
            //     setTotalSupply(selectedAmount.label);
            //   }
            // let leftLivetimeStr = getPassedTime(result.livetime);
            // setLeftLiveTimeStr(leftLivetimeStr);

            setTokenInfo(result)
            //   setIsSingleLaunch(result.type === "single")
        }
    }

    const getBuyersInfo = async () => {
        const result = await getBuyers(addr)
        if (result) {
            setBuyersInfo(result)
        }
    }

    //   const token = awaitingTokens.find(t => t.id === tokenId);

    //   if (!token) {
    //     return (
    //       <div className="min-h-screen flex items-center justify-center">
    //         <div className="text-center">
    //           <h1 className="text-2xl font-bold text-white mb-4">Token not found</h1>
    //           <button 
    //             onClick={() => navigate('/')}
    //             className="px-6 py-3 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-xl text-slate-900 font-bold"
    //           >
    //             Back to Home
    //           </button>
    //         </div>
    //       </div>
    //     );
    //   }

    // Use buyers data from API instead of hardcoded participants
    const participants: Participant[] = buyers.map((buyer, index) => ({
        address: buyer.walletAddr ? `${buyer.walletAddr.slice(0, 4)}...${buyer.walletAddr.slice(-4)}` : `Buyer${index + 1}`,
        amount: buyer.totalSolDeposited || 0,
        isCreator: buyer.isCreator || false,
        avatar: buyer.avatar || buyer.username?.charAt(0)?.toUpperCase() || String.fromCharCode(65 + index) // A, B, C, etc.
    }));

    const currentRaised = token?.currentRaised / LAMPORTS_PER_SOL;
    const targetAmount = token?.targetAmount;
    const progressPercent = (currentRaised / targetAmount) * 100;

    const tokensReceived = token?.priceBySol ? amount * LAMPORTS_PER_SOL / token?.priceBySol : 0;
    // const platformFee = amount * 0.005;
    const totalCost = amount;

    const handleBuy = async () => {
        if (!walletCtx || !walletCtx.publicKey) {
            toast.error('Please connect your wallet first!');
            return;
        }

        // Check if user is authenticated
        const userId = getUserId();
        if (!userId) {
            toast.error('Please log in to participate in the launch!');
            return;
        }

        if (amount < token.minBuyin || amount > token.maxBuyin) {
            toast.error(`Amount must be between ${token.minBuyin} and ${token.maxBuyin} SOL`);
            return;
        }

        if (token.startDate !== "" && token.endDate !== "") {
            const currentTime = parseInt((Date.now() / 1000).toString());
            const startTime = new Date(token.startDate,).getTime() / 1000;
            const endTime = new Date(token.endDate).getTime() / 1000;
            if (currentTime < startTime) {
                toast.error('Presale is not started yet!');
                return;
            }
            if (currentTime > endTime) {
                toast.error('Presale is over!');
                return;
            }
        }

        if (token.currentRaised / LAMPORTS_PER_SOL >= token.targetAmount) {
            toast.error('Target amount reached!');
            return;
        }

        let id = toast.loading(`Participating with ${amount} SOL...`);

        try {
            const isInitialized = await isContractInitialized();
            if (!isInitialized) {
                toast.dismiss(id);
                toast.error('Contract not initialized yet!');
                return;
            }

            let allIxs: any[] = [];
            let createLaunchIx = await getBuyTx(
                addr,
                amount
            );
            allIxs.push(createLaunchIx);

            const newIxs = allIxs;

            // console.log("payerKey:", walletCtx.publicKey!);
            // console.log("Instructions count:", newIxs.length);
            // console.log("Instructions:", newIxs);

            // Check for undefined PublicKeys in instructions
            newIxs.forEach((ix, index) => {
                if (ix && ix.keys) {
                    ix.keys.forEach((key: any, keyIndex: number) => {
                        if (key && key.pubkey && typeof key.pubkey.toBase58 === 'function') {
                            // Valid PublicKey
                        } else {
                            console.error(`Invalid PublicKey at instruction ${index}, key ${keyIndex}:`, key);
                        }
                    });
                }
            });

            const blockhash = (await connection.getLatestBlockhash("finalized")).blockhash;
            const message = new TransactionMessage({
                payerKey: walletCtx.publicKey!,
                instructions: newIxs,
                recentBlockhash: blockhash,
            }).compileToV0Message(Object.values({ ...(addLookupTableInfo ?? {}) }));
            const transaction = new VersionedTransaction(message);
            // transaction.sign([mintKeypair]);

            const txHash = await send(connection, walletCtx, transaction);

            toast.dismiss(id);
            toast.success(`Successfully participated with ${amount} SOL`);

            await getTokenInfo();
            await getBuyersInfo();
            // try {
            //     await trade(
            //         addr,
            //         true,
            //         amount, // To do - cryptoprince
            //         tokensReceived, // To do - cryptoprince
            //         txHash!,
            //         "",
            //         "",
            //         ""
            //     );

            //     // Refresh token and buyers data after successful trade
            //     await getTokenInfo();
            //     await getBuyersInfo();

            // } catch (tradeErr: any) {
            //     console.error('Trade API error:', tradeErr);
            //     if (tradeErr.response?.status === 403) {
            //         toast.error('Authentication failed. Please log in again.');
            //         // Optionally redirect to login page
            //         // navigate('/auth');
            //     } else if (tradeErr.response?.status === 401) {
            //         toast.error('Session expired. Please log in again.');
            //         // Optionally redirect to login page
            //         // navigate('/auth');
            //     } else {
            //         toast.error('Failed to record trade. Please contact support if this persists.');
            //     }
            // }

        } catch (err) {
            console.error('handleBuy err:', err);
            toast.dismiss(id);
            if (err instanceof Error) {
                toast.error(err.message);
            } else {
                toast.error('An unknown error occurred.');
            }
        }
    };

    return (
        <>
            {token && (
                <div className="min-h-screen max-w-7xl mx-auto">
                    {/* Back Button */}
                    <button
                        onClick={() => navigate('/')}
                        className="inline-flex items-center gap-2 text-cyan-400 font-medium mb-8 transition-all duration-300 hover:bg-cyan-400/10 px-4 py-2 rounded-lg hover:-translate-x-1"
                    >
                        <ArrowLeft size={16} />
                        Back to Discover
                    </button>

                    {/* Token Header */}
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 mb-8 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center relative overflow-hidden">
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-purple-600" />

                        <div className="flex justify-center lg:justify-start">
                            <div className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-2xl flex items-center justify-center font-bold text-2xl text-slate-900 relative">
                                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-2xl filter blur-lg opacity-50 -z-10" />
                                <img
                                    className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-2xl flex items-center justify-center font-bold text-2xl text-slate-900 relative"
                                    alt="item"
                                    style={{ visibility: 'visible' }}
                                    src={token.logo}
                                />
                            </div>
                        </div>

                        <div className="text-center lg:text-left">
                            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
                                {token.name}
                            </h1>
                            <div className="text-xl text-slate-400 mb-4">${token.ticker}</div>
                            <p className="text-slate-400 leading-relaxed">
                                {token.desc}
                            </p>
                            {token.website && token.twitter && token.telegram && (
                                <div className="flex gap-3 mt-5 justify-center lg:justify-start">
                                    <a href={token.website} className="flex items-center gap-2 text-cyan-400 px-4 py-2 border border-cyan-400/30 rounded-full text-sm transition-all duration-300 hover:bg-cyan-400/10 hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-400/20">
                                        🌐 Website
                                    </a>
                                    <a href={token.twitter} className="flex items-center gap-2 text-cyan-400 px-4 py-2 border border-cyan-400/30 rounded-full text-sm transition-all duration-300 hover:bg-cyan-400/10 hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-400/20">
                                        🐦 Twitter
                                    </a>
                                    <a href={token.telegram} className="flex items-center gap-2 text-cyan-400 px-4 py-2 border border-cyan-400/30 rounded-full text-sm transition-all duration-300 hover:bg-cyan-400/10 hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-400/20">
                                        📱 Telegram
                                    </a>
                                </div>
                            )}
                        </div>

                        <div className="flex justify-center lg:justify-end">
                            <div className="px-6 py-3 rounded-xl font-bold text-center border bg-yellow-500/10 text-yellow-400 border-yellow-500/30 shadow-lg shadow-yellow-500/20">
                                🚀 Awaiting Launch
                            </div>
                        </div>
                    </div>

                    {/* Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Left Column - Progress & Details */}
                        <div className="lg:col-span-2 space-y-8">
                            {/* Launch Progress */}
                            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-400/20 hover:border-cyan-400/30">
                                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 transform scale-x-0 hover:scale-x-100 transition-transform duration-300" />

                                <h3 className="text-xl text-cyan-400 mb-6 flex items-center gap-2">
                                    🎯 Launch Progress
                                </h3>

                                {/* Countdown */}
                                {
                                    !presaleIndefinitely && (
                                        <div className="bg-yellow-500/10 border border-yellow-500 rounded-2xl p-6 text-center mb-6">
                                            <div className="text-yellow-400 font-bold mb-5 text-lg">
                                                {
                                                    presaleStarted ? "⏰ Launch Deadline" : "⏰ Launch In"
                                                }
                                            </div>
                                            <Timer timeToEnd={countdown} />
                                        </div>
                                    )
                                }

                                {/* Launch Settings */}
                                <div className="bg-purple-600/10 border border-purple-600 rounded-2xl p-6 mb-6">
                                    <h4 className="text-purple-400 mb-5 text-lg">🔧 Launch Configuration</h4>
                                    <div className="space-y-3">
                                        <div className="flex justify-between">
                                            <span className="text-slate-400">Launch Type:</span>
                                            <span className="text-purple-400 font-bold">{token.launchMode === "target" ? "Automatic when target reached" : "Time reached"}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-slate-400">Launch Start Date:</span>
                                            <span className="text-white">
                                                {
                                                    presaleIndefinitely ? "Immediately" : startDate
                                                }
                                            </span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-slate-400">Launch End Date:</span>
                                            <span className="text-white">
                                                {
                                                    presaleIndefinitely ? "Indefinitely" : endDate
                                                }
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Progress Stats */}
                                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                                    <div className="bg-white/5 p-5 rounded-xl text-center border border-white/10 transition-all duration-300 hover:bg-white/8 hover:border-cyan-400">
                                        <span className="text-2xl font-bold text-cyan-400 block">{currentRaised} SOL</span>
                                        <div className="text-xs text-slate-400 mt-1">Raised</div>
                                    </div>
                                    <div className="bg-white/5 p-5 rounded-xl text-center border border-white/10 transition-all duration-300 hover:bg-white/8 hover:border-cyan-400">
                                        <span className="text-2xl font-bold text-cyan-400 block">{targetAmount} SOL</span>
                                        <div className="text-xs text-slate-400 mt-1">Target</div>
                                    </div>
                                    <div className="bg-white/5 p-5 rounded-xl text-center border border-white/10 transition-all duration-300 hover:bg-white/8 hover:border-cyan-400">
                                        <span className="text-2xl font-bold text-cyan-400 block">{buyers.length}</span>
                                        <div className="text-xs text-slate-400 mt-1">Participants</div>
                                    </div>
                                    <div className="bg-white/5 p-5 rounded-xl text-center border border-white/10 transition-all duration-300 hover:bg-white/8 hover:border-cyan-400">
                                        <span className="text-2xl font-bold text-cyan-400 block">{progressPercent.toFixed(1)}%</span>
                                        <div className="text-xs text-slate-400 mt-1">Complete</div>
                                    </div>
                                </div>

                                {/* Progress Bar */}
                                <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden mb-5">
                                    <div
                                        className="progress-fill h-full bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full transition-all duration-500"
                                        style={{ width: `${progressPercent}%` }}
                                    />
                                </div>
                                <div className="flex justify-between text-sm text-slate-400">
                                    <span>{currentRaised} SOL raised of {targetAmount} SOL target</span>
                                    <span>{(targetAmount - currentRaised).toFixed(2)} SOL remaining</span>
                                </div>
                            </div>

                            {/* Token Details Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {/* Token Information */}
                                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-400/20 hover:border-cyan-400/30">
                                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 transform scale-x-0 hover:scale-x-100 transition-transform duration-300" />

                                    <h3 className="text-xl text-cyan-400 mb-6 flex items-center gap-2">
                                        📊 Token Information
                                    </h3>
                                    <div className="space-y-4">
                                        {[
                                            ['Launch Type', 'Shared Launch'],
                                            ['Total Supply', `${token.totalsupply} ${token.ticker}`],
                                            ['Decimals', `${token.decimals}`],
                                            ['Tokens For Presale', `${parseInt((token.totalsupply * token.participantsShare / 100).toString())} (${token.participantsShare}%)`],
                                            ['Tokens For Liquidity', `${parseInt((token.totalsupply * token.tradingPoolPercent / 100).toString())} (${token.tradingPoolPercent}%)`],
                                            ['Creator Allocation', `${parseInt((token.totalsupply * (100 - token.participantsShare - token.tradingPoolPercent) / 100).toString())} (${100 - token.participantsShare - token.tradingPoolPercent}%)`]
                                        ].map(([label, value]) => (
                                            <div key={label} className="flex justify-between py-3 border-b border-white/10 last:border-b-0">
                                                <span className="text-slate-400 font-medium">{label}</span>
                                                <span className="text-white font-semibold">{value}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Security Features */}
                                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-400/20 hover:border-cyan-400/30">
                                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 transform scale-x-0 hover:scale-x-100 transition-transform duration-300" />

                                    <h3 className="text-xl text-cyan-400 mb-6 flex items-center gap-2">
                                        🛡️ Security Features
                                    </h3>
                                    <div className="space-y-3">
                                        {[
                                            { enabled: true, text: 'Anti-Dump Protection (24h Release)' },
                                            // { enabled: true, text: 'Sniper Protection (2% penalty)' },
                                            { enabled: token.revokeMintAuth, text: 'Mint Authority Revoked' },
                                            { enabled: token.revokeFreezeAuth, text: 'Freeze Authority Revoked' },
                                            { enabled: token.revokeUpdateAuth, text: 'Update Authority Revoked' },
                                            { enabled: token.burnLpTokens, text: 'LP Tokens Will Be Burned' },
                                            { enabled: token.tradingFee === 0 ? false : true, text: `Trading Fees (${token.tradingFee}% Buy/Sell)` },
                                        ].map((feature, index) => (
                                            <div key={index} className="flex items-center gap-3">
                                                <span className={feature.enabled ? 'text-green-400' : 'text-red-400'}>
                                                    {feature.enabled ? '✅' : '❌'}
                                                </span>
                                                <span className="text-slate-300">{feature.text}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Launch Parameters */}
                            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-400/20 hover:border-cyan-400/30">
                                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 transform scale-x-0 hover:scale-x-100 transition-transform duration-300" />

                                <h3 className="text-xl text-cyan-400 mb-6 flex items-center gap-2">
                                    ⚙️ Launch Parameters
                                </h3>
                                <div className="space-y-4">
                                    {[
                                        ['Target Amount', `${token.targetAmount} SOL`],
                                        ['Min Buy Amount', `${token.minBuyin} SOL`],
                                        ['Max Buy Amount', `${token.maxBuyin} SOL`],
                                        ['Platform Fee', '1.0% (on success only)'],
                                        // ['Creator Liquidity', '1.5 SOL']
                                    ].map(([label, value]) => (
                                        <div key={label} className="flex justify-between py-3 border-b border-white/10 last:border-b-0">
                                            <span className="text-slate-400 font-medium">{label}</span>
                                            <span className="text-white font-semibold">{value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Creator & Participants */}
                            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-400/20 hover:border-cyan-400/30">
                                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 transform scale-x-0 hover:scale-x-100 transition-transform duration-300" />

                                <h3 className="text-xl text-cyan-400 mb-6 flex items-center gap-2">
                                    👥 Creator & Participants ({buyers.length})
                                </h3>
                                <div className="space-y-2">
                                    {participants.map((participant, index) => (
                                        <div
                                            key={index}
                                            className={`flex justify-between items-center p-3 rounded-xl cursor-pointer transition-all duration-300 border ${participant.isCreator
                                                ? 'bg-cyan-400/10 border-cyan-400/30 hover:bg-cyan-400/15'
                                                : 'bg-white/5 border-transparent hover:bg-white/8 hover:translate-x-1 hover:border-cyan-400'
                                                }`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-slate-900 ${participant.isCreator
                                                    ? 'bg-gradient-to-br from-cyan-400 to-purple-600 border-2 border-cyan-400'
                                                    : 'bg-gradient-to-br from-purple-600 to-cyan-400'
                                                    }`}>
                                                    {participant.avatar}
                                                </div>
                                                <span className="font-mono text-slate-400">{participant.address}</span>
                                                {participant.isCreator && (
                                                    <span className="bg-cyan-400/20 text-cyan-400 px-3 py-1 rounded-full text-xs font-bold">
                                                        CREATOR
                                                    </span>
                                                )}
                                            </div>
                                            <span className="text-cyan-400 font-bold">{participant.amount} SOL</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Participation */}
                        <div className="lg:sticky lg:top-32">
                            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-400/20 hover:border-cyan-400/30">
                                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 transform scale-x-0 hover:scale-x-100 transition-transform duration-300" />

                                <h3 className="text-xl text-cyan-400 mb-4 flex items-center gap-2">
                                    🚀 Join Launch
                                </h3>
                                <p className="text-slate-400 mb-6 leading-relaxed">
                                    Participate in the shared launch by contributing to the funding target. Your funds are protected by smart contract escrow until launch completion.
                                </p>

                                {/* Success Info Box */}
                                <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 mb-6">
                                    <div className="font-bold text-green-400 mb-2">💡 Protected Investment</div>
                                    <div className="text-sm text-slate-400 leading-relaxed">
                                        • Funds held in smart contract escrow<br />
                                        • Automatic refund if target not reached<br />
                                        • 24-hour token release protection<br />
                                        • 2% penalty on early transfers
                                    </div>
                                </div>

                                {/* Participation Form */}
                                <form className="space-y-5">
                                    <div>
                                        <label className="block text-slate-400 mb-2 font-medium">Amount (SOL)</label>
                                        <input
                                            type="number"
                                            className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-400 focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/8 transition-all duration-300"
                                            placeholder="0.5"
                                            step="0.1"
                                            value={amount}
                                            onChange={(e) => setAmount(Number(e.target.value))}
                                        />
                                        <div className="text-xs text-slate-400 mt-1.5">
                                            {`Min: ${token.minBuyin} SOL • Max: ${token.maxBuyin} SOL per wallet`}
                                        </div>
                                    </div>

                                    {/* Calculation Display */}
                                    <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-sm">
                                        <div className="flex justify-between mb-2">
                                            <span className="text-slate-400">You'll receive:</span>
                                            <span className="text-white font-bold">~{Math.floor(tokensReceived).toLocaleString()} {token.ticker}</span>
                                        </div>
                                        {/* <div className="flex justify-between mb-2">
                                            <span className="text-slate-400">Platform fee (0.5%):</span>
                                            <span className="text-white">{platformFee.toFixed(4)} SOL</span>
                                        </div> */}
                                        <div className="flex justify-between border-t border-white/10 pt-2">
                                            <span className="text-slate-400">Total cost:</span>
                                            <span className="text-cyan-400 font-bold">{totalCost.toFixed(4)} SOL</span>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={handleBuy}
                                        className="btn-ripple w-full p-4 bg-gradient-to-r from-cyan-400 to-purple-600 border-none rounded-xl text-slate-900 font-bold text-base cursor-pointer transition-all duration-300 relative overflow-hidden hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-400/40"
                                    >
                                        <span className="relative z-10">Participate in Launch</span>
                                    </button>

                                    <div className="text-xs text-slate-400 text-center leading-relaxed">
                                        By participating, you agree to the smart contract terms.
                                        Funds are secured in escrow until launch completion.
                                    </div>
                                </form>

                                {/* Warning Info Box */}
                                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 mt-6">
                                    <div className="font-bold text-yellow-400 mb-2">⚠️ Launch Conditions</div>
                                    <div className="text-xs text-slate-400 leading-relaxed">
                                        Launch triggers automatically when {token.targetAmount} SOL target is reached OR manually after end date if target is met. If target isn't reached by end date, all funds are automatically refunded.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default AwaitingTokenDetail;