import React from "react";
import Button from "../../components/ui/button";
import { Header } from "../../components/Header";

export const About = (): JSX.Element => {
  
  return (
    <div className="min-h-screen bg-bg-dark text-text-primary font-['Inter',-apple-system,BlinkMacSystemFont,'Segoe_UI',sans-serif] overflow-x-hidden relative">
      {/* Animated Background */}
      <div className="fixed inset-0 z-[-2]">
        <div className="absolute inset-0 bg-radial-purple"></div>
        <div className="absolute inset-0 bg-radial-cyan"></div>
        <div className="absolute inset-0 bg-radial-red"></div>
      </div>
      
      {/* Grid Background */}
      <div className="fixed inset-0 z-[-1] bg-grid-pattern bg-grid animate-gradient-shift"></div>
      
      {/* Floating Particles */}
      <div className="fixed top-[20%] left-[10%] w-1 h-1 bg-primary-glow rounded-full opacity-40 animate-float pointer-events-none"></div>
      <div className="fixed top-[40%] right-[20%] w-1.5 h-1.5 bg-primary-glow rounded-full opacity-40 animate-float pointer-events-none" style={{ animationDelay: '1s' }}></div>
      <div className="fixed top-[60%] left-[30%] w-0.5 h-0.5 bg-primary-glow rounded-full opacity-40 animate-float pointer-events-none" style={{ animationDelay: '2s' }}></div>
      <div className="fixed top-[80%] right-[10%] w-1.5 h-1.5 bg-primary-glow rounded-full opacity-40 animate-float pointer-events-none" style={{ animationDelay: '3s' }}></div>
      <div className="fixed top-[10%] right-[40%] w-1 h-1 bg-primary-glow rounded-full opacity-40 animate-float pointer-events-none" style={{ animationDelay: '4s' }}></div>

      <Header />
      <div className="py-8 mx-auto px-2 sm:px-5 max-w-7xl justify-self-center">
        {/* Hero Section */}
        <div className="text-center mb-16 relative">
          <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-radial-gradient transform -translate-x-1/2 -translate-y-1/2 filter blur-[80px] opacity-30 animate-pulse-glow"></div>
          
          <h1 className="text-5xl font-bold mb-4 bg-glow-gradient bg-clip-text text-transparent animate-gradient-shift bg-[length:200%_auto] relative z-10">
            About LaunchEleven
          </h1>
          <p className="text-xl text-text-secondary mb-8 relative z-10">
            Pioneering the future of decentralized token launches on Solana
          </p>
        </div>

        {/* Mission Section */}
        <div className="bg-glass-bg backdrop-blur-[20px] border border-glass-border rounded-3xl p-10 mb-8 relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,255,204,0.2)] hover:border-border-glow">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-glow to-secondary-glow transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></div>
          
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-4">
            <span>🎯</span>
            Our Mission
          </h2>
          
          <div className="text-text-secondary leading-relaxed mb-8">
            <p className="mb-6">
              LaunchEleven is revolutionizing the token launch ecosystem on Solana by providing <strong className="text-primary-glow">fair, secure, and accessible</strong> launchpad services for projects of all sizes. We believe that innovative ideas should have the opportunity to flourish, regardless of their origin or initial funding.
            </p>
            <p>
              Our platform combines cutting-edge DeFi technology with user-friendly interfaces to create an environment where <strong className="text-primary-glow">creators can launch with confidence</strong> and <strong className="text-primary-glow">investors can participate with trust</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🚀",
                title: "Democratize Access",
                description: "Making token launches accessible to everyone, from individual creators to enterprise projects, with the lowest fees in the ecosystem."
              },
              {
                icon: "🛡️",
                title: "Ensure Security",
                description: "Implementing robust security measures and smart contract protection to safeguard both creators and investors throughout the launch process."
              },
              {
                icon: "🌐",
                title: "Foster Innovation",
                description: "Supporting groundbreaking projects and fostering a thriving ecosystem where innovation can emerge and scale effectively."
              }
            ].map((mission, index) => (
              <div key={index} className="bg-white/5 border border-glass-border rounded-2xl p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-primary-glow hover:bg-primary-glow/10 group">
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary-glow/20 to-secondary-glow/20 rounded-2xl flex items-center justify-center text-4xl relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-glow/10 to-secondary-glow/10 transform -translate-y-full transition-transform duration-500 group-hover:translate-y-0"></div>
                  <span className="relative z-10">{mission.icon}</span>
                </div>
                <h3 className="text-xl font-bold mb-4">{mission.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{mission.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* What Sets Us Apart */}
        <div className="bg-glass-bg backdrop-blur-[20px] border border-glass-border rounded-3xl p-10 mb-8 relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,255,204,0.2)] hover:border-border-glow">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-glow to-secondary-glow transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></div>
          
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-4">
            <span>⭐</span>
            What Sets Us Apart
          </h2>
          
          <div className="text-text-secondary leading-relaxed mb-8">
            <p>
              LaunchEleven distinguishes itself in the crowded launchpad space through our commitment to <strong className="text-primary-glow">ultra-low fees, advanced security features, and community-first approach</strong>. We've built our platform from the ground up to address the most pressing challenges facing token launches today.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: "💰",
                title: "Ultra-Low Fees",
                description: "At just 0.005 SOL (~$1) for single launches, we offer the most competitive pricing in the Solana ecosystem."
              },
              {
                icon: "🔒",
                title: "Advanced Protection",
                description: "Built-in anti-dump and sniper protection mechanisms ensure fair launches for all participants."
              },
              {
                icon: "⚡",
                title: "Instant Integration",
                description: "Automatic listings on major DEXs including Jupiter, Raydium, and real-time tracking on DexScreener."
              },
              {
                icon: "🤝",
                title: "Community-Driven",
                description: "Our shared launch model enables community funding with transparent escrow protection."
              },
              {
                icon: "🔧",
                title: "Flexible Options",
                description: "Choose between single or shared launches, with customizable liquidity, vesting, and fee structures."
              },
              {
                icon: "📊",
                title: "Full Transparency",
                description: "Complete visibility into tokenomics, security features, and project metrics through our trust meter system."
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white/5 border border-glass-border rounded-2xl p-6 transition-all duration-300 hover:bg-white/8 hover:border-primary-glow group">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-glow/20 to-secondary-glow/20 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-glow/10 to-secondary-glow/10 transform -translate-y-full transition-transform duration-500 group-hover:translate-y-0"></div>
                    <span className="relative z-10">{feature.icon}</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-2">{feature.title}</h4>
                    <p className="text-text-secondary text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Section */}
        <div className="bg-glass-bg backdrop-blur-[20px] border border-glass-border rounded-3xl p-10 mb-8 relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,255,204,0.2)] hover:border-border-glow">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-glow to-secondary-glow transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></div>
          
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-4">
            <span>⚙️</span>
            Our Technology
          </h2>
          
          <div className="text-text-secondary leading-relaxed">
            <p className="mb-6">
              Built on <strong className="text-primary-glow">Solana's high-performance blockchain</strong>, LaunchEleven leverages cutting-edge smart contract technology to provide secure, scalable, and cost-effective token launches.
            </p>
            <p className="mb-6">
              Our platform features <strong className="text-primary-glow">automated market maker integration</strong>, <strong className="text-primary-glow">time-locked token releases</strong>, and <strong className="text-primary-glow">customizable bonding curves</strong> that give creators unprecedented control over their token economics while protecting investors from common risks.
            </p>
            <p>
              Every launch is backed by our <strong className="text-primary-glow">proprietary trust meter system</strong> that evaluates projects based on over 20 security and transparency metrics, helping investors make informed decisions.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-br from-primary-glow/10 to-secondary-glow/10 border border-primary-glow rounded-3xl p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-glow/10 to-transparent animate-data-stream"></div>
          
          <h2 className="text-3xl font-bold mb-6 relative z-10">Ready to Launch?</h2>
          <p className="text-xl text-text-secondary mb-8 relative z-10">
            Join the revolution in decentralized token launches. Create your token today and experience the future of DeFi.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <a href="/create">
              <Button className="px-10 py-4 text-lg bg-gradient-to-r from-primary-glow to-secondary-glow text-bg-dark font-bold hover:shadow-[0_10px_30px_rgba(0,255,204,0.4)] transition-all duration-300 hover:-translate-y-1">
                🚀 Create Token
              </Button>
            </a>
            <a href="/board">
              <Button variant="secondary" className="px-10 py-4 text-lg border-2 border-primary-glow text-primary-glow hover:bg-primary-glow/10 hover:shadow-[0_0_30px_rgba(0,255,204,0.3)] transition-all duration-300 hover:-translate-y-1">
                🔍 Explore Tokens
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
