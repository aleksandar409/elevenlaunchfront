import React from "react";
import BackButton from "../../components/ui/backButton";
import { Link } from "react-router-dom";


export const About = (): JSX.Element => {
  
  return (
    <div className="max-w-6xl mx-auto px-2 sm:px-4">
      <BackButton />
      
      {/* Page Header */}
      <div className="text-center mb-12 md:mb-16 py-6 md:py-10 relative">
        <div 
          className="absolute top-1/2 left-1/2 w-64 md:w-96 h-64 md:h-96 bg-gradient-radial from-cyan-400/10 to-transparent transform -translate-x-1/2 -translate-y-1/2 blur-3xl"
          style={{ animation: 'pulse-glow 4s ease-in-out infinite' }}
        />
        
        <h1 
          className="text-3xl md:text-4xl lg:text-5xl font-black mb-4 bg-gradient-to-r from-[#00ffcc] via-[#7b3ff2] to-[#ff3366] bg-clip-text text-transparent relative z-10 px-4"
          style={{ 
            backgroundSize: '200% auto',
            animation: 'gradient-shift 3s ease infinite'
          }}
        >
          About LaunchEleven
        </h1>
        <p className="text-base md:text-lg text-gray-400 relative z-10 px-4">
          Pioneering the future of decentralized token launches on Solana
        </p>
      </div>

      {/* Mission Section */}
      <div className="bg-white/3 backdrop-blur-xl border border-white/30 rounded-3xl p-6 md:p-10 mb-6 md:mb-8 relative overflow-hidden group hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-400/20 hover:border-cyan-400/30 transition-all duration-300">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00ffcc] to-[#7b3ff2] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
        
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 md:mb-5 flex items-center gap-3 md:gap-4">
          <span>🎯</span>
          Our Mission
        </h2>
        
        <div className="text-gray-300 mb-6 md:mb-8 space-y-4 md:space-y-5 leading-relaxed text-sm md:text-base">
          <p>
            LaunchEleven is revolutionizing the token launch ecosystem on Solana by providing <strong className="text-[#00ffcc]">fair, secure, and accessible</strong> launchpad services for projects of all sizes. We believe that innovative ideas should have the opportunity to flourish, regardless of their origin or initial funding.
          </p>
          <p>
            Our platform combines cutting-edge DeFi technology with user-friendly interfaces to create an environment where <strong className="text-[#00ffcc]">creators can launch with confidence</strong> and <strong className="text-[#00ffcc]">investors can participate with trust</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {[
            {
              icon: '🚀',
              title: 'Democratize Access',
              description: 'Making token launches accessible to everyone, from individual creators to enterprise projects, with the lowest fees in the ecosystem.'
            },
            {
              icon: '🛡️',
              title: 'Ensure Security',
              description: 'Implementing robust security measures and smart contract protection to safeguard both creators and investors throughout the launch process.'
            },
            {
              icon: '🌐',
              title: 'Foster Innovation',
              description: 'Supporting groundbreaking projects and fostering a thriving ecosystem where innovation can emerge and scale effectively.'
            }
          ].map((item, index) => (
            <div key={index} className="bg-white/3 border border-white/30 rounded-2xl p-6 md:p-8 text-center transition-all duration-300 hover:-translate-y-3 hover:border-[#00ffcc] hover:shadow-2xl hover:shadow-cyan-400/20 group">
              <div className="relative w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 md:mb-5 bg-gradient-to-br from-cyan-400/20 to-purple-400/20 rounded-2xl flex items-center justify-center text-3xl md:text-4xl">
                <div className="absolute -inset-2 bg-gradient-to-br from-cyan-400/20 to-purple-400/20 rounded-2xl blur-lg opacity-50 -z-10" />
                {item.icon}
              </div>
              <h3 className="text-lg md:text-xl font-bold text-white mb-3 md:mb-4">{item.title}</h3>
              <p className="text-xs md:text-sm text-gray-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* What Sets Us Apart */}
      <div className="bg-white/3 backdrop-blur-xl border border-white/30 rounded-3xl p-6 md:p-10 mb-6 md:mb-8 relative overflow-hidden group hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-400/20 hover:border-cyan-400/30 transition-all duration-300">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00ffcc] to-[#7b3ff2] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
        
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 md:mb-5 flex items-center gap-3 md:gap-4">
          <span>⭐</span>
          What Sets Us Apart
        </h2>
        
        <div className="text-gray-300 mb-6 md:mb-8 leading-relaxed text-sm md:text-base">
          <p>
            LaunchEleven distinguishes itself in the crowded launchpad space through our commitment to <strong className="text-[#00ffcc]">ultra-low fees, advanced security features, and community-first approach</strong>. We've built our platform from the ground up to address the most pressing challenges facing token launches today.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {[
            {
              icon: '💰',
              title: 'Ultra-Low Fees',
              description: 'At just 0.005 SOL (~$1) for single launches, we offer the most competitive pricing in the Solana ecosystem.'
            },
            {
              icon: '🔒',
              title: 'Advanced Protection',
              description: 'Built-in anti-dump and sniper protection mechanisms ensure fair launches for all participants.'
            },
            {
              icon: '⚡',
              title: 'Instant Integration',
              description: 'Automatic listings on major DEXs including Jupiter, Raydium, and real-time tracking on DexScreener.'
            },
            {
              icon: '🤝',
              title: 'Community-Driven',
              description: 'Our shared launch model enables community funding with transparent escrow protection.'
            },
            {
              icon: '🔧',
              title: 'Flexible Options',
              description: 'Choose between single or shared launches, with customizable liquidity, vesting, and fee structures.'
            },
            {
              icon: '📊',
              title: 'Full Transparency',
              description: 'Complete visibility into tokenomics, security features, and project metrics through our trust meter system.'
            }
          ].map((value, index) => (
            <div key={index} className="flex gap-4 p-5 bg-white/3 border border-white/30 rounded-xl transition-all duration-300 hover:bg-white/5 hover:border-[#00ffcc]">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-400/20 to-purple-400/20 rounded-lg flex items-center justify-center text-xl flex-shrink-0">
                {value.icon}
              </div>
              <div>
                <h4 className="text-white text-base font-semibold mb-2">{value.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Technology Section */}
      <div className="bg-white/3 backdrop-blur-xl border border-white/30 rounded-3xl p-10 mb-8 relative overflow-hidden group hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-400/20 hover:border-cyan-400/30 transition-all duration-300">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00ffcc] to-[#7b3ff2] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
        
        <h2 className="text-3xl font-bold text-white mb-5 flex items-center gap-4">
          <span>⚙️</span>
          Our Technology
        </h2>
        
        <div className="text-gray-300 leading-relaxed space-y-5">
          <p>
            Built on <strong className="text-[#00ffcc]">Solana's high-performance blockchain</strong>, LaunchEleven leverages cutting-edge smart contract technology to provide secure, scalable, and cost-effective token launches.
          </p>
          <p>
            Our platform features <strong className="text-[#00ffcc]">automated market maker integration</strong>, <strong className="text-[#00ffcc]">time-locked token releases</strong>, and <strong className="text-[#00ffcc]">customizable bonding curves</strong> that give creators unprecedented control over their token economics while protecting investors from common risks.
          </p>
          <p>
            Every launch is backed by our <strong className="text-[#00ffcc]">proprietary trust meter system</strong> that evaluates projects based on over 20 security and transparency metrics, helping investors make informed decisions.
          </p>
        </div>
      </div>

      {/* CTA Section */}
      {/* <div className="text-center py-16 px-10 bg-gradient-to-r from-cyan-400/10 to-purple-400/10 border border-[#00ffcc] rounded-3xl relative overflow-hidden">
        <div 
          className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent"
          style={{ animation: 'data-stream 8s linear infinite' }}
        />
        
        <h2 className="text-3xl font-bold text-white mb-5 relative z-10">
          Ready to Launch Your Token?
        </h2>
        <p className="text-lg text-gray-400 mb-8 relative z-10">
          Join thousands of creators who trust LaunchEleven for their token launches
        </p>
        
        <Link to="/create">
          <button className="px-12 py-4 bg-gradient-to-r from-[#00ffcc] to-[#7b3ff2] rounded-2xl text-[#0a0a0f] text-lg font-bold transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-cyan-400/40 relative overflow-hidden group z-10">
            <div className="absolute top-1/2 left-1/2 w-0 h-0 bg-white/30 rounded-full transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500 group-hover:w-96 group-hover:h-96" />
            <span className="relative z-10">Get Started Now</span>
          </button>
        </Link>
      </div> */}
    </div>
  );
};
