import React, { useState, useEffect } from 'react';
import { AlertCircle, Upload, Calendar, Lock, Flame, Shield, DollarSign, Users, Rocket, Info, X } from 'lucide-react';
import FormSelect from '../../components/Forms/FormSelect';

export const TokenCreationPage = (): JSX.Element => {
  const [launchType, setLaunchType] = useState('single');
  const [formData, setFormData] = useState({
    // Basic Token Info
    tokenName: '',
    tokenSymbol: '',
    tokenImage: null,
    description: '',
    
    // SPL Configuration
    totalSupply: '1000000000',
    decimals: '9',
    revokeMint: false,
    revokeFreeze: false,
    revokeUpdate: false,
    
    // Liquidity Options
    liquidityOption: 'none', // 'burn', 'lock', 'none'
    lockDuration: 30,
    lockUnit: 'days',
    
    // Single Launch
    creatorBuyIn: '',  // SOL amount creator wants to invest
    specifyTokenDistribution: false,  // Toggle for custom distribution
    liquidityPoolPercent: 100,  // Default 100% to LP if not specified
    creatorTokenPercent: 0,
    
    // Shared Launch
    targetAmount: '',
    minBuyIn: '',
    maxBuyIn: '',
    sharedCreatorBuyIn: '',  // Renamed for clarity between single and shared
    tradingPoolPercent: 30,
    participantsSharePercent: 70,
    autoLaunch: true,
    startDate: '',
    endDate: '',
    
    // Social Links
    website: '',
    discord: '',
    twitter: '',
    telegram: '',
    
    // Protection Features
    antiDumpEnabled: false,
    antiDumpType: 'timeRelease', // 'timeRelease' or 'gradual'
    antiDumpHours: 24,
    antiDumpGradualPercent: 10,
    antiDumpGradualInterval: 6,
    
    sniperProtectionEnabled: false,
    launchFeePercent: 99,
    sniperDuration: 5,
    afterwardsFee: 0,
    feeDestination: 'creator',
    refundLaunchFees: false,
    refundToPresale: true,
    refundToSpecified: false,
    specifiedWallets: '',
    
    tradingFeesEnabled: false,
    buyFeePercent: 0,
    sellFeePercent: 0,
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [showPreview, setShowPreview] = useState(false);

  // Handle edge cases
  useEffect(() => {
    // Cannot have both sniper protection and trading fees
    if (formData.sniperProtectionEnabled && formData.tradingFeesEnabled) {
      setFormData(prev => ({ ...prev, tradingFeesEnabled: false }));
    }
  }, [formData.sniperProtectionEnabled]);

  useEffect(() => {
    // Cannot have both burn and lock
    if (formData.liquidityOption === 'burn' || formData.liquidityOption === 'lock') {
      // Valid state
    }
  }, [formData.liquidityOption]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, tokenImage: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.tokenName) newErrors.tokenName = 'Token name is required';
    if (!formData.tokenSymbol) newErrors.tokenSymbol = 'Token symbol is required';
    if (!formData.totalSupply || Number(formData.totalSupply) <= 0) newErrors.totalSupply = 'Total supply must be greater than 0';

    if (launchType === 'shared') {
      if (!formData.targetAmount) newErrors.targetAmount = 'Target amount is required';
      if (!formData.minBuyIn) newErrors.minBuyIn = 'Minimum buy-in is required';
      if (!formData.maxBuyIn) newErrors.maxBuyIn = 'Maximum buy-in is required';
      if (parseFloat(formData.minBuyIn) > parseFloat(formData.maxBuyIn)) {
        newErrors.minBuyIn = 'Minimum buy-in cannot exceed maximum';
      }
      if (formData.tradingPoolPercent < 30) {
        newErrors.tradingPoolPercent = 'Trading pool must be at least 30%';
      }
      if (formData.tradingPoolPercent + formData.participantsSharePercent !== 100) {
        newErrors.participantsSharePercent = 'Trading pool and participants share must equal 100%';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      setShowPreview(true);
    }
  };

  const calculatePlatformFee = () => {
    if (launchType === 'single') {
      const creatorBuy = parseFloat(formData.creatorBuyIn) || 0;
      return (
        <div className="space-y-1">
          <div>Platform Fee: 0.005 SOL (~$1)</div>
          {creatorBuy > 0 && (
            <div>Creator Buy-in: {creatorBuy} SOL</div>
          )}
          <div className="font-semibold text-purple-400">
            Total: {(0.005 + creatorBuy).toFixed(3)} SOL + network fees
          </div>
        </div>
      );
    } else {
      const target = parseFloat(formData.targetAmount) || 0;
      return (
        <div className="space-y-1">
          <div>Platform Fee: 1% of raised amount</div>
          {target > 0 && (
            <div>Fee Amount: {(target * 0.01).toFixed(3)} SOL</div>
          )}
          <div className="text-xs text-gray-400">+ network fees (paid on successful launch only)</div>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
              Create Your Token
            </h1>
            <p className="text-gray-400 text-lg">Launch your token on Solana with advanced features</p>
          </div>

          {/* Launch Type Selection */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-purple-500/20">
            <h2 className="text-2xl font-semibold text-white mb-4 flex items-center">
              <Rocket className="mr-3 text-purple-400" />
              Launch Type
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <button
                onClick={() => setLaunchType('single')}
                className={`p-6 rounded-xl border-2 transition-all ${
                  launchType === 'single'
                    ? 'border-purple-500 bg-purple-500/10'
                    : 'border-gray-700 hover:border-purple-500/50'
                }`}
              >
                <h3 className="text-xl font-semibold text-white mb-2">Single Launch</h3>
                <p className="text-gray-400 text-sm mb-2">
                  Instantly launch your token by providing initial liquidity yourself
                </p>
                <div className="text-xs space-y-1">
                  <div className="text-purple-400">Fee: 0.005 SOL</div>
                  <div className="text-gray-500">+ Your optional SOL buy-in</div>
                </div>
              </button>
              
              <button
                onClick={() => setLaunchType('shared')}
                className={`p-6 rounded-xl border-2 transition-all ${
                  launchType === 'shared'
                    ? 'border-purple-500 bg-purple-500/10'
                    : 'border-gray-700 hover:border-purple-500/50'
                }`}
              >
                <h3 className="text-xl font-semibold text-white mb-2">Shared Launch</h3>
                <p className="text-gray-400 text-sm mb-2">
                  Collectively fund your token with early community backers
                </p>
                <div className="text-xs text-purple-400">Fee: 1% of raised amount</div>
              </button>
            </div>
          </div>

          <div className="space-y-6">
            {/* Basic Token Information */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20">
              <h2 className="text-2xl font-semibold text-white mb-6">Token Information</h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Token Name *
                  </label>
                  <input
                    type="text"
                    name="tokenName"
                    value={formData.tokenName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                    placeholder="My Awesome Token"
                  />
                  {errors.tokenName && <p className="text-red-400 text-xs mt-1">{errors.tokenName}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Token Symbol *
                  </label>
                  <input
                    type="text"
                    name="tokenSymbol"
                    value={formData.tokenSymbol}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                    placeholder="MAT"
                  />
                  {errors.tokenSymbol && <p className="text-red-400 text-xs mt-1">{errors.tokenSymbol}</p>}
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Token Image (Optional)
                </label>
                <div className="flex items-center space-x-4">
                  {formData.tokenImage && (
                    <img src={formData.tokenImage} alt="Token" className="w-20 h-20 rounded-full" />
                  )}
                  <label className="cursor-pointer">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <div className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white flex items-center">
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Image
                    </div>
                  </label>
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Description (Optional)
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                  placeholder="Describe your token project..."
                />
              </div>

              {launchType === 'single' && (
                <div className="mt-6 p-4 bg-purple-900/20 rounded-lg border border-purple-500/30">
                  <div className="mb-4">
                    <h4 className="text-lg font-medium text-purple-300">Single Launch Configuration</h4>
                    <p className="text-xs text-gray-400 mt-1">
                      Set your initial investment and configure token distribution
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    {/* Info Box */}
                    <div className="p-3 bg-blue-900/10 border border-blue-500/20 rounded-lg">
                      <p className="text-xs text-blue-300">
                        <strong>Configuration Guide:</strong>
                        <br />• <strong>Creator Buy-in:</strong> SOL amount you want to invest (can be 0)
                        <br />• <strong>Initial Liquidity Buy:</strong> Token distribution (default: 100% to LP)
                      </p>
                    </div>
                    
                    {/* Creator Buy-in Amount */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Creator Buy-in (SOL)
                        <span className="ml-2 text-xs text-gray-500">Amount of SOL you want to invest</span>
                      </label>
                      <input
                        type="number"
                        name="creatorBuyIn"
                        value={formData.creatorBuyIn}
                        onChange={handleInputChange}
                        step="0.01"
                        min="0"
                        placeholder="0"
                        className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                      />
                      <p className="text-xs text-gray-400 mt-1">
                        No minimum/maximum required. You can launch with 0 SOL (only platform fee required)
                      </p>
                    </div>
                    
                    {/* Initial Liquidity Buy - Token Distribution */}
                    <div className="border-t border-gray-700 pt-4">
                      <div className="mb-2">
                        <h5 className="text-sm font-medium text-gray-300">Initial Liquidity Buy (Optional)</h5>
                        <p className="text-xs text-gray-500 mt-1">
                          Choose % of tokens going to liquidity pool vs your wallet. If not selected, 100% goes to LP.
                        </p>
                      </div>
                      
                      <label className="flex items-center mb-3">
                        <input
                          type="checkbox"
                          name="specifyTokenDistribution"
                          checked={formData.specifyTokenDistribution}
                          onChange={(e) => {
                            const checked = e.target.checked;
                            setFormData(prev => ({
                              ...prev,
                              specifyTokenDistribution: checked,
                              liquidityPoolPercent: checked ? 80 : 100,
                              creatorTokenPercent: checked ? 20 : 0
                            }));
                          }}
                          className="mr-3 w-5 h-5 text-purple-600 bg-gray-900 border-gray-700 rounded focus:ring-purple-500"
                        />
                        <span className="text-gray-300">
                          Customize token distribution (Optional)
                        </span>
                      </label>
                      
                      {!formData.specifyTokenDistribution && (
                        <div className="ml-8 p-3 bg-gray-900/50 rounded-lg border border-yellow-500/20">
                          <div className="flex items-center text-sm text-yellow-400 mb-1">
                            <AlertCircle className="w-4 h-4 mr-2" />
                            <span className="font-medium">Default Behavior</span>
                          </div>
                          <p className="text-sm text-gray-300">
                            100% of tokens will go to the liquidity pool
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            This provides maximum liquidity for trading
                          </p>
                        </div>
                      )}
                      
                      {formData.specifyTokenDistribution && (
                        <div className="ml-8 space-y-3">
                          <div>
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-sm text-gray-400">To Liquidity Pool:</span>
                              <span className="text-sm font-medium text-white">{formData.liquidityPoolPercent}%</span>
                            </div>
                            <input
                              type="range"
                              name="liquidityPoolPercent"
                              value={formData.liquidityPoolPercent}
                              onChange={(e) => {
                                const poolPercent = parseInt(e.target.value);
                                setFormData(prev => ({
                                  ...prev,
                                  liquidityPoolPercent: poolPercent,
                                  creatorTokenPercent: 100 - poolPercent
                                }));
                              }}
                              min="0"
                              max="100"
                              className="w-full"
                            />
                          </div>
                          
                          <div className="flex justify-between items-center p-3 bg-gray-900/50 rounded-lg">
                            <span className="text-sm text-gray-400">To Your Wallet:</span>
                            <span className="text-sm font-medium text-green-400">{formData.creatorTokenPercent}%</span>
                          </div>
                        </div>
                      )}
                      
                      <div className="mt-3 p-3 bg-blue-900/20 border border-blue-500/30 rounded-lg">
                        <p className="text-xs text-blue-300">
                          💡 <strong>How it works:</strong>
                          {formData.specifyTokenDistribution ? (
                            <>
                              <br />• {formData.liquidityPoolPercent}% of tokens → Liquidity pool (paired with your SOL)
                              <br />• {formData.creatorTokenPercent}% of tokens → Your wallet
                              <br />• Your SOL creates the initial trading liquidity
                            </>
                          ) : (
                            <>
                              <br />• 100% of tokens → Liquidity pool (paired with your SOL)
                              <br />• Creates maximum initial liquidity for trading
                              <br />• All tokens are immediately tradeable
                            </>
                          )}
                        </p>
                      </div>
                      
                      {/* Visual Summary */}
                      {(formData.creatorBuyIn && parseFloat(formData.creatorBuyIn) > 0) && (
                        <div className="mt-4 p-4 bg-gradient-to-r from-purple-900/20 to-pink-900/20 rounded-lg border border-purple-500/30">
                          <h5 className="text-sm font-medium text-purple-300 mb-2">Launch Configuration:</h5>
                          <div className="space-y-1 text-xs text-gray-300">
                            <div className="flex justify-between">
                              <span>Your SOL Investment:</span>
                              <span className="text-white font-medium">{formData.creatorBuyIn} SOL</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Tokens to Liquidity Pool:</span>
                              <span className="text-white font-medium">{formData.liquidityPoolPercent}%</span>
                            </div>
                            {formData.creatorTokenPercent > 0 && (
                              <div className="flex justify-between">
                                <span>Tokens to Your Wallet:</span>
                                <span className="text-green-400 font-medium">{formData.creatorTokenPercent}%</span>
                              </div>
                            )}
                            {!formData.specifyTokenDistribution && (
                              <div className="mt-2 pt-2 border-t border-purple-500/20">
                                <span className="text-yellow-400">ℹ️ Using default: All tokens to LP</span>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* SPL Token Configuration */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20">
              <h2 className="text-2xl font-semibold text-white mb-6">SPL Token Configuration</h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Total Supply *
                  </label>
                  <input
                    type="number"
                    name="totalSupply"
                    value={formData.totalSupply}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                  />
                  {errors.totalSupply && <p className="text-red-400 text-xs mt-1">{errors.totalSupply}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Decimals
                  </label>
                  <input
                    type="number"
                    name="decimals"
                    value={formData.decimals}
                    onChange={handleInputChange}
                    min="0"
                    max="9"
                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="revokeMint"
                    checked={formData.revokeMint}
                    onChange={handleInputChange}
                    className="mr-3 w-5 h-5 text-purple-600 bg-gray-900 border-gray-700 rounded focus:ring-purple-500"
                  />
                  <span className="text-gray-300">Revoke Mint Authority (Cannot mint more tokens)</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="revokeFreeze"
                    checked={formData.revokeFreeze}
                    onChange={handleInputChange}
                    className="mr-3 w-5 h-5 text-purple-600 bg-gray-900 border-gray-700 rounded focus:ring-purple-500"
                  />
                  <span className="text-gray-300">Revoke Freeze Authority (Cannot freeze accounts)</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="revokeUpdate"
                    checked={formData.revokeUpdate}
                    onChange={handleInputChange}
                    className="mr-3 w-5 h-5 text-purple-600 bg-gray-900 border-gray-700 rounded focus:ring-purple-500"
                  />
                  <span className="text-gray-300">Revoke Update Authority (Cannot update metadata)</span>
                </label>
              </div>

              {/* Liquidity Options */}
              <div className="mt-6 pt-6 border-t border-gray-700">
                <h3 className="text-lg font-medium text-white mb-4">Liquidity Pool Options</h3>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="liquidityOption"
                      value="none"
                      checked={formData.liquidityOption === 'none'}
                      onChange={handleInputChange}
                      className="mr-3 w-5 h-5 text-purple-600"
                    />
                    <span className="text-gray-300">No action</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="liquidityOption"
                      value="burn"
                      checked={formData.liquidityOption === 'burn'}
                      onChange={handleInputChange}
                      className="mr-3 w-5 h-5 text-purple-600"
                    />
                    <span className="text-gray-300 flex items-center">
                      <Flame className="w-4 h-4 mr-2 text-orange-400" />
                      Burn LP tokens (Permanent liquidity)
                    </span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="liquidityOption"
                      value="lock"
                      checked={formData.liquidityOption === 'lock'}
                      onChange={handleInputChange}
                      className="mr-3 w-5 h-5 text-purple-600"
                    />
                    <span className="text-gray-300 flex items-center">
                      <Lock className="w-4 h-4 mr-2 text-blue-400" />
                      Lock LP tokens
                    </span>
                  </label>
                  
                  {formData.liquidityOption === 'lock' && (
                    <div className="ml-8 flex items-center space-x-3">
                      <input
                        type="number"
                        name="lockDuration"
                        value={formData.lockDuration}
                        onChange={handleInputChange}
                        min="1"
                        className="w-24 px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                      />
                      <FormSelect
                        label=""
                        name="lockUnit"
                        value={formData.lockUnit}
                        onChange={(value) => handleInputChange({ target: { name: 'lockUnit', value } })}
                        options={[
                          { value: "days", label: "Days" },
                          { value: "months", label: "Months" },
                          { value: "years", label: "Years" }
                        ]}
                        showLabel={false}
                        selectClassName="px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none appearance-none"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Shared Launch Configuration */}
            {launchType === 'shared' && (
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20">
                <h2 className="text-2xl font-semibold text-white mb-6 flex items-center">
                  <Users className="mr-3 text-purple-400" />
                  Shared Launch Configuration
                </h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Target Amount (SOL) *
                    </label>
                    <input
                      type="number"
                      name="targetAmount"
                      value={formData.targetAmount}
                      onChange={handleInputChange}
                      step="0.01"
                      className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                      placeholder="100"
                    />
                    {errors.targetAmount && <p className="text-red-400 text-xs mt-1">{errors.targetAmount}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Creator Buy-in (SOL)
                    </label>
                    <input
                      type="number"
                      name="sharedCreatorBuyIn"
                      value={formData.sharedCreatorBuyIn}
                      onChange={handleInputChange}
                      step="0.01"
                      className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                      placeholder="10"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mt-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Minimum Buy-in (SOL) *
                    </label>
                    <input
                      type="number"
                      name="minBuyIn"
                      value={formData.minBuyIn}
                      onChange={handleInputChange}
                      step="0.01"
                      className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                      placeholder="0.1"
                    />
                    {errors.minBuyIn && <p className="text-red-400 text-xs mt-1">{errors.minBuyIn}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Maximum Buy-in (SOL) *
                    </label>
                    <input
                      type="number"
                      name="maxBuyIn"
                      value={formData.maxBuyIn}
                      onChange={handleInputChange}
                      step="0.01"
                      className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                      placeholder="10"
                    />
                    {errors.maxBuyIn && <p className="text-red-400 text-xs mt-1">{errors.maxBuyIn}</p>}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mt-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Trading Pool % (min 30%)
                    </label>
                    <input
                      type="number"
                      name="tradingPoolPercent"
                      value={formData.tradingPoolPercent}
                      onChange={handleInputChange}
                      min="30"
                      max="100"
                      className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                    />
                    {errors.tradingPoolPercent && <p className="text-red-400 text-xs mt-1">{errors.tradingPoolPercent}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Participants Share %
                    </label>
                    <input
                      type="number"
                      name="participantsSharePercent"
                      value={formData.participantsSharePercent}
                      onChange={handleInputChange}
                      min="0"
                      max="70"
                      className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                    />
                    {errors.participantsSharePercent && <p className="text-red-400 text-xs mt-1">{errors.participantsSharePercent}</p>}
                  </div>
                </div>

                <div className="mt-6">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="autoLaunch"
                      checked={formData.autoLaunch}
                      onChange={handleInputChange}
                      className="mr-3 w-5 h-5 text-purple-600 bg-gray-900 border-gray-700 rounded focus:ring-purple-500"
                    />
                    <span className="text-gray-300">Auto-launch when target is reached</span>
                  </label>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mt-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Start Date (Optional)
                    </label>
                    <input
                      type="datetime-local"
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      End Date (Optional)
                    </label>
                    <input
                      type="datetime-local"
                      name="endDate"
                      value={formData.endDate}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Protection Features */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20">
              <h2 className="text-2xl font-semibold text-white mb-6 flex items-center">
                <Shield className="mr-3 text-purple-400" />
                Protection Features
              </h2>
              
              {/* Anti-dump Protection (not for single launch) */}
              {launchType === 'shared' && (
                <div className="mb-6 pb-6 border-b border-gray-700">
                  <label className="flex items-center mb-4">
                    <input
                      type="checkbox"
                      name="antiDumpEnabled"
                      checked={formData.antiDumpEnabled}
                      onChange={handleInputChange}
                      className="mr-3 w-5 h-5 text-purple-600 bg-gray-900 border-gray-700 rounded focus:ring-purple-500"
                    />
                    <span className="text-gray-300 font-medium">Enable Anti-dump Protection</span>
                    <Info className="w-4 h-4 ml-2 text-gray-500" />
                  </label>
                  
                  {formData.antiDumpEnabled && (
                    <div className="ml-8 space-y-4">
                      <div>
                        <label className="flex items-center mb-3">
                          <input
                            type="radio"
                            name="antiDumpType"
                            value="timeRelease"
                            checked={formData.antiDumpType === 'timeRelease'}
                            onChange={handleInputChange}
                            className="mr-3 w-5 h-5 text-purple-600"
                          />
                          <span className="text-gray-300">Time-based Release</span>
                        </label>
                        {formData.antiDumpType === 'timeRelease' && (
                          <div className="ml-8">
                            <label className="block text-sm text-gray-400 mb-2">
                              Release all tokens after (hours)
                            </label>
                            <input
                              type="number"
                              name="antiDumpHours"
                              value={formData.antiDumpHours}
                              onChange={handleInputChange}
                              min="1"
                              className="w-32 px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                            />
                          </div>
                        )}
                      </div>
                      
                      <div>
                        <label className="flex items-center mb-3">
                          <input
                            type="radio"
                            name="antiDumpType"
                            value="gradual"
                            checked={formData.antiDumpType === 'gradual'}
                            onChange={handleInputChange}
                            className="mr-3 w-5 h-5 text-purple-600"
                          />
                          <span className="text-gray-300">Gradual Release</span>
                        </label>
                        {formData.antiDumpType === 'gradual' && (
                          <div className="ml-8 space-y-3">
                            <div>
                              <label className="block text-sm text-gray-400 mb-2">
                                Release % per interval
                              </label>
                              <input
                                type="number"
                                name="antiDumpGradualPercent"
                                value={formData.antiDumpGradualPercent}
                                onChange={handleInputChange}
                                min="1"
                                max="100"
                                className="w-32 px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                              />
                            </div>
                            <div>
                              <label className="block text-sm text-gray-400 mb-2">
                                Interval (hours)
                              </label>
                              <input
                                type="number"
                                name="antiDumpGradualInterval"
                                value={formData.antiDumpGradualInterval}
                                onChange={handleInputChange}
                                min="1"
                                className="w-32 px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Sniper Protection */}
              <div className="mb-6 pb-6 border-b border-gray-700">
                <label className="flex items-center mb-4">
                  <input
                    type="checkbox"
                    name="sniperProtectionEnabled"
                    checked={formData.sniperProtectionEnabled}
                    onChange={handleInputChange}
                    disabled={formData.tradingFeesEnabled}
                    className="mr-3 w-5 h-5 text-purple-600 bg-gray-900 border-gray-700 rounded focus:ring-purple-500 disabled:opacity-50"
                  />
                  <span className={`font-medium ${formData.tradingFeesEnabled ? 'text-gray-500' : 'text-gray-300'}`}>
                    Enable Sniper Protection
                  </span>
                  <Info className="w-4 h-4 ml-2 text-gray-500" />
                </label>
                {formData.tradingFeesEnabled && (
                  <p className="ml-8 text-yellow-400 text-sm">Cannot enable with trading fees</p>
                )}
                
                {formData.sniperProtectionEnabled && (
                  <div className="ml-8 space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">
                          Launch Fee %
                        </label>
                        <input
                          type="number"
                          name="launchFeePercent"
                          value={formData.launchFeePercent}
                          onChange={handleInputChange}
                          min="0"
                          max="99"
                          className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">
                          Duration (minutes)
                        </label>
                        <input
                          type="number"
                          name="sniperDuration"
                          value={formData.sniperDuration}
                          onChange={handleInputChange}
                          min="1"
                          className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">
                        Afterwards Trading Fee %
                      </label>
                      <input
                        type="number"
                        name="afterwardsFee"
                        value={formData.afterwardsFee}
                        onChange={handleInputChange}
                        min="0"
                        max="10"
                        step="0.1"
                        className="w-32 px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                      />
                    </div>
                    
                    <div>
                      <FormSelect
                        label="Fee Destination"
                        name="feeDestination"
                        value={formData.feeDestination}
                        onChange={(value) => handleInputChange({ target: { name: 'feeDestination', value } })}
                        options={[
                          { value: "creator", label: "Creator Wallet" },
                          { value: "burn", label: "Burn Address" },
                          { value: "liquidity", label: "Liquidity Pool" }
                        ]}
                        labelClassName="block text-sm text-gray-400 mb-2"
                        selectClassName="w-full px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none appearance-none"
                      />
                    </div>
                    
                    <div>
                      <label className="flex items-center mb-3">
                        <input
                          type="checkbox"
                          name="refundLaunchFees"
                          checked={formData.refundLaunchFees}
                          onChange={handleInputChange}
                          className="mr-3 w-5 h-5 text-purple-600 bg-gray-900 border-gray-700 rounded focus:ring-purple-500"
                        />
                        <span className="text-gray-300">Refund launch fees to wallets</span>
                      </label>
                      
                      {formData.refundLaunchFees && (
                        <div className="ml-8 space-y-2">
                          <label className="flex items-center">
                            <input
                              type="checkbox"
                              name="refundToPresale"
                              checked={formData.refundToPresale}
                              onChange={handleInputChange}
                              className="mr-3 w-4 h-4 text-purple-600 bg-gray-900 border-gray-700 rounded"
                            />
                            <span className="text-gray-400 text-sm">Pre-sale wallets</span>
                          </label>
                          
                          <label className="flex items-center">
                            <input
                              type="checkbox"
                              name="refundToSpecified"
                              checked={formData.refundToSpecified}
                              onChange={handleInputChange}
                              className="mr-3 w-4 h-4 text-purple-600 bg-gray-900 border-gray-700 rounded"
                            />
                            <span className="text-gray-400 text-sm">Specified wallets</span>
                          </label>
                          
                          {formData.refundToSpecified && (
                            <textarea
                              name="specifiedWallets"
                              value={formData.specifiedWallets}
                              onChange={handleInputChange}
                              placeholder="Enter wallet addresses (one per line)"
                              rows={3}
                              className="w-full mt-2 px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white text-sm focus:border-purple-500 focus:outline-none"
                            />
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Trading Fees */}
              <div>
                <label className="flex items-center mb-4">
                  <input
                    type="checkbox"
                    name="tradingFeesEnabled"
                    checked={formData.tradingFeesEnabled}
                    onChange={handleInputChange}
                    disabled={formData.sniperProtectionEnabled}
                    className="mr-3 w-5 h-5 text-purple-600 bg-gray-900 border-gray-700 rounded focus:ring-purple-500 disabled:opacity-50"
                  />
                  <span className={`font-medium ${formData.sniperProtectionEnabled ? 'text-gray-500' : 'text-gray-300'}`}>
                    Enable Trading Fees
                  </span>
                  <Info className="w-4 h-4 ml-2 text-gray-500" />
                </label>
                {formData.sniperProtectionEnabled && (
                  <p className="ml-8 text-yellow-400 text-sm">Cannot enable with sniper protection</p>
                )}
                
                {formData.tradingFeesEnabled && (
                  <div className="ml-8 grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">
                        Buy Fee %
                      </label>
                      <input
                        type="number"
                        name="buyFeePercent"
                        value={formData.buyFeePercent}
                        onChange={handleInputChange}
                        min="0"
                        max="10"
                        step="0.1"
                        className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">
                        Sell Fee %
                      </label>
                      <input
                        type="number"
                        name="sellFeePercent"
                        value={formData.sellFeePercent}
                        onChange={handleInputChange}
                        min="0"
                        max="10"
                        step="0.1"
                        className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20">
              <h2 className="text-2xl font-semibold text-white mb-6">Social Links (Optional)</h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Website
                  </label>
                  <input
                    type="url"
                    name="website"
                    value={formData.website}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                    placeholder="https://example.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Twitter
                  </label>
                  <input
                    type="text"
                    name="twitter"
                    value={formData.twitter}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                    placeholder="@username"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Discord
                  </label>
                  <input
                    type="url"
                    name="discord"
                    value={formData.discord}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                    placeholder="https://discord.gg/..."
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Telegram
                  </label>
                  <input
                    type="url"
                    name="telegram"
                    value={formData.telegram}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:border-purple-500 focus:outline-none"
                    placeholder="https://t.me/..."
                  />
                </div>
              </div>
            </div>

            {/* Fee Summary */}
            <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 rounded-2xl p-6 border border-purple-500/30">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                <DollarSign className="mr-2 text-green-400" />
                Platform Fee Summary
              </h3>
              <div className="space-y-3 text-gray-300">
                <div>
                  <div className="font-medium mb-2">Launch Costs:</div>
                  <div className="ml-4 text-sm">{calculatePlatformFee()}</div>
                </div>
                <div className="pt-3 border-t border-purple-500/20">
                  <div className="flex justify-between">
                    <span>Trading Fee:</span>
                    <span className="text-white font-medium">0.25% per transaction</span>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span>Protection Features:</span>
                    <span className="text-green-400 font-medium">Free</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center">
              <button
                onClick={handleSubmit}
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-xl text-white font-semibold text-lg transition-all transform hover:scale-105 shadow-lg"
              >
                Launch Token 🚀
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      {showPreview && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800 rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">Confirm Token Launch</h2>
              <button
                onClick={() => setShowPreview(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-4 text-gray-300">
              <div className="bg-gray-900/50 rounded-lg p-4">
                <h3 className="font-semibold text-white mb-2">Token Details</h3>
                <div className="space-y-1 text-sm">
                  <p>Name: {formData.tokenName}</p>
                  <p>Symbol: {formData.tokenSymbol}</p>
                  <p>Supply: {formData.totalSupply}</p>
                  <p>Launch Type: {launchType === 'single' ? 'Single' : 'Shared'}</p>
                  {launchType === 'single' && (
                    <>
                      <p>Creator Buy-in: {formData.creatorBuyIn || '0'} SOL</p>
                      <p>Tokens to LP: {formData.liquidityPoolPercent}%</p>
                      {formData.creatorTokenPercent > 0 && (
                        <p>Tokens to Wallet: {formData.creatorTokenPercent}%</p>
                      )}
                    </>
                  )}
                </div>
              </div>
              
              <div className="bg-gray-900/50 rounded-lg p-4">
                <h3 className="font-semibold text-white mb-2">Estimated Fees</h3>
                <div className="text-sm">{calculatePlatformFee()}</div>
              </div>
              
              <div className="flex gap-4 mt-6">
                <button
                  onClick={() => {
                    alert('Token launched successfully! 🎉');
                    setShowPreview(false);
                  }}
                  className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg text-white font-semibold"
                >
                  Confirm Launch
                </button>
                <button
                  onClick={() => setShowPreview(false)}
                  className="flex-1 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg text-white font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
