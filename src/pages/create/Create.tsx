import { useState, useEffect, useContext } from "react";
import { useAnchorWallet } from "@solana/wallet-adapter-react";
import { toast } from "react-toastify"
import { useLocation } from "react-router-dom";
import {
  VersionedTransaction,
  TransactionMessage,
  LAMPORTS_PER_SOL,
} from '@solana/web3.js'
import { useNavigate } from "react-router-dom";
import { useContract } from "../../contexts/ContractContext";
import { NATIVE_MINT } from "@solana/spl-token";
import { connection, addLookupTableInfo } from "../../engine/config";
import { createToken } from "../../engine/createToken";
import { updateToken, createUtilityTokenRequest, getUtilityToken, updateUtilityTokenLaunch } from "../../api/token";
import { getUserInfo } from "../../api/user";
import { send, sleep } from "../../engine/utils";
import Button from "../../components/ui/button";
import { Header } from "../../components/Header";
import FormInput from '../../components/Forms/FormInput';
import FormTextarea from '../../components/Forms/FormTextarea';
import FormSelect from '../../components/Forms/FormSelect';
import FormCheckbox from '../../components/Forms/FormCheckbox';
import { TokenCreationForm } from '../../types';
import BackButton from "../../components/ui/backButton";
import { RefreshContext } from '../../contexts/RefreshContext';
import { getTokenBalance } from "../../engine/utils";

const useRefresh = () => {
  const { fast, slow } = useContext(RefreshContext)
  return { fastRefresh: fast, slowRefresh: slow }
}

export const Create = (): JSX.Element => {
  const location = useLocation();
  const { fastRefresh } = useRefresh();
  const uploadimgurl = import.meta.env.VITE_PUBLIC_IMG_UPLOAD_URL;

  const walletCtx = useAnchorWallet();
  const contractContext = useContract();
  const navigate = useNavigate();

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
  // @ts-ignore
  const { getOwnerAddress } = useContract();

  const [selectedLaunchType, setSelectedLaunchType] = useState<'shared' | 'single' | null>(null);
  const [userInfo, setUserInfo] = useState<any>(null);
  const [solBalance, setSolBalance] = useState<number>(0);
  const [contractOwnerAddress, setContractOwnerAddress] = useState<string | null>(null);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<TokenCreationForm>({
    tokenName: '',
    tokenTicker: '',
    tokenImage: '',
    tokenImageName: '',
    tokenImageFile: null,
    tokenDescription: '',
    tokenWebsite: '',
    tokenTwitter: '',
    tokenTelegram: '',
    tokenDiscord: '',
    totalSupply: '1000000000',
    decimals: '6',
    launchType: 'shared',
    slotPrice: '0.1',
    numberOfSlots: '10',
    priceBySol: '0.0',
    initialLiquidity: '5.0',
    vestingSchedule: '24h',
    enableTransferHook: true,
    requireStaking: true,
    revokeMintAuth: true,
    revokeFreezeAuth: true,
    revokeUpdateAuth: true,
    burnLpTokens: true,
    tokenHold: '10.0',
    tokenShare: '10.0',
    tokenPerSlot: '100000',
    lpLockDuration: '30',
    liquidityPercentage: '50',
    launchMode: 'target',
    creatorBuyinShared: '1',
    maxBuyin: '1',
    minBuyin: '0.01',
    tradingPoolPercent: '30.0',
    targetAmount: '10.0',
    participantsShare: '10.0',
    startDate: '',
    endDate: '',
    tradingFee: '0.0',
    enableTradingFees: true,
    specifiedWallets: '',
    refundDestination: '',
    refundLaunchFees: true,
    afterSniperFee: '0.0',
    feeDestination: 'creator',
    enableSniperProtection: true,
    releaseInterval: '0.0',
    releasePercentage: '0.0',
    releaseAfterHours: '0.0',
    releaseSchedule: '',
    enableAntiDump: true,
    sniperDuration: '0.0',
    launchFee: '0.0',
  });

  const vestingOptions = [
    { value: 'immediate', label: 'Immediate Release (No Protection)' },
    { value: '24h', label: '24-Hour Full Release' },
    { value: '48h', label: '48-Hour Full Release' },
    { value: '1week', label: '1-Week Full Release' },
    { value: 'gradual_daily', label: 'Gradual: 20% Daily (5 days)' },
    { value: 'gradual_weekly', label: 'Gradual: 25% Weekly (4 weeks)' },
    { value: 'custom', label: 'Custom Schedule' },
  ];

  const decimalsOptions = [
    { value: '0', label: '0 decimals (Whole numbers only)' },
    { value: '3', label: '3 decimals' },
    { value: '6', label: '6 decimals (Standard)' },
    { value: '9', label: '9 decimals (Recommended)' },
    { value: '18', label: '18 decimals (Ethereum style)' },
  ];

  const selectLaunchType = (type: 'shared' | 'single') => {
    setSelectedLaunchType(type);
    setFormData({ ...formData, launchType: type });
    setShowForm(true);
  };

  useEffect(() => {
    if (walletCtx?.publicKey !== null) {
      getTokenBalance(walletCtx?.publicKey, NATIVE_MINT).then((balance) => {
        setSolBalance(Number(balance) / LAMPORTS_PER_SOL);
      });
    }
  }, [fastRefresh])

  // Calculate Token Share percentage automatically based on Tokens Per Slot and Number of Slots
  // useEffect(() => {
  //   if (selectedLaunchType === 'shared' && formData.tokenPerSlot && formData.numberOfSlots && formData.totalSupply) {
  //     const tokensPerSlot = Number(formData.tokenPerSlot);
  //     const numberOfSlots = Number(formData.numberOfSlots);
  //     const totalSupply = Number(formData.totalSupply);

  //     if (tokensPerSlot > 0 && numberOfSlots > 0 && totalSupply > 0) {
  //       const totalTokensForSlots = tokensPerSlot * numberOfSlots;
  //       const tokenSharePercentage = (totalTokensForSlots / totalSupply) * 100;

  //       // Update the tokenShare value automatically
  //       setFormData(prev => ({
  //         ...prev,
  //         tokenShare: tokenSharePercentage.toFixed(2)
  //       }));
  //     }
  //   }
  // }, [formData.tokenPerSlot, formData.numberOfSlots, formData.totalSupply, selectedLaunchType]);

  useEffect(() => {
    console.log("eagle formData.participantsShare = ", formData.participantsShare)
    console.log("eagle formData.targetAmount = ", formData.targetAmount)
    console.log("eagle formData.totalSupply = ", formData.totalSupply)
    if (selectedLaunchType === 'shared' && formData.participantsShare && formData.targetAmount) {
      console.log("eagle parseInt((Number(formData.targetAmount) * LAMPORTS_PER_SOL / (Number(formData.totalSupply) * Number(formData.participantsShare) / 100)).toString()).toString() = ", parseInt((Number(formData.targetAmount) * LAMPORTS_PER_SOL / (Number(formData.totalSupply) * Number(formData.participantsShare) / 100)).toString()).toString())
      setFormData(prev => ({
        ...prev,
        priceBySol: parseInt((Number(formData.targetAmount) * LAMPORTS_PER_SOL / (Number(formData.totalSupply) * Number(formData.participantsShare) / 100)).toString()).toString()
      }));
    }
  }, [selectedLaunchType, formData.participantsShare, formData.targetAmount, formData.totalSupply])

  useEffect(() => {
    const getContractOwner = async () => {
      const contractOwner = await getOwnerAddress();
      if (contractOwner) {
        setContractOwnerAddress(contractOwner.toBase58());
      }
    }
    getContractOwner();

    const initialize = async () => {
      // console.log("Initializing contract...", wallet?.publicKey?.toBase58());
      if (!walletCtx) return;

      let id;
      try {
        const isInitialized = await isContractInitialized();
        if (!isInitialized) {
          id = toast.loading("Initializing program...");
          await initializeContract();
          toast.dismiss(id);
          toast.success("Initialized program");
        }
      } catch (err: any) {
        // console.log("initializeProgram error:", err.message);
        toast.dismiss(id);
        toast.error("Failed to initialized program: " + err.message);
      }
    };

    initialize();

    const fetchUserInfo = async () => {
      if (walletCtx?.publicKey?.toBase58()) {
        const userInfo = await getUserInfo(walletCtx?.publicKey?.toBase58());
        // console.log("user::::", userInfo);

        if (!userInfo) {
          setUserInfo(null); // or handle accordingly
        } else {
          setUserInfo(userInfo); // update your state
        }
      }
    }
    fetchUserInfo();
  }, [walletCtx]);

  const handleCreateCoin = async () => {
    if (!walletCtx || !walletCtx.publicKey) {
      alert('Please connect your wallet first!');
      return;
    }

    if (!formData.tokenName) {
      toast.error('No name!')
      return
    }
    if (!formData.tokenImageName) {
      toast.error('No image uploaded!')
      return
    }
    if (!formData.tokenTicker) {
      toast.error('No ticker!')
      return
    }
    if (!formData.tokenDescription) {
      toast.error('No description!')
      return
    }
    if (selectedLaunchType === "single" && parseFloat(formData.initialLiquidity) < 0.1) {
      toast.error('Initial liquidity must be greater than 0.1 SOL!')
      return
    }
    if (selectedLaunchType === "single" && parseFloat(formData.initialLiquidity) > solBalance) {
      toast.error('Insufficient SOL balance! You have ' + solBalance + ' SOL, but you need ' + parseFloat(formData.initialLiquidity) + ' SOL to add to liquidity pool.')
      return
    }
    if (formData.launchMode === 'time' && !formData.startDate) {
      toast.error('No start date!')
      return
    }
    if (formData.launchMode === 'time' && !formData.endDate) {
      toast.error('No end date!')
      return
    }

    let id;
    if (selectedLaunchType === "single") {
      id = toast.loading(`Creating single launch token...`);
    } else {
      id = toast.loading(`Creating shared launch token...`);
    }

    try {
      const isInitialized = await isContractInitialized();
      if (!isInitialized) {
        toast.dismiss(id);
        toast.error('Contract not initialized yet!');
        return;
      }

      let allIxs: any[] = [];

      // if (selectedLaunchType === "single") {
      const { mintKeypair, imageUrl, createIxs } = await createToken(walletCtx, formData);
      allIxs = [...allIxs, ...createIxs];

      // const createPoolIx = await getCreatePoolTx(mintKeypair.publicKey.toBase58(), Number(formData.totalSupply), NATIVE_MINT, 0.0015, 86400, 0, 0, 0, 0, false);
      // allIxs.push(createPoolIx);
      let tokenHold = Number(formData.tokenHold) * Number(formData.totalSupply) / 100;

      // For shared launches, calculate tokenShare directly from the values
      let tokenLiquidity;
      let tokenShare;
      if (selectedLaunchType === "single") {
        tokenLiquidity = Number(formData.totalSupply) * Number(formData.liquidityPercentage) / 100;
      } else {
        tokenLiquidity = Number(formData.totalSupply) * Number(formData.tradingPoolPercent) / 100;
        tokenShare = Number(formData.participantsShare) * Number(formData.totalSupply) / 100;
      }
      let createLaunchIx;

      if (selectedLaunchType === "single") {
        // Debug logging to check values
        console.log("Debug values for single launch:");
        console.log("solLiquidity:", Number(formData.initialLiquidity));
        console.log("tokenLiquidity:", tokenLiquidity);
        console.log("mintKeypair:", mintKeypair.publicKey.toBase58());
        console.log("NATIVE_MINT:", NATIVE_MINT);
        console.log("formData.decimals:", Number(formData.decimals));
        console.log("contractOwnerAddress:", contractOwnerAddress);

        createLaunchIx = await getCreateSingleLaunchTx(
          Number(formData.initialLiquidity),
          tokenLiquidity,
          mintKeypair.publicKey.toBase58(),
          NATIVE_MINT,
          Number(formData.decimals),
          contractOwnerAddress
        );
      } else {
        // let solLiquidity = Number(formData.slotPrice) * Number(formData.numberOfSlots);
        let solLiquidity = Number(formData.targetAmount);

        // Debug logging to check values
        console.log("Debug values for shared launch:");
        console.log("slotPrice:", formData.slotPrice);
        console.log("numberOfSlots:", formData.numberOfSlots);
        console.log("tokenPerSlot:", formData.tokenPerSlot);
        console.log("tokenShare (percentage):", formData.tokenShare);
        console.log("tokenShare (absolute tokens):", tokenShare);
        console.log("solLiquidity:", solLiquidity);
        console.log("tokenLiquidity:", tokenLiquidity);
        console.log("totalSupply:", formData.totalSupply);

        createLaunchIx = await getCreateSharedLaunchTx(
          mintKeypair.publicKey.toBase58(),
          NATIVE_MINT,
          Number(formData.decimals),
          contractOwnerAddress,
          Number(formData.priceBySol),
          // Number(formData.slotPrice),
          // Number(formData.tokenPerSlot),
          solLiquidity,
          tokenLiquidity,
          tokenShare
        );
      }
      allIxs.push(createLaunchIx);

      // if (Number(amount) > 0) {
      //   const buyIx = await getBuyTx(mintKeypair.publicKey.toBase58(), Number(amount), null, 0, 0);
      //   allIxs.push(buyIx);
      // }

      const newIxs = allIxs;

      console.log("payerKey:", walletCtx.publicKey!);
      console.log("Instructions count:", newIxs.length);
      console.log("Instructions:", newIxs);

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
      transaction.sign([mintKeypair]);

      const txHash = await send(connection, walletCtx, transaction);

      await sleep(1000);
      console.log("eagle updateToken");
      const result = await updateToken(
        formData.tokenName,
        formData.tokenTicker,
        formData.tokenDescription,
        imageUrl,
        formData.tokenTwitter,
        formData.tokenTelegram,
        formData.tokenWebsite,
        mintKeypair.publicKey.toBase58(),
        Number(formData.totalSupply),
        Number(formData.decimals),
        Number(formData.tradingFee),
        selectedLaunchType,
        selectedLaunchType === "single" ? 0 : Number(formData.slotPrice),
        selectedLaunchType === "single" ? 0 : Number(formData.tokenPerSlot),
        selectedLaunchType === "single" ? 0 : Number(formData.numberOfSlots),
        selectedLaunchType === "single" ? Number(formData.initialLiquidity) : Number(formData.slotPrice) * Number(formData.numberOfSlots),
        selectedLaunchType === "single" ? '' : formData.vestingSchedule,
        selectedLaunchType === "single" ? false : formData.enableTransferHook,
        selectedLaunchType === "single" ? false : formData.requireStaking,
        formData.revokeMintAuth,
        formData.revokeFreezeAuth,
        formData.revokeUpdateAuth,
        formData.burnLpTokens,
        Number(formData.tokenHold),
        selectedLaunchType === "single" ? 0 : Number(formData.tokenShare),
        formData.feeDestination as string,
        // shared launch
        Number(formData.targetAmount),
        Number(formData.tradingPoolPercent),
        Number(formData.minBuyin),
        Number(formData.maxBuyin),
        Number(formData.creatorBuyinShared),
        formData.launchMode as string,
        Number(formData.participantsShare),
        Number(formData.priceBySol),
        formData.startDate as string,
        formData.endDate as string
      );

      console.log("eagle updateToken result", result);
      if (!result) {
        toast.dismiss(id);
        toast.error("Failed to update token info!");
        return;
      }

      toast.dismiss(id);
      toast.success(`Created liquidity with token '${formData.tokenName}'`);

      if (selectedLaunchType === "single") {
        navigate(`/token/${mintKeypair.publicKey.toBase58()}`);
      } else {
        navigate(`/awaitingtokendetail/${mintKeypair.publicKey.toBase58()}`);
      }
      // } else {
      //   const result = await createUtilityTokenRequest(
      //     formData.tokenName,
      //     formData.tokenTicker,
      //     formData.tokenDescription,
      //     formData.tokenImageFile,
      //     formData.tokenTwitter,
      //     formData.tokenTelegram,
      //     formData.tokenWebsite,
      //     '',
      //     Number(formData.totalSupply)
      //   );

      //   toast.dismiss(id);
      //   if (result.id === 0) {
      //     toast.error(`${result.message}`);
      //   } else {
      //     toast.success(`${result.message}`);
      //   }

      //   if (result.id) {
      //     navigate(`/`);
      //   }
      // }

      // Build configuration summary
      // let configSummary = `Creating ${selectedLaunchType} launch token:\n\n`;
      // configSummary += `📋 Token Details:\n`;
      // configSummary += `• Name: ${formData.tokenName}\n`;
      // configSummary += `• Ticker: $${formData.tokenTicker}\n`;
      // configSummary += `• Description: ${formData.tokenDescription.substring(0, 50)}${formData.tokenDescription.length > 50 ? '...' : ''}\n`;
      // configSummary += `• Total Supply: ${parseInt(formData.totalSupply).toLocaleString()} tokens\n`;
      // configSummary += `• Decimals: ${formData.decimals}\n\n`;

      // if (formData.tokenWebsite || formData.tokenTwitter || formData.tokenTelegram) {
      //   configSummary += `🔗 Social Links:\n`;
      //   if (formData.tokenWebsite) configSummary += `• Website: ${formData.tokenWebsite}\n`;
      //   if (formData.tokenTwitter) configSummary += `• Twitter: ${formData.tokenTwitter}\n`;
      //   if (formData.tokenTelegram) configSummary += `• Telegram: ${formData.tokenTelegram}\n`;
      //   configSummary += `\n`;
      // }

      // configSummary += `💰 Platform Fees:\n`;
      // if (selectedLaunchType === 'shared') {
      //   configSummary += `• Creation Fee: FREE\n`;
      //   configSummary += `• Success Fee: 0.5% of total raised (only if launch succeeds)\n\n`;
      // } else {
      //   configSummary += `• Creation Fee: 0.005 SOL (~$1) - cheapest anywhere!\n`;
      //   configSummary += `• No additional fees\n\n`;
      // }

      // configSummary += `🔒 Security Configuration:\n`;
      // configSummary += `• Mint Authority: ${formData.revokeMintAuth ? '✅ Revoked (Secure)' : '⚠️ NOT Revoked (Risky)'}\n`;
      // configSummary += `• Freeze Authority: ${formData.revokeFreezeAuth ? '✅ Revoked (Secure)' : '⚠️ NOT Revoked (Risky)'}\n`;
      // configSummary += `• Update Authority: ${formData.revokeUpdateAuth ? '✅ Revoked (Secure)' : '⚠️ NOT Revoked (Risky)'}\n`;
      // configSummary += `• LP Tokens: ${formData.burnLpTokens ? '✅ Will be burned (Secure)' : '⚠️ Will NOT be burned (Risky)'}\n\n`;

      // alert(configSummary);

      // Reset form and go back to discover
      setShowForm(false);
      setSelectedLaunchType(null);
      // onPageChange('discover');
    } catch (err) {
      console.error('handleCreateCoin err:', err);
      toast.dismiss(id);
      if (err instanceof Error) {
        toast.error(err.message);
      } else {
        toast.error('An unknown error occurred.');
      }
    }
  };


  return (
    <div className="px-[30px] sm:px-4 pb-[50px]">
      <BackButton />

      {/* Header */}
      <div className="text-center mb-8 md:mb-10 py-6 md:py-10">
        <h1
          className="text-3xl md:text-5xl font-black mb-4 bg-gradient-to-r from-[#00ffcc] via-[#7b3ff2] to-[#ff3366] bg-clip-text text-transparent"
          style={{
            backgroundSize: '200% auto',
            animation: 'gradient-shift 3s ease infinite'
          }}
        >
          Create Your Token
        </h1>
        <p className="text-base md:text-lg text-gray-400 px-4">
          Launch your token on Solana with advanced features, community funding, and professional-grade security.
        </p>
      </div>

      {/* Launch Type Selection - Always Visible */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8 mb-8 md:mb-10">
        <div
          className={`bg-white/3 backdrop-blur-xl border rounded-2xl p-4 md:p-8 cursor-pointer transition-all duration-300 relative overflow-hidden ${selectedLaunchType === 'single'
              ? 'border-[#00ffcc] shadow-2xl shadow-cyan-400/30'
              : 'border-white/30 hover:border-[#00ffcc]/50 hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-400/20'
            }`}
          onClick={() => selectLaunchType('single')}
        >
          <div className={`absolute -inset-0.5 bg-gradient-to-br from-[#00ffcc] to-[#7b3ff2] rounded-2xl transition-opacity duration-300 -z-10 ${selectedLaunchType === 'single' ? 'opacity-100' : 'opacity-0'
            }`} />

          <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-5">
            <div className="w-12 h-12 md:w-15 md:h-15 bg-gradient-to-br from-[#00ffcc] to-[#7b3ff2] rounded-2xl flex items-center justify-center text-2xl md:text-3xl">
              ⚡
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white">Single Launch</h3>
          </div>

          <p className="text-sm md:text-base text-gray-300 mb-4 md:mb-5">
            Launch immediately with your own liquidity. Full control, instant deployment.
          </p>

          <div className="space-y-2 md:space-y-3 mb-4 md:mb-6">
            {[
              'Instant launch with your liquidity',
              'Complete control over token distribution',
              'Immediate trading on all DEXs',
              // 'Optional sniper protection'
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-2 md:gap-3 text-xs md:text-sm">
                <span className="text-green-400">✅</span>
                <span className="text-gray-300">{feature}</span>
              </div>
            ))}
          </div>

          <div className="bg-cyan-400/10 border border-cyan-400/30 rounded-xl p-3 md:p-4 text-center font-bold text-[#00ffcc] text-sm md:text-base">
            Platform Fee: 0.005 SOL (~$1)
          </div>
        </div>

        <div
          className={`bg-white/3 backdrop-blur-xl border rounded-2xl p-4 md:p-8 cursor-pointer transition-all duration-300 relative overflow-hidden ${selectedLaunchType === 'shared'
              ? 'border-[#00ffcc] shadow-2xl shadow-cyan-400/30'
              : 'border-white/30 hover:border-[#00ffcc]/50 hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-400/20'
            }`}
          onClick={() => selectLaunchType('shared')}
        >
          <div className={`absolute -inset-0.5 bg-gradient-to-br from-[#00ffcc] to-[#7b3ff2] rounded-2xl transition-opacity duration-300 -z-10 ${selectedLaunchType === 'shared' ? 'opacity-100' : 'opacity-0'
            }`} />

          <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-5">
            <div className="w-12 h-12 md:w-15 md:h-15 bg-gradient-to-br from-[#00ffcc] to-[#7b3ff2] rounded-2xl flex items-center justify-center text-2xl md:text-3xl">
              🤝
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white">Shared Launch</h3>
          </div>

          <p className="text-sm md:text-base text-gray-300 mb-4 md:mb-5">
            Community-funded launch with early backers. Built-in anti-dump protection.
          </p>

          <div className="space-y-2 md:space-y-3 mb-4 md:mb-6">
            {[
              'Community-funded liquidity pool',
              'Built-in anti-dump protection',
              'Flexible buy-in ranges',
              'Automated or manual launch'
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-2 md:gap-3 text-xs md:text-sm">
                <span className="text-green-400">✅</span>
                <span className="text-gray-300">{feature}</span>
              </div>
            ))}
          </div>

          <div className="bg-cyan-400/10 border border-cyan-400/30 rounded-xl p-3 md:p-4 text-center font-bold text-[#00ffcc] text-sm md:text-base">
            Platform Fee: 1% of total raised (only on success)
          </div>
        </div>
      </div>

      {/* Token Form - Show when launch type is selected */}
      {showForm && (
        <div className="space-y-6 md:space-y-8">
          {/* Basic Token Information */}
          <div className="bg-white/3 backdrop-blur-xl border border-white/30 rounded-3xl p-4 md:p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00ffcc] to-[#7b3ff2]" />

            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 flex items-center gap-3">
              🏷️ Basic Token Information
            </h2>
            <p className="text-sm md:text-base text-gray-400 mb-4 md:mb-6">Define your token's core identity and branding</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div>
                <label className="block text-white font-semibold mb-2">
                  Token Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="tokenName"
                  value={formData.tokenName}
                  onChange={(e) => setFormData({ ...formData, tokenName: e.target.value })}
                  placeholder="e.g., LaunchEleven Token"
                  className="w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white placeholder-gray-500 transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/30"
                  maxLength={32}
                  required
                />
                <p className="text-xs text-gray-500 mt-1">Maximum 32 characters</p>
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">
                  Token Symbol <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="tokenSymbol"
                  value={formData.tokenTicker}
                  onChange={(e) => setFormData({ ...formData, tokenTicker: e.target.value })}
                  placeholder="e.g., L11"
                  className="w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white placeholder-gray-500 transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/30 uppercase"
                  maxLength={10}
                  required
                />
                <p className="text-xs text-gray-500 mt-1">Maximum 10 characters, will be uppercase</p>
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-white font-semibold mb-2">Token Image <span className="text-red-400">*</span></label>
              <input
                type="file"
                name="tokenImage"
                accept="image/*"
                onChange={(e) => {
                  if (e.target.files && e.target.files.length > 0) {
                    const src = URL.createObjectURL(e.target.files[0])
                    setFormData({ ...formData, tokenImage: src, tokenImageName: e.target.files[0].name, tokenImageFile: e.target.files[0] })
                  }
                  else {
                    setFormData({ ...formData, tokenImage: '', tokenImageName: '', tokenImageFile: null })
                  }
                }}
                className="w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/30"
              />
              <p className="text-xs text-gray-500 mt-1">Optional. Recommended: 512x512px, PNG/JPG format</p>
            </div>

            <div className="mt-6">
              <label className="block text-white font-semibold mb-2">Description <span className="text-red-400">*</span></label>
              <textarea
                name="tokenDescription"
                value={formData.tokenDescription}
                onChange={(e) => setFormData({ ...formData, tokenDescription: e.target.value })}
                placeholder="Describe your token's purpose, utility, and vision..."
                className="w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white placeholder-gray-500 transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/30 min-h-[100px] resize-y"
              />
              <p className="text-xs text-gray-500 mt-1">Optional. This will appear on your token page and DEX listings</p>
            </div>

            {/* Social Links */}
            <div className="mt-8">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">🔗 Social Links & Metadata</h3>
              <p className="text-gray-400 mb-6">Add your project's social presence (all optional)</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white font-semibold mb-2">Website</label>
                  <input
                    type="url"
                    name="website"
                    value={formData.tokenWebsite || ''}
                    onChange={(e) => setFormData({ ...formData, tokenWebsite: e.target.value })}
                    placeholder="https://yourproject.com"
                    className="w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white placeholder-gray-500 transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/30"
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">Twitter/X</label>
                  <input
                    type="url"
                    name="twitter"
                    value={formData.tokenTwitter || ''}
                    onChange={(e) => setFormData({ ...formData, tokenTwitter: e.target.value })}
                    placeholder="https://twitter.com/yourproject"
                    className="w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white placeholder-gray-500 transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/30"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div>
                  <label className="block text-white font-semibold mb-2">Telegram</label>
                  <input
                    type="url"
                    name="telegram"
                    value={formData.tokenTelegram || ''}
                    onChange={(e) => setFormData({ ...formData, tokenTelegram: e.target.value })}
                    placeholder="https://t.me/yourproject"
                    className="w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white placeholder-gray-500 transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/30"
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">Discord</label>
                  <input
                    type="url"
                    name="discord"
                    value={formData.tokenDiscord || ''}
                    onChange={(e) => setFormData({ ...formData, tokenDiscord: e.target.value })}
                    placeholder="https://discord.gg/yourproject"
                    className="w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white placeholder-gray-500 transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/30"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* SPL Token Configuration */}
          <div className="bg-white/3 backdrop-blur-xl border border-white/30 rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00ffcc] to-[#7b3ff2]" />

            <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
              ⚙️ SPL Token Configuration
            </h2>
            <p className="text-gray-400 mb-6">Configure your token's technical parameters</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white font-semibold mb-2">
                  Total Supply <span className="text-red-400">*</span>
                </label>
                <input
                  type="number"
                  name="totalSupply"
                  value={formData.totalSupply}
                  onChange={(e) => setFormData({ ...formData, totalSupply: e.target.value })}
                  className="w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/30"
                  min="1"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">Total number of tokens to create</p>
              </div>

              <div>
                <FormSelect
                  label="Decimals"
                  name="decimals"
                  value={formData.decimals}
                  onChange={(value) => setFormData({ ...formData, decimals: value })}
                  options={[
                    { value: "0", label: "0 (Whole numbers only)" },
                    { value: "3", label: "3 decimals" },
                    { value: "6", label: "6 decimals (Standard)" },
                    { value: "9", label: "9 decimals (Recommended)" },
                    { value: "18", label: "18 decimals (Ethereum style)" }
                  ]}
                  required
                />
              </div>
            </div>

            {/* Token Authorities */}
            <div className="mt-8">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">🔐 Token Authorities</h3>
              <p className="text-gray-400 mb-6">Security settings for your token (all optional but recommended)</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { key: 'revokeMintAuth', label: 'Revoke Mint Authority', help: '✅ Recommended: Prevents creating more tokens later' },
                  { key: 'revokeFreezeAuth', label: 'Revoke Freeze Authority', help: '✅ Recommended: Prevents freezing user accounts' },
                  { key: 'revokeUpdateAuth', label: 'Revoke Update Authority', help: '✅ Recommended: Makes token metadata immutable' },
                  { key: 'burnLpTokens', label: 'Burn LP Tokens', help: '✅ Recommended: Locks liquidity permanently' }
                ].map((setting) => (
                  <div key={setting.key} className="flex items-center gap-3 p-4 bg-white/3 border border-white/30 rounded-xl cursor-pointer transition-all duration-300 hover:bg-white/5 hover:border-[#00ffcc]">
                    <input
                      type="checkbox"
                      name={setting.key}
                      checked={formData[setting.key as keyof typeof formData] as boolean}
                      onChange={(e) => setFormData({ ...formData, [setting.key]: e.target.checked })}
                      className="w-5 h-5 accent-[#00ffcc] cursor-pointer"
                    />
                    <label className="cursor-pointer flex-1">
                      <div className="font-medium text-white">{setting.label}</div>
                      <div className="text-xs text-gray-400 mt-1">{setting.help}</div>
                    </label>
                  </div>
                ))}
              </div>

              {/* LP Lock Option */}
              {!formData.burnLpTokens && (
                <div className="mt-6">
                  <label className="block text-white font-semibold mb-2">Lock LP Tokens Duration (days)</label>
                  <input
                    type="number"
                    name="lpLockDuration"
                    value={formData.lpLockDuration}
                    onChange={(e) => setFormData({ ...formData, lpLockDuration: e.target.value })}
                    placeholder="365"
                    className="w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/30"
                    min="1"
                  />
                  <p className="text-xs text-gray-500 mt-1">Number of days to lock liquidity tokens</p>
                </div>
              )}

              <div className="mt-4 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl">
                <div className="text-yellow-400 text-sm">⚠️ You can either burn OR lock LP tokens, not both.</div>
              </div>
            </div>
          </div>

          {/* Launch Configuration */}
          <div className="bg-white/3 backdrop-blur-xl border border-white/30 rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00ffcc] to-[#7b3ff2]" />

            <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
              🚀 Launch Configuration
            </h2>
            <p className="text-gray-400 mb-6">Configure how your token will be launched</p>

            {/* Single Launch Configuration */}
            {selectedLaunchType === 'single' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-white font-semibold mb-2">Initial Liquidity Allocation</label>
                  <input
                    type="range"
                    name="liquidityPercentage"
                    value={formData.liquidityPercentage}
                    onChange={(e) => setFormData({ ...formData, liquidityPercentage: e.target.value })}
                    min="30"
                    max="100"
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-400 mt-2">
                    <span>30%</span>
                    <span className="text-[#00ffcc] font-bold">{formData.liquidityPercentage}%</span>
                    <span>100%</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Percentage of tokens going to liquidity pool (30-100%). Remaining tokens go to your wallet.</p>
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">SOL for Initial Liquidity Pool <span className="text-red-400">*</span></label>
                  <input
                    type="number"
                    name="creatorBuyinSingle"
                    value={formData.initialLiquidity}
                    onChange={(e) => setFormData({ ...formData, initialLiquidity: e.target.value })}
                    min="0.1"
                    step="0.1"
                    placeholder="0.0"
                    className="w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/30"
                  />
                  <p className="text-xs text-gray-500 mt-1">Required. Amount of SOL you want to add to liquidity pool. Minimum 0.1 SOL</p>
                </div>
              </div>
            )}

            {/* Shared Launch Configuration */}
            {selectedLaunchType === 'shared' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Target Amount (SOL) <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="number"
                      name="targetAmount"
                      value={formData.targetAmount}
                      onChange={(e) => setFormData({ ...formData, targetAmount: e.target.value })}
                      min="0.1"
                      step="0.1"
                      placeholder="0.0"
                      className="w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/30"
                      required
                    />
                    <p className="text-xs text-gray-500 mt-1">Leave empty for unlimited funding</p>
                  </div>
                  <div>
                    <label className="block text-white font-semibold mb-2">Trading Pool %</label>
                    <input
                      type="number"
                      name="tradingPoolPercent"
                      value={formData.tradingPoolPercent}
                      onChange={(e) => setFormData({ ...formData, tradingPoolPercent: e.target.value })}
                      min="30"
                      max="100"
                      step="1"
                      className="w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/30"
                    />
                    <p className="text-xs text-gray-500 mt-1">Minimum 30%. Percentage of funds for liquidity pool</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Min Buy-in (SOL) <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="number"
                      name="minBuyin"
                      value={formData.minBuyin}
                      onChange={(e) => setFormData({ ...formData, minBuyin: e.target.value })}
                      min="0.01"
                      step="0.01"
                      placeholder="0.01"
                      className="w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/30"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Max Buy-in (SOL) <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="number"
                      name="maxBuyin"
                      value={formData.maxBuyin}
                      onChange={(e) => setFormData({ ...formData, maxBuyin: e.target.value })}
                      min="0.01"
                      step="0.1"
                      placeholder="1.0"
                      className="w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/30"
                      required
                    />
                  </div>
                  {/* <div>
                    <label className="block text-white font-semibold mb-2">Creator (your) Buy-in (SOL)</label>
                    <input
                      type="number"
                      name="creatorBuyinShared"
                      value={formData.creatorBuyinShared}
                      onChange={(e) => setFormData({ ...formData, creatorBuyinShared: e.target.value })}
                      min="0"
                      step="0.1"
                      placeholder="0.0"
                      className="w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/30"
                    />
                  </div> */}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <FormSelect
                      label="Launch Mode"
                      name="launchMode"
                      value={String(formData.launchMode)}
                      onChange={(value) => setFormData({ ...formData, launchMode: value })}
                      options={[
                        { value: "target", label: "Auto-launch when target is reached" },
                        // { value: "manual", label: "Manual launch (button press required)" }
                        { value: "time", label: "Right after end date and time" }
                      ]}
                    />
                  </div>
                  <div>
                    <label className="block text-white font-semibold mb-2">Participants Share %</label>
                    <input
                      type="number"
                      name="participantsShare"
                      value={formData.participantsShare}
                      onChange={(e) => setFormData({ ...formData, participantsShare: e.target.value })}
                      min="1"
                      max="70"
                      step="1"
                      className="w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/30"
                    />
                    <p className="text-xs text-gray-500 mt-1">Percentage of tokens allocated to participants</p>
                  </div>
                </div>

                {/* Launch Timing */}
                <div>
                  <h4 className="text-white font-semibold mb-4">
                    Participation Timing
                    {
                      formData.launchMode === 'target' ? ' (Optional)' : <span className="text-red-400"> *</span>
                    }
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white font-semibold mb-2">Start Date & Time (UTC)</label>
                      <input
                        type="datetime-local"
                        name="startDate"
                        value={formData.startDate}
                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                        className="w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/30"
                      />
                    </div>
                    <div>
                      <label className="block text-white font-semibold mb-2">End Date & Time (UTC)</label>
                      <input
                        type="datetime-local"
                        name="endDate"
                        value={formData.endDate}
                        onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                        className="w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/30"
                      />
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">Leave empty to start immediately and run indefinitely</p>
                </div>
              </div>
            )}
          </div>

          {/* Anti-Dump Protection (Shared Launch Only) */}
          {selectedLaunchType === 'shared' && (
            <div className="bg-white/3 backdrop-blur-xl border border-white/30 rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00ffcc] to-[#7b3ff2]" />

              <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                🛡️ Anti-Dump Protection
              </h2>
              <p className="text-gray-400 mb-6">Protect your token from immediate selling after launch (Shared Launch only)</p>

              <div className="flex items-center gap-3 p-4 bg-white/3 border border-white/30 rounded-xl cursor-pointer transition-all duration-300 hover:bg-white/5 hover:border-[#00ffcc]">
                <input
                  type="checkbox"
                  name="enableAntiDump"
                  checked={formData.enableAntiDump}
                  onChange={(e) => setFormData({ ...formData, enableAntiDump: e.target.checked })}
                  className="w-5 h-5 accent-[#00ffcc] cursor-pointer"
                />
                <label className="cursor-pointer flex-1">
                  <div className="font-medium text-white">Enable Anti-Dump Protection</div>
                  <div className="text-xs text-gray-400 mt-1">Time-lock presale tokens to prevent immediate selling</div>
                </label>
              </div>

              {formData.enableAntiDump && (
                <div className="mt-6 space-y-6">
                  <div>
                    <FormSelect
                      label="Release Schedule"
                      name="releaseSchedule"
                      value={String(formData.releaseSchedule)}
                      onChange={(value) => setFormData({ ...formData, releaseSchedule: value })}
                      options={[
                        { value: "all_after", label: "Release all tokens after X hours" },
                        { value: "gradual", label: "Gradual release over time" }
                      ]}
                    />
                  </div>

                  {formData.releaseSchedule === 'all_after' ? (
                    <div>
                      <label className="block text-white font-semibold mb-2">Release After (hours)</label>
                      <input
                        type="number"
                        name="releaseAfterHours"
                        value={formData.releaseAfterHours}
                        onChange={(e) => setFormData({ ...formData, releaseAfterHours: e.target.value })}
                        min="1"
                        max="8760"
                        className="w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/30"
                      />
                      <p className="text-xs text-gray-500 mt-1">Number of hours to wait before releasing all tokens</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-white font-semibold mb-2">Release Percentage (%)</label>
                        <input
                          type="number"
                          name="releasePercentage"
                          value={formData.releasePercentage}
                          onChange={(e) => setFormData({ ...formData, releasePercentage: e.target.value })}
                          min="1"
                          max="100"
                          className="w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/30"
                        />
                      </div>
                      <div>
                        <label className="block text-white font-semibold mb-2">Release Interval (hours)</label>
                        <input
                          type="number"
                          name="releaseInterval"
                          value={formData.releaseInterval}
                          onChange={(e) => setFormData({ ...formData, releaseInterval: e.target.value })}
                          min="1"
                          className="w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/30"
                        />
                      </div>
                    </div>
                  )}
                  <p className="text-xs text-gray-500">Release X% of tokens every Y hours until all are released</p>
                </div>
              )}
            </div>
          )}

          {/* Sniper Protection */}
          {/* <div className="bg-white/3 backdrop-blur-xl border border-white/30 rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00ffcc] to-[#7b3ff2]" />
            
            <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
              ⚡ Sniper Protection
            </h2>
            <p className="text-gray-400 mb-6">Temporary high fees to discourage bot sniping at launch</p>

            <div className="flex items-center gap-3 p-4 bg-white/3 border border-white/30 rounded-xl cursor-pointer transition-all duration-300 hover:bg-white/5 hover:border-[#00ffcc]">
              <input
                type="checkbox"
                name="enableSniperProtection"
                checked={formData.enableSniperProtection}
                onChange={(e) => setFormData({ ...formData, enableSniperProtection: e.target.checked })}
                className="w-5 h-5 accent-[#00ffcc] cursor-pointer"
              />
              <label className="cursor-pointer flex-1">
                <div className="font-medium text-white">Enable Sniper Protection</div>
                <div className="text-xs text-gray-400 mt-1">Apply high fees for the first few minutes after launch</div>
              </label>
            </div>

            {formData.enableSniperProtection && (
              <div className="mt-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white font-semibold mb-2">Launch Fee (%)</label>
                    <input
                      type="number"
                      name="launchFee"
                      value={formData.launchFee}
                      onChange={(e) => setFormData({ ...formData, launchFee: e.target.value })}
                      min="1"
                      max="99"
                      className="w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/30"
                    />
                    <p className="text-xs text-gray-500 mt-1">Percentage fee for early transactions</p>
                  </div>
                  <div>
                    <label className="block text-white font-semibold mb-2">Duration (minutes)</label>
                    <input
                      type="number"
                      name="sniperDuration"
                      value={formData.sniperDuration}
                      onChange={(e) => setFormData({ ...formData, sniperDuration: e.target.value })}
                      min="1"
                      max="60"
                      className="w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/30"
                    />
                    <p className="text-xs text-gray-500 mt-1">How long to apply sniper protection</p>
                  </div>
                </div>

                <div>
                  <FormSelect
                    label="Fee Destination"
                    name="feeDestination"
                    value={String(formData.feeDestination)}
                    onChange={(value) => setFormData({ ...formData, feeDestination: value })}
                    options={[
                      { value: "creator", label: "Creator Wallet" },
                      { value: "burn", label: "Burn Address (Remove from circulation)" },
                      { value: "liquidity", label: "Liquidity Pool (Price stability)" }
                    ]}
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">After Sniper Protection Fee (%)</label>
                  <input
                    type="number"
                    name="afterSniperFee"
                    value={formData.afterSniperFee}
                    onChange={(e) => setFormData({ ...formData, afterSniperFee: e.target.value })}
                    min="0"
                    max="25"
                    step="0.1"
                    className="w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/30"
                  />
                  <p className="text-xs text-gray-500 mt-1">Normal trading fee after sniper protection ends</p>
                </div>

                <div className="flex items-center gap-3 p-4 bg-white/3 border border-white/30 rounded-xl cursor-pointer transition-all duration-300 hover:bg-white/5 hover:border-[#00ffcc]">
                  <input
                    type="checkbox"
                    name="refundLaunchFees"
                    checked={formData.refundLaunchFees}
                    onChange={(e) => setFormData({ ...formData, refundLaunchFees: e.target.checked })}
                    className="w-5 h-5 accent-[#00ffcc] cursor-pointer"
                  />
                  <label className="cursor-pointer flex-1">
                    <div className="font-medium text-white">Refund Launch Fees</div>
                    <div className="text-xs text-gray-400 mt-1">Refund sniper protection fees to affected wallets</div>
                  </label>
                </div>

                {formData.refundLaunchFees && (
                  <div className="space-y-4">
                    <div>
                      <FormSelect
                        label="Refund Destination"
                        name="refundDestination"
                        value={String(formData.refundDestination)}
                        onChange={(value) => setFormData({ ...formData, refundDestination: value })}
                        options={[
                          { value: "creator", label: "Creator Wallet" },
                          { value: "specified", label: "Specified Wallets" }
                        ]}
                      />
                    </div>
                    
                    {formData.refundDestination === 'specified' && (
                      <div>
                        <label className="block text-white font-semibold mb-2">Wallet Addresses</label>
                        <textarea
                          name="specifiedWallets"
                          value={formData.specifiedWallets}
                          onChange={(e) => setFormData({ ...formData, specifiedWallets: e.target.value })}
                          placeholder="Enter wallet addresses, one per line&#10;7k9L...x8mN&#10;Abc1...xyz9&#10;..."
                          className="w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white placeholder-gray-500 transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/30 min-h-[100px] resize-y"
                        />
                        <p className="text-xs text-gray-500 mt-1">Enter Solana wallet addresses, one per line</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
              <div className="text-red-400 text-sm">⚠️ You cannot enable both Sniper Protection and Trading Fees. Please choose one.</div>
            </div>
          </div> */}

          {/* Trading Fees */}
          <div className="bg-white/3 backdrop-blur-xl border border-white/30 rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00ffcc] to-[#7b3ff2]" />

            <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
              💰 Trading Fees
            </h2>
            <p className="text-gray-400 mb-6">Ongoing fees for buy/sell transactions</p>

            <div className="flex items-center gap-3 p-4 bg-white/3 border border-white/30 rounded-xl cursor-pointer transition-all duration-300 hover:bg-white/5 hover:border-[#00ffcc]">
              <input
                type="checkbox"
                name="enableTradingFees"
                checked={formData.enableTradingFees}
                onChange={(e) => setFormData({ ...formData, enableTradingFees: e.target.checked })}
                className="w-5 h-5 accent-[#00ffcc] cursor-pointer"
              />
              <label className="cursor-pointer flex-1">
                <div className="font-medium text-white">Enable Trading Fees</div>
                <div className="text-xs text-gray-400 mt-1">Apply fees to all buy/sell transactions</div>
              </label>
            </div>

            {formData.enableTradingFees && (
              <div className="mt-6">
                <label className="block text-white font-semibold mb-2">Trading Fee (%)</label>
                <input
                  type="number"
                  name="tradingFee"
                  value={formData.tradingFee}
                  onChange={(e) => setFormData({ ...formData, tradingFee: e.target.value })}
                  min="0"
                  max="25"
                  step="0.1"
                  className="w-full p-4 bg-white/5 border border-white/30 rounded-xl text-white transition-all duration-300 focus:border-[#00ffcc] focus:shadow-lg focus:shadow-cyan-400/20 focus:bg-white/30"
                />
                <p className="text-xs text-gray-500 mt-1">Fee applied to both buy and sell transactions</p>
              </div>
            )}

            {formData.enableTradingFees && (
              <div className="mt-6">
                <FormSelect
                  label="Fee Destination"
                  name="feeDestination"
                  value={String(formData.feeDestination)}
                  onChange={(value) => setFormData({ ...formData, feeDestination: value })}
                  options={[
                    { value: "creator", label: "Creator Wallet" },
                    { value: "burn", label: "Burn Address (Remove from circulation)" },
                    // { value: "liquidity", label: "Liquidity Pool (Price stability)" }
                  ]}
                />
              </div>
            )}
          </div>

          {/* Fee Summary */}
          <div className="bg-cyan-400/10 border-2 border-cyan-400/30 rounded-2xl p-6 text-center">
            <div className="text-2xl font-bold text-[#00ffcc] mb-2">
              {selectedLaunchType === 'single' ? '0.005 SOL' : '1%'}
            </div>
            <div className="text-gray-400 text-sm">
              {selectedLaunchType === 'single'
                ? 'Platform fee for Single Launch (~$1)'
                : 'Platform fee from total raised (only on successful launch)'
              }
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center">
            <button
              onClick={() => navigate('/')}
              className="px-6 md:px-8 py-3 md:py-4 bg-transparent border-2 border-[#00ffcc] rounded-2xl text-[#00ffcc] font-bold transition-all duration-300 hover:bg-cyan-400/10 hover:shadow-lg hover:shadow-cyan-400/30 text-sm md:text-base"
            >
              ← Back
            </button>
            <button
              onClick={handleCreateCoin}
              disabled={!formData.tokenName || !formData.tokenTicker}
              className="px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-[#00ffcc] to-[#7b3ff2] rounded-2xl text-[#0a0a0f] font-bold transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-cyan-400/40 disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base"
            >
              Create Token
            </button>
          </div>
        </div>
      )}
    </div>
  );
};