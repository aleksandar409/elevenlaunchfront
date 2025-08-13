import { UploadIcon, UtilityPole, X } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { useAnchorWallet, useWallet } from "@solana/wallet-adapter-react";
import { toast } from "react-toastify"
import { useLocation } from "react-router-dom";
import { VersionedTransaction, 
    TransactionMessage, 
    PublicKey,
    LAMPORTS_PER_SOL
} from '@solana/web3.js'
import { format } from "date-fns";
import { useNavigate } from "react-router-dom";
import { useContract } from "../../contexts/ContractContext";
import { NATIVE_MINT } from "@solana/spl-token";
import { Disclosure, DisclosureButton, DisclosurePanel, Dialog, DialogPanel, Transition, TransitionChild } from '@headlessui/react'
import { connection, addLookupTableInfo } from "../../engine/config";
import { createToken } from "../../engine/createToken";
import { updateToken, createUtilityTokenRequest, getUtilityToken, updateUtilityTokenLaunch } from "../../api/token";
import { getUserInfo } from "../../api/user";
import { prioritizeIxs, send, sleep } from "../../engine/utils";
import Button from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { RadioGroup, RadioGroupItem } from "../../components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
  SelectItem,
} from "../../components/ui/select";
import { Textarea } from "../../components/ui/textarea";
import { Header } from "../../components/Header";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../../components/ui/tooltip";
import { Footer } from "../../components/Footer";
import FormInput from '../../components/Forms/FormInput';
import FormTextarea from '../../components/Forms/FormTextarea';
import FormSelect from '../../components/Forms/FormSelect';
import FormCheckbox from '../../components/Forms/FormCheckbox';
import { TokenCreationForm, PageType } from '../../types';

export const Create = (): JSX.Element => {
  const location = useLocation();
  const utilityid = location.pathname.split("utilityid:")[1];
  const uploadimgurl = import.meta.env.VITE_PUBLIC_IMG_UPLOAD_URL;
  // console.log("utilityid : ", utilityid)

  const coinAmounts = [
    { value: 1000000, label: "1,000,000 (1M)" },
    { value: 10000000, label: "10,000,000 (10M)" },
    { value: 100000000, label: "100,000,000 (100M)" },
    { value: 1000000000, label: "1,000,000,000 (1B)" },
  ];

  const liveTimes = [
    { value: 3600, label: "1 hour" },
    { value: 7200, label: "2 hours" },
    { value: 10800, label: "3 hours" },
    { value: 21600, label: "6 hours" },
    { value: 43200, label: "12 hours" },
    { value:86400, label: "1 day" },
    { value:172800, label: "2 days" },
    { value:259200, label: "3 days" },
    { value:604800, label: "7 days" },
    { value:1209600, label: "14 days" },
    { value:2592000, label: "30 days" },
    { value:5184000, label: "60 days" },
    { value:7776000, label: "90 days" },
    { value:31536000, label: "365 days" },
  ];

  const walletCtx = useAnchorWallet();
  // @ts-ignore
  const { getOwnerAddress } = useContract();

  const [coinName, setCoinName] = useState("");
  const [ticker, setTicker] = useState("");
  const [description, setDescription] = useState("");
  const [twitterLink, setTwitterLink] = useState("")
  const [telegramLink, setTelegramLink] = useState("")
  const [websiteLink, setWebsiteLink] = useState("")
  const [whitepaperLink, setWhitepaperLink] = useState("")

  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false)
  const [coinImage, setCoinImage] = useState<string | null>(null)
  const [imageName, setImageName] = useState('')
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [selectedLaunchType, setSelectedLaunchType] = useState<'shared' | 'single' | null>(null);
  const [isIDSubmitDialogOpen, setIsIDSubmitDialogOpen] = useState(false);
  const [selectedCoinAmount, setSelectedCoinAmount] = useState<string>("1,000,000,000 (1B)");
  const [selectedCoinAmountValue, setSelectedCoinAmountValue] = useState(1000000000);
  const [selectedLiveTime, setSelectedLiveTime] = useState<string>("12 hours");
  const [selectedLiveTimeValue, setSelectedLiveTimeValue] = useState(43200);

  const [uCoinName, setUCoinName] = useState<string | null>(null)
  const [uCoinTicker, setUCoinTicker] = useState<string | null>(null)
  const [uCcoinDescription, setUCoinDescription] = useState<string | null>(null)
  const [uCoinTwitter, setUCoinTwitter] = useState<string | null>(null)
  const [uCoinTelegram, setUCoinTelegram] = useState<string | null>(null)
  const [uCoinWebsite, setUCoinWebsite] = useState<string | null>(null)
  const [uCoinWhitepaper, setUCoinWhitepaper] = useState<string | null>(null)
  const [isUtilityDialogOpen, setIsUtilityDialogOpen] = useState<boolean>(false)

  const [ppFile, setPPFile] = useState<File | null>(null);
  const [nifFile, setNIFFile] = useState<File | null>(null);
  const [nibFile, setNIBFile] = useState<File | null>(null);
  const [dlFile, setDLFile] = useState<File | null>(null);
  const [userFullName, setUserFullName] = useState<string>('');
  const [userEmail, setUserEmail] = useState<string>('');
  const [userPhoneNumber, setUserPhoneNumber] = useState<string>('');
  const [userCountry, setUserCountry] = useState<string>('');
  const [utilityToken, setUtilityToken] = useState<any>(null);
  const [contractOwnerAddress, setContractOwnerAddress] = useState<string | null>(null);

  const [tokenResult, setTokenResult] = useState<JSX.Element | null>(null);
  const [userInfo, setUserInfo] = useState<any>(null);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<TokenCreationForm>({
    tokenName: '',
    tokenTicker: '',
    tokenDescription: '',
    tokenWebsite: '',
    tokenTwitter: '',
    tokenTelegram: '',
    totalSupply: '1000000000',
    decimals: '9',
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

  const handleSubmit = () => {
    if (!walletCtx) {
      alert('Please connect your wallet first!');
      return;
    }

    // Build configuration summary
    let configSummary = `Creating ${selectedLaunchType} launch token:\n\n`;
    configSummary += `📋 Token Details:\n`;
    configSummary += `• Name: ${formData.tokenName}\n`;
    configSummary += `• Ticker: $${formData.tokenTicker}\n`;
    configSummary += `• Description: ${formData.tokenDescription.substring(0, 50)}${formData.tokenDescription.length > 50 ? '...' : ''}\n`;
    configSummary += `• Total Supply: ${parseInt(formData.totalSupply).toLocaleString()} tokens\n`;
    configSummary += `• Decimals: ${formData.decimals}\n\n`;
    
    if (formData.tokenWebsite || formData.tokenTwitter || formData.tokenTelegram) {
      configSummary += `🔗 Social Links:\n`;
      if (formData.tokenWebsite) configSummary += `• Website: ${formData.tokenWebsite}\n`;
      if (formData.tokenTwitter) configSummary += `• Twitter: ${formData.tokenTwitter}\n`;
      if (formData.tokenTelegram) configSummary += `• Telegram: ${formData.tokenTelegram}\n`;
      configSummary += `\n`;
    }

    configSummary += `💰 Platform Fees:\n`;
    if (selectedLaunchType === 'shared') {
      configSummary += `• Creation Fee: FREE\n`;
      configSummary += `• Success Fee: 0.5% of total raised (only if launch succeeds)\n\n`;
    } else {
      configSummary += `• Creation Fee: 0.005 SOL (~$1) - cheapest anywhere!\n`;
      configSummary += `• No additional fees\n\n`;
    }
    
    configSummary += `🔒 Security Configuration:\n`;
    configSummary += `• Mint Authority: ${formData.revokeMintAuth ? '✅ Revoked (Secure)' : '⚠️ NOT Revoked (Risky)'}\n`;
    configSummary += `• Freeze Authority: ${formData.revokeFreezeAuth ? '✅ Revoked (Secure)' : '⚠️ NOT Revoked (Risky)'}\n`;
    configSummary += `• Update Authority: ${formData.revokeUpdateAuth ? '✅ Revoked (Secure)' : '⚠️ NOT Revoked (Risky)'}\n`;
    configSummary += `• LP Tokens: ${formData.burnLpTokens ? '✅ Will be burned (Secure)' : '⚠️ Will NOT be burned (Risky)'}\n\n`;

    alert(configSummary);
    
    // Reset form and go back to discover
    setShowForm(false);
    setSelectedLaunchType(null);
    // onPageChange('discover');
  };

  useEffect(() => {
    if (utilityid)
      getUtilityTokenInfo(utilityid);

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
  }, [utilityid, walletCtx]);

  const getUtilityTokenInfo = async (id: string) => {
    try {
      const result = await getUtilityToken(id)
      if (result) {
        // console.log("Utility Token :::: ", result)
        setUtilityToken(result)

        const contractOwner = await getOwnerAddress();
        if (contractOwner) {
          setContractOwnerAddress(contractOwner.toBase58());
        }

        setSelectedLaunchType("shared");
        setUCoinName(result.name);
        setUCoinTicker(result.ticker);
        setUCoinDescription(result.desc)
        setUCoinTwitter(result.twitter)
        setUCoinTelegram(result.telegram)
        setUCoinWebsite(result.website)
        setUCoinWhitepaper(result.whitepaper)

        setSelectedCoinAmountValue(result.totalsupply);
        setSelectedLiveTimeValue(result.livetime);
        const image = await getFileFromImageUrl (`${uploadimgurl}/logos/${result.logouri}`, result.logouri)
        setImageFile(image);

      }
    } catch (err: any) {
      // console.log("getUtilityToken error:", err.message);
    }
  };

  const getFileFromImageUrl = async (
    imageUrl: string,
    fileName: string
  ): Promise<File> => {
    const response = await fetch(imageUrl);
    const blob = await response.blob();
    const fileType = blob.type || 'image/png'; // fallback if MIME type is missing
  
    return new File([blob], fileName, { type: fileType });
  }

  const handleCreateCoin = () => {
    if (!coinName) {
      toast.error('No name!')
      return
    }
    if (!imageName) {
      toast.error('No image uploaded!')
      return
    }
    if (!ticker) {
      toast.error('No ticker!')
      return
    }
    if (!walletCtx) {
      toast.error('No Wallet Connected!')
      return
    }
    if (selectedLaunchType === 'shared' && userEmail === '') {
      toast.error('No Email Provided!')
      return
    }

    if (!description) {
      toast.error('No description!')
      return
    }

    setIsDialogOpen(true)
  };

  const handleCreateUtilityCoin = (addr: string) => {
    if (!walletCtx) {
      toast.error('No Wallet Connected!')
      return
    }

    if (walletCtx.publicKey?.toBase58() !== addr) {
      toast.error('No Creator Wallet!')
      return
    }

    if (utilityToken.launch) {
      toast.error(`Token Already Launched!`)
      return
    }

    if (Date.now() < utilityToken.launchTime) {
      toast.error(`No Launch Time Yet! Launch Time: ${format(new Date(utilityToken.launchTime), "MM/dd/yyyy, HH:mm:ss")}`)
      return
    }

    setIsUtilityDialogOpen(true)
  };

  const handleTypeChange = (value: string) => {
    setSelectedLaunchType(value as 'shared' | 'single');
  };

  const handleIDSubmit = () => {
    // Handle ID submit logic here
    setIsIDSubmitDialogOpen(true);
  };

  const handleCoinAmountChange = (value: string) => {
    setSelectedCoinAmount(value);
    const selectedAmount = coinAmounts.find(amount => amount.label.toString() === value);
    if (selectedAmount) {
      setSelectedCoinAmountValue(selectedAmount.value);
    }
  };

  const handleLiveTimeChange = (value: string) => {
    setSelectedLiveTime(value);
    const selectedTime = liveTimes.find(time => time.label.toString() === value);
    if (selectedTime) {
      setSelectedLiveTimeValue(selectedTime.value);
    }
  }

  const coinNameInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCoinName(e.target.value);
  }
  const tickerInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTicker(e.target.value);
  }
  const descriptionInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setDescription(e.target.value);
  }
  const twitterLinkInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTwitterLink(e.target.value);
  }
  const telegramLinkInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTelegramLink(e.target.value);
  }
  const websiteLinkInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setWebsiteLink(e.target.value);
  }
  const whitepaperLinkInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setWhitepaperLink(e.target.value);
  }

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
              value={coinName}
              onChange={(value) => setCoinName(value)}
              required
            />

            <FormInput
              label="Token Ticker"
              placeholder="e.g. MAT"
              value={ticker}
              onChange={(value) => setTicker(value)}
              maxLength={10}
              required
            />

            <FormInput
              label="Token Image"
              type="file"
              accept="image/*"
              value=""
              onChange={() => {}}
              required
            />

            <FormTextarea
              label="Description"
              placeholder="Describe your token and its purpose..."
              value={description}
              onChange={(value) => setDescription(value)}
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
                value={websiteLink || ''}
                onChange={(value) => setWebsiteLink(value)}
              />

              <FormInput
                label="🐦 Twitter/X URL"
                type="url"
                placeholder="https://twitter.com/yourproject"
                value={twitterLink || ''}
                onChange={(value) => setTwitterLink(value)}
              />

              <FormInput
                label="📱 Telegram URL"
                type="url"
                placeholder="https://t.me/yourproject"
                value={telegramLink || ''}
                onChange={(value) => setTelegramLink(value)}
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

            <Button onClick={handleSubmit} className="w-full mt-8">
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

        {utilityToken === null ? (
          <div className="relative flex flex-col gap-10 mb-0 mx-[20px] md:mx-[50px] mt-[15px]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-12 md:gap-x-16 xl:gap-x-24">
              <div className="w-full md:col-start-2 lg:col-start-3">
                <div className="flex">
                  <Label className="font-bold text-white text-[15px] sm:text-[16px] md:text-[19px]">Type</Label>
                  <div className="ml-1 flex items-center">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <img alt="leftlivetime count" width={12} height={12} decoding="async" className="ml-1" src="/tooltip-info.svg" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <div>Meme coins are for fun and hype. Utility coins need verification and are used in real applications.</div>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                </div>
                <RadioGroup defaultValue="meme" onValueChange={handleTypeChange} className="flex gap-4 sm:gap-8 md:gap-16 mt-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem
                      value="meme"
                      id="meme"
                    />
                    <Label
                      htmlFor="meme"
                      className="font-bold text-white text-[15px] sm:text-[16px] md:text-[19px]"
                    >
                      Meme
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem
                      value="utility"
                      id="utility"
                    />
                    <Label
                      htmlFor="utility"
                      className="font-bold text-white text-[15px] sm:text-[16px] md:text-[19px]"
                    >
                      Utility
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 md:gap-x-16 xl:gap-x-24">
              <div className="w-full">
                <div className="flex">
                  <Label
                    htmlFor="coinName"
                    className="font-bold text-white text-[15px] sm:text-[16px] md:text-[19px]"
                  >
                    Coin Name
                  </Label>
                  <div className="ml-1 flex items-center">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <img alt="leftlivetime count" width={12} height={12} decoding="async" className="ml-1" src="/tooltip-info.svg" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <div>The full name of your token. Example: RocketDoge, BananaCoin.</div>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                </div>
                <div className="p-[1px] h-[38px] mt-2 rounded-md w-full max-w-lg bg-gradient-to-r from-[#DC00D3] to-[#0CFAF5]">
                  <Input
                    id="coinName"
                    maxLength={32}
                    className="w-full h-9 bg-[#5c3f77] border-none text-white placeholder:text-[#dddbdb]"
                    value={coinName}
                    type="text"
                    onChange={coinNameInputChange}
                  />
                </div>
              </div>

              <div className="w-full">
                <div className="flex">
                  <Label
                    htmlFor="coinTag"
                    className="font-bold text-white text-[15px] sm:text-[16px] md:text-[19px]"
                  >
                    Coin Tag
                  </Label>
                  <div className="ml-1 flex items-center">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <img alt="leftlivetime count" width={12} height={12} decoding="async" className="ml-1" src="/tooltip-info.svg" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <div>A short symbol for your coin. Usually 3–5 uppercase letters. Example: RDC, BNC.</div>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                </div>
                <div className="p-[1px] h-[38px] mt-2 rounded-md w-full max-w-lg bg-gradient-to-r from-[#DC00D3] to-[#0CFAF5]">
                  <Input
                    id="coinTag"
                    maxLength={10}
                    className="w-full h-9 bg-[#5c3f77] border-none text-white placeholder:text-[#dddbdb]"
                    value={ticker}
                    type="text"
                    onChange={tickerInputChange}
                  />
                </div>
              </div>

              <div className="w-full">
                <div className="flex">
                  <Label
                    htmlFor="coinImage"
                    className="font-bold text-white text-[15px] sm:text-[16px] md:text-[19px]"
                  >
                    Coin Image
                  </Label>
                  <div className="ml-1 flex items-center">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <img alt="leftlivetime count" width={12} height={12} decoding="async" className="ml-1" src="/tooltip-info.svg" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <div>Upload a small logo or image to visually represent your coin.</div>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                </div>

                <div className="p-[1px] h-[38px] mt-2 rounded-md w-full max-w-lg bg-gradient-to-r from-[#DC00D3] to-[#0CFAF5]">
                  <div className='w-full h-9 bg-[#5c3f77] border-none flex items-center gap-2 rounded-md border border-input'>
                    <label htmlFor="coinImage" className="ml-2 gap-2">
                      <input id='coinImage' type='file' accept='image/*' onChange={(e) => {
                        if (e.target.files && e.target.files.length > 0) {
                          const src = URL.createObjectURL(e.target.files[0])
                          setCoinImage(src)
                          setImageName(e.target.files[0].name)
                          setImageFile(e.target.files[0])
                        }
                        else {
                          setImageName('')
                          setImageFile(null)
                        }
                      }} />
                    </label>
                  </div>
                </div>
              </div>

              <div className="w-full">
                <div className="flex">
                  <Label
                    htmlFor="telegramLink"
                    className="font-bold text-white text-[15px] sm:text-[16px] md:text-[19px]"
                  >
                    Telegram Link (Optional)
                  </Label>
                  <div className="ml-1 flex items-center">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <img alt="leftlivetime count" width={12} height={12} decoding="async" className="ml-1" src="/tooltip-info.svg" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <div>Add a link to your coin’s Telegram group to build community.</div>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                </div>
                <div className="p-[1px] h-[38px] mt-2 rounded-md w-full max-w-lg bg-gradient-to-r from-[#DC00D3] to-[#0CFAF5]">
                  <Input
                    id="telegramLink"
                    className="w-full h-9 bg-[#5c3f77] border-none text-white placeholder:text-[#dddbdb]"
                    value={telegramLink}
                    type="text"
                    onChange={telegramLinkInputChange}
                  />
                </div>
              </div>

              <div className="w-full">
                <div className="flex">
                  <Label
                    htmlFor="whitepaperLink"
                    className="font-bold text-white text-[15px] sm:text-[16px] md:text-[19px]"
                  >
                    White Paper Link (Optional)
                  </Label>
                  <div className="ml-1 flex items-center">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <img alt="leftlivetime count" width={12} height={12} decoding="async" className="ml-1" src="/tooltip-info.svg" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <div>Add a link to your whitepaper to show your coin's vision and utility.</div>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                </div>
                <div className="p-[1px] h-[38px] mt-2 rounded-md w-full max-w-lg bg-gradient-to-r from-[#DC00D3] to-[#0CFAF5]">
                  <Input
                    id="whitepaperLink"
                    className="w-full h-9 bg-[#5c3f77] border-none text-white placeholder:text-[#dddbdb]"
                    value={whitepaperLink}
                    type="text"
                    onChange={whitepaperLinkInputChange}
                  />
                </div>
              </div>

              <div className="w-full">
                <div className="flex">
                  <Label
                    htmlFor="numberOfCoins"
                    className="font-bold text-white text-[15px] sm:text-[16px] md:text-[19px]"
                  >
                    Number Of Coins
                  </Label>
                  <div className="ml-1 flex items-center">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <img alt="leftlivetime count" width={12} height={12} decoding="async" className="ml-1" src="/tooltip-info.svg" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <div>Select the total supply of coins to be created.</div>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                </div>
                <div className="p-[1px] h-[38px] mt-2 rounded-md w-full max-w-lg bg-gradient-to-r from-[#DC00D3] to-[#0CFAF5]">
                  <Select onValueChange={handleCoinAmountChange} value={selectedCoinAmount}>
                    <SelectTrigger className="w-full h-9 bg-[#5c3f77] border-none text-white">
                      <SelectValue placeholder="1,000,000,000 (1B)" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#5c3f77] border-none text-white">
                      {coinAmounts.map((amount, index) => (
                        <SelectItem
                          key={index}
                          value={amount.label}
                          className="focus:bg-[#6b4a8a] focus:text-white"
                        >
                          {amount.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="w-full">
                <div className="flex">
                  <Label
                    htmlFor="websiteLink"
                    className="font-bold text-white text-[15px] sm:text-[16px] md:text-[19px]"
                  >
                    Website Link (Optional)
                  </Label>
                  <div className="ml-1 flex items-center">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <img alt="leftlivetime count" width={12} height={12} decoding="async" className="ml-1" src="/tooltip-info.svg" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <div>Link to your project’s official website if available.</div>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                </div>
                <div className="p-[1px] h-[38px] mt-2 rounded-md w-full max-w-lg bg-gradient-to-r from-[#DC00D3] to-[#0CFAF5]">
                  <Input
                    id="websiteLink"
                    className="w-full h-9 bg-[#5c3f77] border-none text-white placeholder:text-[#dddbdb]"
                    value={websiteLink}
                    type="text"
                    onChange={websiteLinkInputChange}
                  />
                </div>
              </div>

              <div className="w-full">
                <div className="flex">
                  <Label
                    htmlFor="twitterLink"
                    className="font-bold text-white text-[15px] sm:text-[16px] md:text-[19px]"
                  >
                    Twitter / X Link (Optional)
                  </Label>
                  <div className="ml-1 flex items-center">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <img alt="leftlivetime count" width={12} height={12} decoding="async" className="ml-1" src="/tooltip-info.svg" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <div>Your coin’s Twitter/X profile to keep your audience updated.</div>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                </div>
                <div className="p-[1px] h-[38px] mt-2 rounded-md w-full max-w-lg bg-gradient-to-r from-[#DC00D3] to-[#0CFAF5]">
                  <Input
                    id="twitterLink"
                    className="w-full h-9 bg-[#5c3f77] border-none text-white placeholder:text-[#dddbdb]"
                    value={twitterLink}
                    type="text"
                    onChange={twitterLinkInputChange}
                  />
                </div>
              </div>

              <div className="w-full">
                <div className="flex">
                  <Label
                    htmlFor="numberOfLivetime"
                    className="font-bold text-white text-[15px] sm:text-[16px] md:text-[19px]"
                  >
                    Live Time
                  </Label>
                  <div className="ml-1 flex items-center">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <img alt="leftlivetime count" width={12} height={12} decoding="async" className="ml-1" src="/tooltip-info.svg" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <div>This is the time limit for your token to launch. If it doesn’t go live before the timer ends, users will be able to claim back their payments (minus a small fee).</div>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                </div>
                <div className="p-[1px] h-[38px] mt-2 rounded-md w-full max-w-lg bg-gradient-to-r from-[#DC00D3] to-[#0CFAF5]">
                  <Select onValueChange={handleLiveTimeChange} value={selectedLiveTime}>
                    <SelectTrigger className="w-full h-9 bg-[#5c3f77] border-none text-white">
                      <SelectValue placeholder="30 days" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#5c3f77] border-none text-white">
                      {liveTimes.map((amount, index) => (
                        <SelectItem
                          key={index}
                          value={amount.label}
                          className="focus:bg-[#6b4a8a] focus:text-white"
                        >
                          {amount.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 md:gap-24">
              <div className="lg:col-span-2">
                <div className="flex">
                  <Label
                    htmlFor="description"
                    className="font-bold text-white text-[15px] sm:text-[16px] md:text-[19px]"
                  >
                    Description
                  </Label>
                  <div className="ml-1 flex items-center">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <img alt="leftlivetime count" width={12} height={12} decoding="async" className="ml-1" src="/tooltip-info.svg" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <div>Briefly describe your coin’s purpose, story, or unique features.</div>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                </div>
                <div className="p-[1px] h-[122px] sm:h-[164px] mt-2 rounded-md w-full bg-gradient-to-r from-[#DC00D3] to-[#0CFAF5]">
                  <Textarea
                    id="description"
                    maxLength={512}
                    className="w-full h-[120px] sm:h-[162px] bg-[#5c3f77] border-none text-white placeholder:text-[#dddbdb] resize-none"
                    value={description}
                    onChange={descriptionInputChange}
                  />
                </div>
              </div>

              <div className="space-y-14 lg:space-y-6 w-full flex flex-col justify-between">
                <div className="md:h-[76px]">
                  {selectedLaunchType === "shared" && (
                    <>
                      <div className="flex">
                        <Label
                          htmlFor="idSubmit"
                          className="font-bold text-white text-[15px] sm:text-[16px] md:text-[19px] mb-2"
                        >
                          ID Submit
                        </Label>
                        <div className="ml-1 mb-2 flex items-center">
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <img alt="leftlivetime count" width={12} height={12} decoding="async" className="ml-1" src="/tooltip-info.svg" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <div>For Utility tokens, we require identity verification of the creator. This is because Utility token creators can request a reserved amount of coins for themselves, and we need to ensure accountability.</div>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>
                      </div>
                      <div className="p-[1px] h-[38px] mt-2 rounded-md w-full bg-gradient-to-r from-[#DC00D3] to-[#0CFAF5]">
                        <Button
                          className="w-full h-9 bg-[#5c3f77] border-none flex items-center justify-center gap-2"
                          onClick={handleIDSubmit}
                        >
                          <UploadIcon className="w-[16px] sm:w-[19px] h-[16px] sm:h-[18px] text-[#dddbdb]" />
                          <span className="font-bold text-[#dddbdb] text-[13px] sm:text-[15px]">
                            Upload Personal Information
                          </span>
                        </Button>
                      </div>
                      <CreateIDSubmitDialog
                        isOpen={isIDSubmitDialogOpen}
                        setIsIDSubmitDialogOpen={setIsIDSubmitDialogOpen}
                        setPPFile={setPPFile}
                        setNIFFile={setNIFFile}
                        setNIBFile={setNIBFile}
                        setDLFile={setDLFile}
                        userFullName={userFullName}
                        setUserFullName={setUserFullName}
                        userEmail={userEmail}
                        setUserEmail={setUserEmail}
                        userPhoneNumber={userPhoneNumber}
                        setUserPhoneNumber={setUserPhoneNumber}
                        userCountry={userCountry}
                        setUserCountry={setUserCountry}
                      />
                    </>
                  )}
                </div>
                <div>
                  <Button
                    className="w-full h-[40px] sm:h-[45px] rounded-[10px] [background:linear-gradient(90deg,rgb(220,0,211)_36.87%,rgb(12,250,245)_100%)] text-white font-medium text-lg sm:text-xl"
                    onClick={handleCreateCoin}>
                      Apply Coin
                  </Button>
                </div>
                <CreateCoinDialog
                  isOpen={isDialogOpen}
                  setIsDialogOpen={setIsDialogOpen}
                  coinName={coinName}
                  ticker={ticker}
                  description={description}
                  coinImage={coinImage}
                  imgFile={imageFile}
                  twitterLink={twitterLink}
                  telegramLink={telegramLink}
                  websiteLink={websiteLink}
                  whitepaperLink={whitepaperLink}
                  totalSupply={selectedCoinAmountValue}
                  liveTime={selectedLiveTimeValue}
                  ppFile={ppFile}
                  nifFile={nifFile}
                  nibFile={nibFile}
                  dlFile={dlFile}
                  selectedLaunchType={selectedLaunchType}
                  userEmail={userEmail}
                  userFullName={userFullName}
                  userPhoneNumber={userPhoneNumber}
                  userCountry={userCountry}
                  setTokenResult={setTokenResult}
                  tokenResult={tokenResult}
                  userInfo={userInfo}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="relative flex flex-col gap-5 mb-0 mx-[20px] md:mx-[50px] mt-[15px]">
            <div className="gap-y-12 gap-x-12 gap-x- md:gap-x-16 xl:gap-x-24">
              <div className="w-full">
                <Label
                  htmlFor="coinName"
                  className="font-bold text-white text-[15px] sm:text-[16px] md:text-[19px]"
                >
                  Coin Name
                </Label>
                <div className="mt-2 w-full max-w-lg text-white text-[15px] sm:text-[16px] md:text-[19px]">{utilityToken.name} {`(${utilityToken.ticker})`}</div>
              </div>

              <div className="w-full mt-3">
                <Label
                  htmlFor="description"
                  className="font-bold text-white text-[15px] sm:text-[16px] md:text-[19px]"
                >
                  Description
                </Label>
                <div className="mt-2 w-full max-w-lg text-white text-[15px] sm:text-[16px] md:text-[19px]">{utilityToken.desc}</div>
              </div>
            </div>

            <div className="flex mt-1">
              <div className="overflow-hidden">
                <a href={`${uploadimgurl}/logos/${utilityToken.logouri}`} target="_blank">
                  <img
                    src={`${uploadimgurl}/logos/${utilityToken.logouri}`}
                    alt="driver"
                    style={{ width: '160px', height: 'auto', borderRadius: '4px', marginBottom: '4px' }}
                  />
                </a>
              </div>
              <div className="ml-2">
                {utilityToken.telegram && (
                  <p className="text-white text-[15px] sm:text-[16px] md:text-[19px] flex">
                    <span className="font-bold mr-1">Telegram:</span>
                    <a href={utilityToken.telegram} target="_blank" className="hover:underline">{utilityToken.telegram}</a>
                  </p>
                )}
                {utilityToken.website && (
                  <p className="text-white text-[15px] sm:text-[16px] md:text-[19px] flex mt-2">
                    <span className="font-bold mr-1">Website:</span>
                    <a href={utilityToken.website} target="_blank" className="hover:underline">{utilityToken.website}</a>
                  </p>
                )}
                {utilityToken.twitter && (
                  <p className="text-white text-[15px] sm:text-[16px] md:text-[19px] flex mt-2">
                    <span className="font-bold mr-1">X:</span>
                    <a href={utilityToken.twitter} target="_blank" className="hover:underline">{utilityToken.twitter}</a>
                  </p>
                )}
                {utilityToken.whitepaper && (
                  <p className="text-white text-[15px] sm:text-[16px] md:text-[19px] flex mt-2">
                    <span className="font-bold mr-1">Whitepaper:</span>
                    <a href={utilityToken.whitepaper} target="_blank" className="hover:underline">{utilityToken.whitepaper}</a>
                  </p>
                )}
              </div>
            </div>
            <div className="flex">
              <p className="text-white text-[15px] sm:text-[16px] md:text-[19px] mt-1 flex">
                <span className="font-bold mr-1">Total Supply:</span>
                <span>{coinAmounts.find(amount => amount.value === utilityToken.totalsupply)?.label}</span>
              </p>
              <p className="text-white text-[15px] sm:text-[16px] md:text-[19px] ml-2 mt-1 flex">
                <span className="font-bold mr-1">Live Time:</span>
                <span>{liveTimes.find(time => time.value === utilityToken.livetime)?.label}</span>
              </p>
            </div>
            <div>
              <p className="text-white text-[15px] sm:text-[16px] md:text-[19px] flex">
                <span className="font-bold mr-1">Request Date:</span>
                <span>{format(new Date(utilityToken.reqdate), "MM/dd/yyyy, HH:mm:ss")}</span>
              </p>
              <div className="text-white text-[15px] sm:text-[16px] md:text-[19px] mt-3">
                <div className="font-bold mb-1">User Address:</div>
                <div style={{ overflowWrap: 'anywhere'}}>{utilityToken.user}</div>
              </div>
              <div className="text-white text-[15px] sm:text-[16px] md:text-[19px] flex mt-3">
                <div className="flex">
                  <p className="font-bold mr-1">Sale:</p>
                  <p>{utilityToken.tokenBondingAmount}%</p>
                </div>
                <div className="flex ml-2">
                  <p className="font-bold mr-1">Liquidity:</p>
                  <p>{utilityToken.tokenLiqAmount}%</p>
                </div>
                <div className="flex ml-2">
                  <p className="font-bold mr-1">HardCap:</p>
                  <p>{utilityToken.hardcap} SOL</p>
                </div>
              </div>
              <div className="text-white text-[15px] sm:text-[16px] md:text-[19px] flex mt-3">
                <span className="font-bold mr-1">Launch Date:</span>
                <span>{format(new Date(utilityToken.launchTime), "MM/dd/yyyy, HH:mm:ss")}</span>
              </div>
            </div>
            <div className="mt-5 max-w-[250px]">
              <Button
                className="w-full h-[40px] sm:h-[45px] rounded-[10px] [background:linear-gradient(90deg,rgb(220,0,211)_36.87%,rgb(12,250,245)_100%)] text-white font-medium text-lg sm:text-xl"
                onClick={() => handleCreateUtilityCoin(utilityToken.user)}>
                  Apply Coin
              </Button>
            </div>
            <CreateUtilityCoinDialog
              isOpen={isUtilityDialogOpen}
              setIsUtilityDialogOpen={setIsUtilityDialogOpen}
              coinName={utilityToken.name}
              ticker={utilityToken.ticker}
              description={utilityToken.desc}
              imgFile={imageFile}
              twitterLink={utilityToken.twitter}
              telegramLink={utilityToken.telegram}
              websiteLink={utilityToken.website}
              whitepaperLink={utilityToken.whitepaper}
              totalSupply={utilityToken.totalsupply}
              liveTime={utilityToken.livetime}
              tokenBondingAmountPercent={utilityToken.tokenBondingAmount}
              tokenLiquidityAmountPercent={utilityToken.tokenLiqAmount}
              hardcap={utilityToken.hardcap}
              utilityid={utilityid}
            />
          </div>
        )}
      </div>
      

    </div>
  );
};

function CreateCoinDialog(
  {
    isOpen,
    setIsDialogOpen,
    coinName,
    ticker,
    description,
    coinImage,
    imgFile,
    twitterLink,
    telegramLink,
    websiteLink,
    whitepaperLink,
    totalSupply,
    liveTime,
    ppFile,
    nifFile,
    nibFile,
    dlFile,
    selectedLaunchType,
    userEmail,
    userFullName,
    userPhoneNumber,
    userCountry,
    setTokenResult,
    tokenResult,
    userInfo,
  }:{
    isOpen: boolean;
    setIsDialogOpen: (value: boolean) => void;
    coinName: string | null;
    ticker: string | null;
    description: string | null;
    coinImage: string | null;
    imgFile: File | null;
    twitterLink:string | null;
    telegramLink: string | null;
    websiteLink: string | null;
    whitepaperLink: string | null;
    totalSupply: number;
    liveTime: number;
    ppFile: File | null;
    nifFile: File | null;
    nibFile: File | null;
    dlFile: File | null;
    selectedLaunchType: string;
    userEmail: string;
    userFullName: string;
    userPhoneNumber: string;
    userCountry: string;
    setTokenResult: (value: JSX.Element | null) => void;
    tokenResult: JSX.Element | null;
    userInfo: any;
  }) {

  const walletCtx = useAnchorWallet();
  const contractContext = useContract();
  const navigate = useNavigate();

  if (!('isContractInitialized' in contractContext)) {
    throw new Error("Invalid contract context");
  }

  const {
    isContractInitialized, 
    getCreatePoolTx, 
    getBuyTx 
  } = contractContext;

  const [mode, setMode] = useState('sol');
  const [amount, setAmount] = useState<string | ''>('');

  const calculateOutputAmount = (percent: number, val: number) => {
    const outputTokenAmount = Math.trunc((Number(val) * totalSupply) / (28 + Number(val)));
    return outputTokenAmount * percent;
  }

  const onChangeAmount = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (Number(e.target.value) < 0) return;
    setAmount(e.target.value);

    let outputAmount = calculateOutputAmount(1, Number(e.target.value));
    if ((totalSupply / 10) < outputAmount) {
      setTokenResult(<div className="text-red-500">Can't hold over 10% of total tokens</div>);
    } else {
      setTokenResult(null);
    }
  }

  const handleCreateCoin = async () => {
    if (!walletCtx) {
      toast.error('No Wallet Connected!');
      return;
    }
    
    let id;
    if (selectedLaunchType === "meme") {
      id = toast.loading(`Creating '${coinName}' token...`);
    } else {
      id = toast.loading(`Submitting '${coinName}' token request...`);
    }

    try {
      const isInitialized = await isContractInitialized();
      if (!isInitialized) {
        toast.dismiss(id);
        toast.error('Contract not initialized yet!');
        return;
      }

      let allIxs: any[] = [];
      if (!coinName || !ticker || !description || !coinImage || !imgFile) {
        toast.dismiss(id);
        toast.error("Please fill in all * fields!");
        return;
      }

      if (userInfo.ban) {
        toast.dismiss(id);
        toast.error("This address is Banned!");
        return;
      }

      if (selectedLaunchType === "meme") {
        const { mintKeypair, imageUrl, createIxs } = await createToken(walletCtx, coinName, ticker, description, imgFile, websiteLink, twitterLink, telegramLink, whitepaperLink, totalSupply, liveTime);
        allIxs = [...allIxs, ...createIxs];

        const createPoolIx = await getCreatePoolTx(mintKeypair.publicKey.toBase58(), totalSupply, NATIVE_MINT, 0.0015, liveTime, 0, 0, 0, 0, false);
        allIxs.push(createPoolIx);

        if (Number(amount) > 0) {
          const buyIx = await getBuyTx(mintKeypair.publicKey.toBase58(), Number(amount), null, 0, 0);
          allIxs.push(buyIx);
        }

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
        const result = await updateToken(coinName, ticker, description, imageUrl, twitterLink, telegramLink, websiteLink, whitepaperLink, mintKeypair.publicKey.toBase58(), totalSupply, liveTime, 0, 0, 0, 0, false);
        if (!result) {
          toast.dismiss(id);
          toast.error("Failed to update token info!");
          setIsDialogOpen(false);
          return;
        }

        toast.dismiss(id);
        toast.success(`Created a new bonding curve with token '${coinName}'`);

        setIsDialogOpen(false);
        navigate(`/token/${mintKeypair.publicKey.toBase58()}`);
      } else {
        const result = await createUtilityTokenRequest(coinName, ticker, description, imgFile, twitterLink, telegramLink, websiteLink, whitepaperLink, totalSupply, liveTime, ppFile, nifFile, nibFile, dlFile, userEmail, userFullName, userPhoneNumber, userCountry);

        toast.dismiss(id);
        if (result.id === 0) {
          toast.error(`${result.message}`);
        } else {
          toast.success(`${result.message}`);
        }
        setIsDialogOpen(false);

        if (result.id) {
          navigate(`/`);
        }
      }

    } catch (err) {
      console.error('handleCreateCoin err:', err);
      toast.dismiss(id);
      if (err instanceof Error) {
        toast.error(err.message);
      } else {
        toast.error('An unknown error occurred.');
      }
    }
  }

  return (
    <Transition appear show={isOpen}>
      <Dialog as="div" className={`relative z-30 focus:outline-none`} onClose={() => setIsDialogOpen(false)}>
        <div className="fixed inset-0 z-10 w-screen font-sans overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 backdrop-blur-sm" style={{backgroundColor: 'rgba(38, 38, 52, 0.8)'}}>
            <TransitionChild
              enter="ease-out duration-300"
              enterFrom="opacity-0 transform-[scale(95%)]"
              enterTo="opacity-100 transform-[scale(100%)]"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 transform-[scale(100%)]"
              leaveTo="opacity-0 transform-[scale(95%)]"
            >
              <div className="p-[1px] rounded-3xl w-full max-w-xl bg-gradient-to-b from-[#DC00D3] to-[#0CFAF5]">
                <DialogPanel className="flex flex-col gap-10 p-10 w-full max-w-xl rounded-3xl bg-[#262634] border-none backdrop-blur-2xl">
                  { selectedLaunchType === 'single' && (
                    <>
                      <p className='text-[32px] font-bold text-white'>Choose how many [{ticker}] you want to buy (Optional)</p>
                      <div className='flex flex-col gap-2 items-end'>
                        <div className='relative w-full'>
                          {mode === 'sol' ? (
                            <div className='absolute right-6 inset-y-4 flex gap-1 items-center'>
                              <p className="text-xl text-white">SOL</p>
                              <img
                                src="/sol.png"
                                width={32}
                                height={32}
                                alt="sol"
                              />
                            </div>
                          ) : (
                            <div className='absolute right-6 inset-y-4 flex gap-1 items-center'>
                              <p className="text-xl text-white">{ticker}</p>
                              <img
                                className='rounded-full'
                                src={coinImage!}
                                width={32}
                                height={32}
                                alt="coin"
                              />
                            </div>
                          )}
                          <input value={amount} onChange={onChangeAmount} 
                            type="number" 
                            className="border border-[#7F678D] text-white p-2 w-full max-w-[500px] bg-transparent rounded placeholder-white"
                            style={{backgroundColor: 'rgba(134, 139, 147, 0.35)'}}
                            placeholder='0.0 (optional)' 
                          />
                        </div>
                        {tokenResult}
                      </div>
                    </>
                  )}
                  
                  <div className='flex flex-col gap-3 items-center'>
                    {selectedLaunchType === 'shared' && (<p className="text-xl text-white">You will get email for approve information from admin</p>)}
                    {tokenResult === null && (<button type='button' className='bg-green-400 rounded-md w-full h-[50px] text-xl font-bold text-black' onClick={handleCreateCoin}>{selectedLaunchType === 'shared' ? 'Submit' : 'Create Coin'}</button>)}
                    {selectedLaunchType === 'single' && (<p className="text-xl text-white">Cost to deploy: ~0.02 SOL</p>)}
                  </div>
                </DialogPanel>
              </div>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </Transition>
  )
}

function CreateUtilityCoinDialog(
  {
    isOpen,
    setIsUtilityDialogOpen,
    coinName,
    ticker,
    description,
    imgFile,
    twitterLink,
    telegramLink,
    websiteLink,
    whitepaperLink,
    totalSupply,
    liveTime,
    tokenBondingAmountPercent,
    tokenLiquidityAmountPercent,
    hardcap,
    utilityid,
  }:{
    isOpen: boolean;
    setIsUtilityDialogOpen: (value: boolean) => void;
    coinName: string | undefined;
    ticker: string | undefined;
    description: string | undefined;
    imgFile: File | null;
    twitterLink:string | undefined;
    telegramLink: string | undefined;
    websiteLink: string | undefined;
    whitepaperLink: string | undefined;
    totalSupply: number;
    liveTime: number;
    tokenBondingAmountPercent: number;
    tokenLiquidityAmountPercent: number;
    hardcap: number;
    utilityid: string;
  }) {

  const walletCtx = useAnchorWallet();
  const contractContext = useContract();
  const navigate = useNavigate();

  if (!('isContractInitialized' in contractContext)) {
    throw new Error("Invalid contract context");
  }

  const {
    isContractInitialized, 
    getCreatePoolTx, 
    getBuyTx 
  } = contractContext;

  const handleCreateUtilityCoin = async () => {
    if (!walletCtx) {
      toast.error('No Wallet Connected!');
      return;
    }
    
    const id = toast.loading(`Creating '${coinName}' token...`);

    try {
      const isInitialized = await isContractInitialized();
      if (!isInitialized) {
        toast.error('Contract not initialized yet!');
        return;
      }

      let allIxs: any[] = [];
      if (!coinName || !ticker || !description || !imgFile) {
        toast.error("Please fill in all * fields!");
        return;
      }

      const { mintKeypair, imageUrl, createIxs } = await createToken(walletCtx, coinName, ticker, description, imgFile, websiteLink, twitterLink, telegramLink, whitepaperLink, totalSupply, liveTime);
      allIxs = [...allIxs, ...createIxs];

      const initSolVer = Math.floor((hardcap * 100 / tokenBondingAmountPercent) - hardcap) + 1;
      const tokenBondingAmount  = totalSupply * tokenBondingAmountPercent / 100;
      const tokenLiqudityAmount  = totalSupply * tokenLiquidityAmountPercent / 100;
      const createPoolIx = await getCreatePoolTx(mintKeypair.publicKey.toBase58(), totalSupply, NATIVE_MINT, 0, liveTime, initSolVer, hardcap, tokenBondingAmount, tokenLiqudityAmount, true);
      allIxs.push(createPoolIx);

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
      const result = await updateToken(coinName, ticker, description, imageUrl, twitterLink, telegramLink, websiteLink, whitepaperLink, mintKeypair.publicKey.toBase58(), totalSupply, liveTime, initSolVer, hardcap, tokenBondingAmountPercent, tokenLiquidityAmountPercent, true);
      if (!result) {
        toast.dismiss(id);
        toast.error("Failed to update token info!");
        setIsUtilityDialogOpen(false);
        return;
      }

      const utilityresult = await updateUtilityTokenLaunch(utilityid, true);
      if (!utilityresult) {
        toast.dismiss(id);
        toast.error("Failed to update utility token info!");
        setIsUtilityDialogOpen(false);
        return;
      }

      toast.dismiss(id);
      toast.success(`Created a new bonding curve with token '${coinName}'`);

      setIsUtilityDialogOpen(false);
      navigate(`/token/${mintKeypair.publicKey.toBase58()}`);

    } catch (err) {
      console.error('handleCreateUtilityCoin err:', err);
      toast.dismiss(id);
      if (err instanceof Error) {
        toast.error(err.message);
      } else {
        toast.error('An unknown error occurred.');
      }
    }
  }

  return (
    <Transition appear show={isOpen}>
      <Dialog as="div" className={`relative z-30 focus:outline-none`} onClose={() => setIsUtilityDialogOpen(false)}>
        <div className="fixed inset-0 z-10 w-screen font-sans overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 backdrop-blur-sm" style={{backgroundColor: 'rgba(38, 38, 52, 0.8)'}}>
            <TransitionChild
              enter="ease-out duration-300"
              enterFrom="opacity-0 transform-[scale(95%)]"
              enterTo="opacity-100 transform-[scale(100%)]"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 transform-[scale(100%)]"
              leaveTo="opacity-0 transform-[scale(95%)]"
            >
              <div className="p-[1px] rounded-3xl w-full max-w-xl bg-gradient-to-b from-[#DC00D3] to-[#0CFAF5]">
                <DialogPanel className="flex flex-col gap-10 p-10 w-full max-w-xl rounded-3xl bg-[#262634] border-none backdrop-blur-2xl">
                  <p className='text-[32px] font-bold text-white'>Create Utility Coin : {ticker}</p>
                  <button type='button' className='bg-green-400 rounded-md w-full h-[50px] text-xl font-bold text-black' onClick={handleCreateUtilityCoin}>Create Coin</button>
                </DialogPanel>
              </div>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </Transition>
  )
}

function CreateIDSubmitDialog(
  {
    isOpen,
    setIsIDSubmitDialogOpen,
    setPPFile,
    setNIFFile,
    setNIBFile,
    setDLFile,
    userFullName,
    setUserFullName,
    userEmail,
    setUserEmail,
    userPhoneNumber,
    setUserPhoneNumber,
    userCountry,
    setUserCountry,
  }:{
    isOpen: boolean;
    setIsIDSubmitDialogOpen: (value: boolean) => void;
    setPPFile: (file: File | null) => void;
    setNIFFile: (file: File | null) => void;
    setNIBFile: (file: File | null) => void;
    setDLFile: (file: File | null) => void;
    userFullName: string;
    setUserFullName: (val: string) => void;
    userEmail: string;
    setUserEmail: (val: string) => void;
    userPhoneNumber: string;
    setUserPhoneNumber: (val: string) => void;
    userCountry: string;
    setUserCountry: (val: string) => void;
  }) {
  
  const [ppPreview, setPPPreview] = useState<string | null>(null);
  const [nifPreview, setNIFPreview] = useState<string | null>(null);
  const [nibPreview, setNIBPreview] = useState<string | null>(null);
  const [dlPreview, setDLPreview] = useState<string | null>(null);

  const handlePassportFileSelect = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        if (file.size > 5 * 1024 * 1024) {
          toast.error("File size must be less than 5MB");
          return;
        }
        
        if (!file.type.startsWith('image/')) {
          toast.error("Please select an image file");
          return;
        }

        setPPFile(file);
        const reader = new FileReader();
        reader.onloadend = () => {
          setPPPreview(reader.result as string);
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  const handleNationalIDFrontFileSelect = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        if (file.size > 5 * 1024 * 1024) {
          toast.error("File size must be less than 5MB");
          return;
        }
        
        if (!file.type.startsWith('image/')) {
          toast.error("Please select an image file");
          return;
        }

        setNIFFile(file);
        const reader = new FileReader();
        reader.onloadend = () => {
          setNIFPreview(reader.result as string);
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  const handleNationalIDBackFileSelect = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        if (file.size > 5 * 1024 * 1024) {
          toast.error("File size must be less than 5MB");
          return;
        }
        
        if (!file.type.startsWith('image/')) {
          toast.error("Please select an image file");
          return;
        }

        setNIBFile(file);
        const reader = new FileReader();
        reader.onloadend = () => {
          setNIBPreview(reader.result as string);
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  const handleDrivingLicenseFileSelect = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        if (file.size > 5 * 1024 * 1024) {
          toast.error("File size must be less than 5MB");
          return;
        }
        
        if (!file.type.startsWith('image/')) {
          toast.error("Please select an image file");
          return;
        }

        setDLFile(file);
        const reader = new FileReader();
        reader.onloadend = () => {
          setDLPreview(reader.result as string);
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [showUpload, setShowUpload] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const handleMethodSelect = (method: string) => {
    setSelectedMethod(method);
  };

  const handleNext = () => {
    if (selectedMethod === 'passport' || selectedMethod === 'national' || selectedMethod === 'driving') {
      if (showUpload) {
        setShowForm(true);
      } else {
        setShowUpload(true);
      }
    }
  };

  const handleBack = () => {
    if (showForm) {
      setShowForm(false);
    } else if (showUpload) {
      setShowUpload(false);
      setSelectedMethod(null);
      setPPPreview(null);
      setNIFPreview(null);
      setNIBPreview(null);
      setDLPreview(null);
    }
  };

  const renderUploadContent = () => {
    if (selectedMethod === 'passport') {
      return (
        <div className="flex flex-col items-center justify-center">
          {ppPreview ? (
            <img src={ppPreview} alt="Passport Preview" className="w-[280px] h-[264px] object-contain mb-6" />
          ) : (
            <img src="/passport.png" alt="Passport" className="w-[280px] h-[264px] object-contain mb-6" />
          )}
          <Button
            className="flex items-center gap-2 px-4 py-2 bg-[#5C3F77] rounded-lg text-white hover:bg-[#4C3367]"
            onClick={handlePassportFileSelect}
          >
            <UploadIcon className="w-5 h-5" />
            {ppPreview ? "Change" : "Upload"} Passport
          </Button>
        </div>
      );
    } else if (selectedMethod === 'national') {
      return (
        <div className="md:flex md:flex-row flex-col items-start gap-8 space-y-5 md:space-y-0">
          <div className="flex flex-col items-center gap-4 md:min-h-[325px] justify-center">
            {nifPreview ? (
              <img
                className="w-[332px] h-[208px] object-contain"
                alt="National ID Front Preview"
                src={nifPreview}
              />
            ) : (
              <img src="/nationalid-front.png" alt="National ID Front" className="w-[332px] h-[208px] object-contain" />
            )}
            <Button
              className="flex items-center gap-2 px-4 py-2 bg-[#5C3F77] rounded-lg text-white hover:bg-[#4C3367] w-full"
              onClick={handleNationalIDFrontFileSelect}
            >
              <UploadIcon className="w-5 h-5" />
              {nifPreview ? "Change" : "Upload"} Front Side
            </Button>
          </div>
          <div className="flex flex-col items-center gap-4 md:min-h-[325px] justify-center">
            {nibPreview ? (
              <img
                className="w-[332px] h-[208px] object-contain"
                alt="Driving License Preview"
                src={nibPreview}
              />
            ) : (
              <img src="/nationalid-back.png" alt="National ID Back" className="w-[332px] h-[208px] object-contain" />
            )}
            <Button
              className="flex items-center gap-2 px-4 py-2 bg-[#5C3F77] rounded-lg text-white hover:bg-[#4C3367] w-full"
              onClick={handleNationalIDBackFileSelect}
            >
              <UploadIcon className="w-5 h-5" />
              {nibPreview ? "Change" : "Upload"} Back Side
            </Button>
          </div>
        </div>
      );
    } else if (selectedMethod === 'driving') {
      return (
        <div className="flex flex-col items-center gap-6 md:min-h-[325px] justify-center">
          {dlPreview ? (
            <img
              className="w-[300px] object-contain h-[180px]"
              alt="Driving License Preview"
              src={dlPreview}
            />
          ) : (
            <img src="/drivinglicense.png" alt="Driver License" className="w-[300px] h-[180px]" />
          )}
          <Button
            className="flex items-center gap-2 px-4 py-2 bg-[#5C3F77] rounded-lg text-white hover:bg-[#4C3367]"
            onClick={handleDrivingLicenseFileSelect}
          >
            <UploadIcon className="w-5 h-5" />
            {dlPreview ? "Change" : "Upload"} Dirver License
          </Button>
        </div>
      );
    }
    return null;
  };

  const renderFormContent = () => {
    return (
      <div className="flex flex-col gap-4 w-full md:w-[350px] justify-self-center mt-10">
        <div>
          <Label className="text-white text-[17px] block mb-2 text-start">Full Name</Label>
          <div className="h-[40px] bg-[#303158] border-[1px] border-[#9d9dab] rounded-[5px]">
            <Input className="h-[38px] bg-[#303158] border-none text-white rounded-[5px]" value={userFullName} onChange={(e) => setUserFullName(e.target.value)} />
          </div>
        </div>
        <div>
          <Label className="text-white text-[17px] block mb-2 text-start">Email</Label>
          <div className="h-[40px] bg-[#303158] border-[1px] border-[#9d9dab] rounded-[5px]">
            <Input className="h-[38px] bg-[#303158] border-none text-white rounded-[5px]" type="email" value={userEmail} onChange={(e) => setUserEmail(e.target.value)} />
          </div>
        </div>
        <div>
          <Label className="text-white text-[17px] block mb-2 text-start">Phone</Label>
          <div className="h-[40px] bg-[#303158] border-[1px] border-[#9d9dab] rounded-[5px]">
            <Input className="h-[38px] bg-[#303158] border-none text-white rounded-[5px]" type="tel" value={userPhoneNumber} onChange={(e) => setUserPhoneNumber(e.target.value)} />
          </div>
        </div>
        <div>
          <Label className="text-white text-[17px] block mb-2 text-start">Country</Label>
          <div className="h-[40px] bg-[#303158] border-[1px] border-[#9d9dab] rounded-[5px]">
            <Input className="h-[38px] bg-[#303158] border-none text-white rounded-[5px]" type="text" value={userCountry} onChange={(e) => setUserCountry(e.target.value)} />
          </div>
        </div>
      </div>
    );
  };

  const checkUserInfoValues = () => {
    if (!userFullName || !userEmail || !userPhoneNumber || !userCountry) {
      toast.error("Please fill in all fields!");
      return false;
    } else {
      setIsIDSubmitDialogOpen(false);
    }
  }

  return (
    <Transition appear show={isOpen}>
      <Dialog as="div" className={`relative z-30 focus:outline-none`} onClose={() => setIsIDSubmitDialogOpen(false)}>
        <div className="fixed inset-0 z-10 w-screen font-sans overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 bg-black/80">
            <TransitionChild
              enter="ease-out duration-300"
              enterFrom="opacity-0 transform-[scale(95%)]"
              enterTo="opacity-100 transform-[scale(100%)]"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 transform-[scale(100%)]"
              leaveTo="opacity-0 transform-[scale(95%)]"
            >
              <div className="p-[1px] relative w-full max-w-[792px] bg-gradient-to-r from-[#DC00D3] to-[#0CFAF5] rounded-3xl">
                <DialogPanel className="bg-[#120426] flex flex-row justify-center gap-10 py-10 px-5 sm:px-10 w-full max-w-[792px] min-h-[571px] rounded-3xl border-none backdrop-blur-2xl">
                  <button
                    onClick={() => setIsIDSubmitDialogOpen(false)}
                    className="absolute right-2 top-2 sm:right-3 sm:top-3 md:right-4 md:top-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
                    aria-label="Close overlay"
                  >
                    <X className="w-5 h-5 sm:w-5 sm:h-5 text-gray-300" />
                  </button>
                  <div className="bg-transparent overflow-hidden w-full relative border-none">
                      {!showUpload ? (
                        <div className="flex flex-col">
                          <div className="text-[32px] font-bold text-white">
                            Choose Method for Verification - KYC
                          </div>
                          <div className="text-center w-full max-w-[337px] py-[60px] content-center self-center">
                            <div className="flex flex-col gap-[40px]">
                              <div className="p-[1px] h-[52px] bg-gradient-to-r from-[#DC00D3] to-[#0CFAF5] rounded-[5px]">
                                <button 
                                  className={`w-full sm:w-[335px] h-[50px] px-6 flex items-center gap-4 rounded-[5px] ${selectedMethod === 'passport' ? 'bg-[#261938]' : 'bg-[#1c0e2f]'} hover:bg-[#261938] transition-colors`}
                                  onClick={() => handleMethodSelect('passport')}
                                >
                                  <div className="w-11 justify-items-center">
                                    <img src="/passporticon.png" alt="Passport" className="w-7 h-auto" />
                                  </div>
                                  <span className={`text-white text-[19px] ${selectedMethod === 'passport' ? 'font-semibold text-white' : 'font-normal text-white/80'} hover:font-semibold hover:text-white`}>Passport</span>
                                </button>
                              </div>
                              <div className="p-[1px] h-[52px] bg-gradient-to-r from-[#DC00D3] to-[#0CFAF5] rounded-[5px]">
                                <button 
                                  className={`w-full sm:w-[335px] h-[50px] px-6 flex items-center gap-4 rounded-[5px] ${selectedMethod === 'national' ? 'bg-[#261938]' : 'bg-[#1c0e2f]'} hover:bg-[#261938] transition-colors`}
                                  onClick={() => handleMethodSelect('national')}
                                >
                                  <img src="/nationalidicon.png" alt="National ID" className="w-11 h-auto" />
                                  <span className={`text-white text-[19px] ${selectedMethod === 'national' ? 'font-semibold text-white' : 'font-normal text-white/80'} hover:font-semibold hover:text-white`}>National ID</span>
                                </button>
                              </div>
                              <div className="p-[1px] h-[52px] bg-gradient-to-r from-[#DC00D3] to-[#0CFAF5] rounded-[5px]">
                                <button 
                                  className={`w-full sm:w-[335px] h-[50px] px-6 flex items-center gap-4 rounded-[5px] ${selectedMethod === 'driving' ? 'bg-[#261938]' : 'bg-[#1c0e2f]'} hover:bg-[#261938] transition-colors`}
                                  onClick={() => handleMethodSelect('driving')}
                                >
                                  <img src="/drivinglicenseicon.png" alt="Driving License" className="w-11 h-auto" />
                                  <span className={`text-white text-[19px] ${selectedMethod === 'driving' ? 'font-semibold text-white' : 'font-normal text-white/80'} hover:font-semibold hover:text-white`}>Driving License</span>
                                </button>
                              </div>
                            </div>
                          </div>
                          <div className="mt-5 md:mt-10 self-center md:fixed md:bottom-[47px] md:right-[40px]">
                            <Button className="w-[200px] h-[45px] rounded-[5px] shadow-[-1px_-1px_4px_#00000040] [background:linear-gradient(90deg,rgb(220,0,211)_36.87%,rgb(12,250,245)_100%)] hover:from-purple-600 hover:to-purple-400" onClick={handleNext} disabled={!selectedMethod}>
                              <span className="font-['Inter',Helvetica] font-medium text-[#fcfbfb] text-xl">
                                Next
                              </span>
                            </Button>
                          </div>
                        </div>
                      ) : showForm ? (
                        <>
                          <div className="text-center">
                            {renderFormContent()}
                            <div className="flex flex-col md:flex-row md:mt-8">
                              <div className="mt-10 w-[202px] self-center md:fixed md:bottom-[47px] md:left-[40px] p-[1px] bg-gradient-to-r from-[#DC00D3] to-[#0CFAF5] rounded-[5px]">
                                <Button className="w-[200px] h-[45px] rounded-[5px] shadow-[-1px_-1px_4px_#00000040] bg-[#120426] hover:from-purple-600 hover:to-purple-400" onClick={handleBack}>
                                  <span className="font-['Inter',Helvetica] font-medium text-[#fcfbfb] text-xl">
                                    Back
                                  </span>
                                </Button>
                              </div>
                              <div className="mt-5 md:mt-10 self-center md:fixed md:bottom-[47px] md:right-[40px]">
                                <Button className="w-[200px] h-[45px] rounded-[5px] shadow-[-1px_-1px_4px_#00000040] [background:linear-gradient(90deg,rgb(220,0,211)_36.87%,rgb(12,250,245)_100%)] hover:from-purple-600 hover:to-purple-400" onClick={() => {checkUserInfoValues();}}>
                                  <span className="font-['Inter',Helvetica] font-medium text-[#fcfbfb] text-xl">
                                    Submit
                                  </span>
                                </Button>
                              </div>
                            </div>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="text-[32px] font-bold text-white mb-8">
                            Choose Method for Verification - KYC
                          </div>
                          <div className="text-center">
                            {renderUploadContent()}
                            <div className="flex flex-col md:flex-row md:mt-8">
                              <div className="mt-10 self-center w-[202px] md:fixed md:bottom-[47px] md:left-[40px] p-[1px] bg-gradient-to-r from-[#DC00D3] to-[#0CFAF5] rounded-[5px]">
                                <Button className="w-[200px] h-[45px] rounded-[5px] shadow-[-1px_-1px_4px_#00000040] bg-[#120426] hover:from-purple-600 hover:to-purple-400" onClick={handleBack}>
                                  <span className="font-['Inter',Helvetica] font-medium text-[#fcfbfb] text-xl">
                                    Back
                                  </span>
                                </Button>
                              </div>
                              <div className="mt-5 md:mt-10 self-center md:fixed md:bottom-[47px] md:right-[40px]">
                                <Button
                                  className="w-[200px] h-[45px] rounded-[5px] shadow-[-1px_-1px_4px_#00000040] [background:linear-gradient(90deg,rgb(220,0,211)_36.87%,rgb(12,250,245)_100%)] hover:from-purple-600 hover:to-purple-400"
                                  onClick={handleNext}
                                  disabled={selectedMethod === "driving" ? !dlPreview : selectedMethod === "passport" ? !ppPreview : !(nifPreview && nibPreview)}
                                >
                                  <span className="font-['Inter',Helvetica] font-medium text-[#fcfbfb] text-xl">
                                    Next
                                  </span>
                                </Button>
                              </div>
                            </div>
                          </div>
                        </>
                      )}
                  </div>
                </DialogPanel>
              </div>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </Transition>
  )
}