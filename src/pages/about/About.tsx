import React from "react";
import Button from "../../components/ui/button";
import { Header } from "../../components/Header";

export const About = (): JSX.Element => {
  
  return (
    <div className="min-h-screen bg-main-gradient text-white font-inter">
      <Header />
      <div className="py-8 mx-auto px-2 sm:px-5 max-w-7xl justify-self-center">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 bg-primary-gradient bg-clip-text text-transparent">
            About LaunchEleven
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Revolutionizing token launches on Solana with fairness, transparency, and community-first approach.
          </p>
        </div>

        {/* Time-Based Protection Showcase */}
        <div className="border-2 border-warning-500 rounded-3xl p-12 my-12 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, rgba(255, 193, 7, 0.15), rgba(255, 99, 71, 0.15))' }}>
          <div className="absolute inset-0 bg-gradient-to-br from-warning-500/10 via-transparent to-error-500/10 pointer-events-none"></div>
          
          <h2 className="text-center text-4xl font-bold mb-4 bg-warning-gradient bg-clip-text text-transparent">
            🔒 Time-Based Protection
          </h2>
          <p className="text-center text-xl text-warning-500 mb-8 font-semibold">
            Industry-Leading Anti-Dump Technology Using Proven Solana Smart Contracts
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 my-8">
            {[
              {
                icon: "⏰",
                title: "Gradual Token Release",
                description: "Tokens are held in smart contract escrow and released gradually over your chosen timeframe. Choose from 24-hour to custom multi-week schedules."
              },
              {
                icon: "🛡️",
                title: "Transfer Penalties",
                description: "Token-2022 transfer hooks apply 2% penalties on early transfers, naturally discouraging dump attempts while preserving legitimate trading."
              },
              {
                icon: "🔐",
                title: "Pre-Transfer Staking",
                description: "Optional requirement for participants to stake tokens in smart contract before transfers, adding an extra layer of commitment and protection."
              },
              {
                icon: "⚡",
                title: "Battle-Tested Technology",
                description: "Built on established Solana patterns including escrow contracts, Token-2022 extensions, and proven staking mechanisms used across DeFi."
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white/8 border border-warning-500/30 rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-warning-500 hover:bg-warning-500/10">
                <span className="block text-4xl mb-4">{feature.icon}</span>
                <h4 className="text-warning-500 text-lg mb-3 font-bold">{feature.title}</h4>
                <p className="text-gray-200 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-white/10 rounded-2xl p-8 mt-8 text-center">
            <h3 className="text-warning-500 text-xl mb-4">🎯 Why Time-Based Protection Matters</h3>
            <p className="text-gray-200 leading-relaxed mb-4">
              Traditional token launches suffer from immediate dumps where early buyers sell instantly, crushing prices and destroying community trust. 
            </p>
            <p className="text-gray-200 leading-relaxed">
              <strong>LaunchEleven's Time-Based Protection</strong> creates breathing room for organic price discovery, community building, and sustainable growth by technically preventing mass sell-offs through proven smart contract mechanisms.
            </p>
          </div>
        </div>

        {/* Why Choose LaunchEleven */}
        <div className="bg-white/5 rounded-3xl p-8 mb-12">
          <h2 className="text-primary-500 text-3xl mb-8 text-center font-bold">Why Choose LaunchEleven?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                emoji: "💰",
                title: "Ultra-Low Creation Fees",
                description: "Single launches cost just 0.005 SOL (~$1). Shared launches are completely free to create, with only 0.5% fee on successful funding."
              },
              {
                emoji: "🚀",
                title: "Community-Boosted Liquidity",
                description: "Our Shared Launch model pools community funds with escrow-based protection using proven Solana smart contract mechanisms."
              },
              {
                emoji: "📊",
                title: "Instant Major Listings",
                description: "Your token automatically appears on DexScreener, Birdeye, CoinGecko, Jupiter, DEXTools, and Raydium immediately after launch."
              }
            ].map((benefit, index) => (
              <div key={index} className="bg-white/5 p-8 rounded-2xl text-center">
                <div className="text-5xl mb-4">{benefit.emoji}</div>
                <h3 className="text-primary-500 text-xl mb-4 font-bold">{benefit.title}</h3>
                <p className="text-gray-300 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-primary-500/10 border border-primary-500 rounded-2xl p-8 mt-8 text-center">
            <h3 className="text-primary-500 text-xl mb-4 font-bold">🏆 LaunchEleven vs. Competitors</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              <strong>Other Platforms:</strong> $50-200+ platform fees + listing fees<br />
              <strong>LaunchEleven:</strong> 0.005 SOL (~$1) single / FREE shared
            </p>
            <p className="text-gray-300 leading-relaxed">
              Other platforms offer limited liquidity and manual listings.<br />
              LaunchEleven provides community-boosted liquidity with instant listings on all major platforms.
            </p>
          </div>
        </div>

        <div className="text-center mt-12">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/create">
              <Button>
                Start Creating Your Token
              </Button>
            </a>
            <a href="/board">
              <Button variant="secondary">
                Explore Tokens
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
