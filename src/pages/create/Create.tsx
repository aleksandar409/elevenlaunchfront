import { useState, useEffect } from "react";
import { useAnchorWallet } from "@solana/wallet-adapter-react";
import { toast } from "react-toastify"
import { useLocation } from "react-router-dom";
import { VersionedTransaction, 
    TransactionMessage, 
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

export const Create = (): JSX.Element => {
  const location = useLocation();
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
    totalSupply: '1000000000',
    decimals: '6',
    launchType: 'shared',
    slotPrice: '0.1',
    numberOfSlots: '10',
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

  // Calculate Token Share percentage automatically based on Tokens Per Slot and Number of Slots
  useEffect(() => {
    if (selectedLaunchType === 'shared' && formData.tokenPerSlot && formData.numberOfSlots && formData.totalSupply) {
      const tokensPerSlot = Number(formData.tokenPerSlot);
      const numberOfSlots = Number(formData.numberOfSlots);
      const totalSupply = Number(formData.totalSupply);
      
      if (tokensPerSlot > 0 && numberOfSlots > 0 && totalSupply > 0) {
        const totalTokensForSlots = tokensPerSlot * numberOfSlots;
        const tokenSharePercentage = (totalTokensForSlots / totalSupply) * 100;
        
        // Update the tokenShare value automatically
        setFormData(prev => ({
          ...prev,
          tokenShare: tokenSharePercentage.toFixed(2)
        }));
      }
    }
  }, [formData.tokenPerSlot, formData.numberOfSlots, formData.totalSupply, selectedLaunchType]);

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
    if (!walletCtx) {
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
        let tokenShare;
        if (selectedLaunchType === "shared") {
          // Calculate tokenShare directly: tokens per slot * number of slots
          tokenShare = Number(formData.tokenPerSlot) * Number(formData.numberOfSlots);
        } else {
          // For single launches, use the percentage-based calculation
          tokenShare = Number(formData.tokenShare) * Number(formData.totalSupply) / 100;
        }
        let tokenLiquidity;
        if (selectedLaunchType === "single") {
          tokenLiquidity = Number(formData.totalSupply) - tokenHold;
        } else {
          tokenLiquidity = Number(formData.totalSupply) - tokenHold - tokenShare;
        }
        let createLaunchIx;

        if (selectedLaunchType === "single") {
          createLaunchIx = await getCreateSingleLaunchTx (
            Number(formData.initialLiquidity),
            tokenLiquidity,
            mintKeypair.publicKey.toBase58(),
            NATIVE_MINT,
            Number(formData.decimals),
            contractOwnerAddress
          );
        } else {
          let solLiquidity = Number(formData.slotPrice) * Number(formData.numberOfSlots);
          
          // // Debug logging to check values
          // console.log("Debug values for shared launch:");
          // console.log("slotPrice:", formData.slotPrice);
          // console.log("numberOfSlots:", formData.numberOfSlots);
          // console.log("tokenPerSlot:", formData.tokenPerSlot);
          // console.log("tokenShare (percentage):", formData.tokenShare);
          // console.log("tokenShare (absolute tokens):", tokenShare);
          // console.log("solLiquidity:", solLiquidity);
          // console.log("tokenLiquidity:", tokenLiquidity);
          // console.log("totalSupply:", formData.totalSupply);
          
          createLaunchIx = await getCreateSharedLaunchTx (
            mintKeypair.publicKey.toBase58(),
            NATIVE_MINT,
            Number(formData.decimals),
            contractOwnerAddress,
            Number(formData.slotPrice),
            Number(formData.tokenPerSlot),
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
        );
        
          if (!result) {
          toast.dismiss(id);
          toast.error("Failed to update token info!");
          return;
        }

        toast.dismiss(id);
        toast.success(`Created liquidity with token '${formData.tokenName}'`);

        if (selectedLaunchType === "single") {
          navigate(`/`);
        } else {
          navigate(`/token/${mintKeypair.publicKey.toBase58()}`);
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
    <div className="min-h-screen bg-main-gradient text-white font-inter">
      <Header />
      
      <div className="py-8 mx-auto px-2 sm:px-5 max-w-7xl justify-self-center">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 bg-primary-gradient bg-clip-text text-transparent">
            Create a Token
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Choose your launch type and bring your token to life on Solana
          </p>
        </div>

        {/* Launch Type Selector */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div
            className={`p-6 border-2 rounded-xl cursor-pointer text-center transition-all duration-300 ${
              selectedLaunchType === 'shared'
                ? 'border-primary-500 bg-primary-500/10'
                : 'border-white/20 hover:border-primary-500/50'
            }`}
            onClick={() => selectLaunchType('shared')}
          >
            <div className="text-lg font-bold mb-2 text-white">🤝 Shared Launch</div>
            <div className="text-sm text-gray-300 mb-3">
              Community-funded launch with boosted liquidity and escrow-based protection. 
              FREE to create - only 0.5% fee on successful funding.
            </div>
            <div className="mt-3 p-2 bg-primary-500/10 border border-primary-500/20 rounded-md text-xs text-primary-500">
              ✨ Best for: Projects seeking community support & proven anti-dump protection
            </div>
          </div>

          <div
            className={`p-6 border-2 rounded-xl cursor-pointer text-center transition-all duration-300 ${
              selectedLaunchType === 'single'
                ? 'border-primary-500 bg-primary-500/10'
                : 'border-white/20 hover:border-primary-500/50'
            }`}
            onClick={() => selectLaunchType('single')}
          >
            <div className="text-lg font-bold mb-2 text-white">⚡ Single Launch</div>
            <div className="text-sm text-gray-300 mb-3">
              Individual creator launch for just 0.005 SOL (~$1) - cheapest anywhere! 
              Instant DexScreener listing with full control.
            </div>
            <div className="mt-3 p-2 bg-primary-500/10 border border-primary-500/20 rounded-md text-xs text-primary-500">
              🎯 Best for: Solo creators & budget-conscious launches
            </div>
          </div>
        </div>

        {/* Token Creation Form */}
        {showForm && (
          <div className="max-w-4xl mx-auto">
            <FormInput
              label="Token Name"
              placeholder="e.g. My Awesome Token"
              value={formData.tokenName}
              onChange={(value) => setFormData({ ...formData, tokenName: value })}
              required
            />

            <FormInput
              label="Token Ticker"
              placeholder="e.g. MAT"
              value={formData.tokenTicker}
              onChange={(value) => setFormData({ ...formData, tokenTicker: value })}
              maxLength={10}
              required
            />

            <div className="mb-6">
              <label className="block mb-2 font-medium text-gray-300">
                Token Image
              </label>
              <input
                id="token-image"
                type="file"
                onChange={(e) => {
                  if (e.target.files && e.target.files.length > 0) {
                    const src = URL.createObjectURL(e.target.files[0])
                    setFormData({ ...formData, tokenImage: src, tokenImageName: e.target.files[0].name, tokenImageFile: e.target.files[0] })
                    // setCoinImage(src)
                    // setImageName(e.target.files[0].name)
                    // setImageFile(e.target.files[0])
                  }
                  else {
                    setFormData({ ...formData, tokenImage: '', tokenImageName: '', tokenImageFile: null })
                    // setImageName('')
                    // setImageFile(null)
                  }
                }}
                accept="image/*"
                className="w-full p-3 border border-white/20 rounded-lg bg-white/5 text-white text-base focus:outline-none focus:border-primary-500 focus:bg-white/8 transition-colors"
                required
              />
            </div>

            <FormTextarea
              label="Description"
              placeholder="Describe your token and its purpose..."
              value={formData.tokenDescription}
              onChange={(value) => setFormData({ ...formData, tokenDescription: value })}
              required
            />

            {/* Social Media & Links */}
            <div className="bg-primary-500/5 border border-primary-500/20 rounded-xl p-6 my-6">
              <h3 className="text-primary-500 text-lg font-bold mb-4">🔗 Social Links & Metadata</h3>
              <p className="text-gray-300 mb-6 text-sm">
                Add your project's social media and website links. These will be displayed on your token page and help build trust with investors.
              </p>
              
              <FormInput
                label="🌐 Website URL"
                type="url"
                placeholder="https://yourproject.com"
                value={formData.tokenWebsite || ''}
                onChange={(value) => setFormData({ ...formData, tokenWebsite: value })}
              />

              <FormInput
                label="🐦 Twitter/X URL"
                type="url"
                placeholder="https://twitter.com/yourproject"
                value={formData.tokenTwitter || ''}
                onChange={(value) => setFormData({ ...formData, tokenTwitter: value })}
              />

              <FormInput
                label="📱 Telegram URL"
                type="url"
                placeholder="https://t.me/yourproject"
                value={formData.tokenTelegram || ''}
                onChange={(value) => setFormData({ ...formData, tokenTelegram: value })}
              />
            </div>

            {/* Shared Launch Fields */}
            {selectedLaunchType === 'shared' && (
              <>
                <FormInput
                  label="Price per Slot (SOL)"
                  type="number"
                  placeholder="0.1"
                  value={formData.slotPrice || ''}
                  onChange={(value) => setFormData({ ...formData, slotPrice: value })}
                  step="0.01"
                  min="0.01"
                />

                <FormInput
                  label="Tokens per Slot"
                  type="number"
                  placeholder="100000"
                  value={formData.tokenPerSlot || ''}
                  onChange={(value) => setFormData({ ...formData, tokenPerSlot: value })}
                  step="1"
                  min="1"
                />

                <FormInput
                  label="Number of Slots (2-100)"
                  type="number"
                  placeholder="10"
                  value={formData.numberOfSlots || ''}
                  onChange={(value) => setFormData({ ...formData, numberOfSlots: value })}
                  min="2"
                  max="100"
                />

                {/* Time-Based Protection */}
                <div className="bg-warning-500/10 border border-warning-500 rounded-xl p-6 my-6">
                  <h3 className="text-warning-500 text-lg font-bold mb-4">🔒 Time-Based Protection</h3>
                  <p className="text-gray-300 mb-6 text-sm">
                    <strong>Technically proven approach:</strong> Tokens held securely in smart contract escrow and released gradually using established Solana patterns.
                  </p>
                  
                  <FormSelect
                    label="Token Release Schedule"
                    value={formData.vestingSchedule || '24h'}
                    onChange={(value) => setFormData({ ...formData, vestingSchedule: value })}
                    options={vestingOptions}
                  />

                  <div className="space-y-4">
                    <FormCheckbox
                      label="Enable Transfer Penalties (Token-2022)"
                      description="2% penalty on early transfers using Token-2022 transfer hooks (real Solana feature)"
                      checked={formData.enableTransferHook}
                      onChange={(checked) => setFormData({ ...formData, enableTransferHook: checked })}
                    />

                    <FormCheckbox
                      label="Require Pre-Transfer Staking"
                      description="Participants must stake tokens in smart contract before they can be transferred"
                      checked={formData.requireStaking}
                      onChange={(checked) => setFormData({ ...formData, requireStaking: checked })}
                    />
                  </div>
                </div>
              </>
            )}

            {/* Single Launch Fields */}
            {selectedLaunchType === 'single' && (
              <FormInput
                label="Initial Liquidity (SOL)"
                type="number"
                placeholder="5.0"
                value={formData.initialLiquidity || ''}
                onChange={(value) => setFormData({ ...formData, initialLiquidity: value })}
                step="0.1"
                min="0.1"
              />
            )}

            <FormInput
              label="Token Hold (%)"
              type="number"
              placeholder="10"
              value={formData.tokenHold}
              onChange={(value) => setFormData({ ...formData, tokenHold: value })}
              step="0.1"
              min="0.01"
              required
            />

            {selectedLaunchType === 'shared' && (
              <>
                <div className="bg-info-500/10 border border-info-500 rounded-lg p-3 mb-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span>💡</span>
                    <strong className="text-info-500">Auto-Calculated Token Share</strong>
                  </div>
                  <p className="text-gray-300 text-sm">
                    Token Share = (Tokens Per Slot × Number of Slots) ÷ Total Supply × 100
                  </p>
                </div>
                <FormInput
                  label="Token Share (%)"
                  type="number"
                  placeholder="10"
                  value={formData.tokenShare}
                  onChange={(value) => setFormData({ ...formData, tokenShare: value })}
                  step="0.1"
                  min="0.01"
                  disabled
                />
              </>
            )}

            {/* SPL Token Configuration */}
            <div className="bg-primary-500/10 border border-primary-500 rounded-xl p-6 my-8">
              <h3 className="text-primary-500 text-lg font-bold mb-4">🔧 SPL Token Configuration</h3>
              <p className="text-gray-300 mb-6 text-sm">
                <strong>Full Control:</strong> Configure every aspect of your token. All parameters are customizable - no restrictions!
              </p>
              
              <FormInput
                label="Total Supply"
                type="number"
                placeholder="1000000000"
                value={formData.totalSupply}
                onChange={(value) => setFormData({ ...formData, totalSupply: value })}
                min="1"
                required
              />

              <FormSelect
                label="Decimals"
                value={formData.decimals}
                onChange={(value) => setFormData({ ...formData, decimals: value })}
                options={decimalsOptions}
                required
              />

              <div className="bg-white/5 rounded-lg p-6 my-6">
                <h4 className="text-primary-500 text-base font-bold mb-4">🛡️ Security Settings (All Optional)</h4>
                <p className="text-gray-300 text-sm mb-4">
                  Choose your security level. You have complete control over these features.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormCheckbox
                    label="Revoke Mint Authority"
                    description="✅ Recommended: Prevents creating more tokens later"
                    checked={formData.revokeMintAuth}
                    onChange={(checked) => setFormData({ ...formData, revokeMintAuth: checked })}
                  />

                  <FormCheckbox
                    label="Revoke Freeze Authority"
                    description="✅ Recommended: Prevents freezing user accounts"
                    checked={formData.revokeFreezeAuth}
                    onChange={(checked) => setFormData({ ...formData, revokeFreezeAuth: checked })}
                  />

                  <FormCheckbox
                    label="Revoke Update Authority"
                    description="✅ Recommended: Makes token metadata immutable"
                    checked={formData.revokeUpdateAuth}
                    onChange={(checked) => setFormData({ ...formData, revokeUpdateAuth: checked })}
                  />

                  <FormCheckbox
                    label="Burn LP Tokens"
                    description="✅ Recommended: Locks liquidity permanently"
                    checked={formData.burnLpTokens}
                    onChange={(checked) => setFormData({ ...formData, burnLpTokens: checked })}
                  />
                </div>
              </div>

              <div className="bg-warning-500/10 border border-warning-500 rounded-lg p-4 mt-6">
                <div className="flex items-center gap-2 mb-2">
                  <span>💡</span>
                  <strong className="text-warning-500">Your Choice, Your Token</strong>
                </div>
                <p className="text-gray-300 text-sm">
                  Unlike other platforms with fixed settings, LaunchEleven gives you complete freedom. 
                  Configure your token exactly how you want it - from ultra-secure to experimental setups.
                </p>
              </div>
            </div>

            <Button onClick={handleCreateCoin} className="w-full mt-8">
              <div>
                <div className="text-base">
                  {selectedLaunchType === 'shared' ? 'Create Shared Launch (FREE)' : 'Create Single Launch (0.005 SOL)'}
                </div>
                <div className="text-sm opacity-90">
                  {selectedLaunchType === 'shared' ? 'Only pay 0.5% if launch succeeds' : 'Cheapest token creation anywhere (~$1)'}
                </div>
              </div>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};