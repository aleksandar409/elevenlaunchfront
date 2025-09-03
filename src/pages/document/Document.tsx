import React from 'react';
import BackButton from '../../components/ui/backButton';

export const Document = (): JSX.Element => {
  return (
    <div className="max-w-6xl mx-auto px-2 sm:px-4">
      <BackButton to="/" label="Back to Home" />
      
      {/* Work in Progress Container */}
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">
        {/* Main Icon */}
        <div className="text-6xl md:text-8xl lg:text-[120px] mb-6 md:mb-8 animate-bounce">
          🚧
        </div>
        
        {/* Title */}
        <h1 
          className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black mb-4 md:mb-6 bg-gradient-to-r from-[#00ffcc] via-[#7b3ff2] to-[#ffaa00] bg-clip-text text-transparent"
          style={{ 
            backgroundSize: '200% auto',
            animation: 'gradient-shift 3s ease infinite'
          }}
        >
          Work in Progress
        </h1>
        
        {/* Subtitle */}
        <p className="text-lg md:text-xl lg:text-2xl xl:text-3xl text-gray-400 mb-8 md:mb-10">
          Documentation Coming Soon
        </p>
        
        {/* Description */}
        <p className="text-base md:text-lg text-gray-400 leading-relaxed max-w-2xl mx-auto mb-8 md:mb-12 px-4">
          We're working hard to create comprehensive documentation for LaunchEleven. 
          Our team is crafting detailed guides, tutorials, and API references to help you 
          launch your tokens successfully on Solana.
        </p>

        {/* Progress Bar */}
        <div className="w-full max-w-md md:max-w-lg lg:max-w-xl mx-auto mb-8 md:mb-12">
          <div className="flex justify-between mb-3">
            <span className="text-sm md:text-base text-gray-400">Documentation Progress</span>
            <span className="text-sm md:text-base text-[#00ffcc]">65%</span>
          </div>
          <div className="w-full h-3 md:h-4 bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-[#00ffcc] to-[#7b3ff2] rounded-full relative overflow-hidden"
              style={{ width: '65%' }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse" />
            </div>
          </div>
        </div>

        {/* Features Coming Soon */}
        {/* <div className="bg-white/3 backdrop-blur-xl border border-white/30 rounded-3xl p-6 md:p-8 w-full max-w-4xl mx-auto mb-8 md:mb-12 relative">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00ffcc] to-[#7b3ff2]" />
          
          <h3 className="text-xl md:text-2xl lg:text-3xl text-[#00ffcc] mb-6 md:mb-8 flex items-center justify-center gap-3">
            <span>📚</span>
            What's Coming Soon
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {[
              { icon: '📖', title: 'Getting Started Guide', description: 'Step-by-step tutorials for first-time users' },
              { icon: '🔧', title: 'API Reference', description: 'Complete API documentation with examples' },
              { icon: '🎯', title: 'Best Practices', description: 'Security tips and optimization strategies' },
              { icon: '🚀', title: 'Launch Tutorials', description: 'Detailed guides for different launch types' },
              { icon: '🛡️', title: 'Security Guide', description: 'Comprehensive security recommendations' },
              { icon: '💡', title: 'Troubleshooting', description: 'Common issues and solutions' }
            ].map((feature, index) => (
              <div key={index} className="flex items-center gap-3 md:gap-4 p-4 md:p-5 bg-white/3 border border-white/30 rounded-2xl transition-all duration-300 hover:bg-white/8 hover:-translate-y-1 hover:border-[#00ffcc] group">
                <div className="text-2xl md:text-3xl w-10 md:w-12 text-center flex-shrink-0">
                  {feature.icon}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-white mb-1 md:mb-2 text-sm md:text-base group-hover:text-[#00ffcc] transition-colors">
                    {feature.title}
                  </h4>
                  <p className="text-xs md:text-sm text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div> */}

        {/* Timeline */}
        {/* <div className="w-full max-w-2xl md:max-w-3xl lg:max-w-4xl mx-auto mb-8 md:mb-12">
          <h3 className="text-xl md:text-2xl lg:text-3xl text-[#00ffcc] mb-6 md:mb-8 text-center">
            Development Timeline
          </h3>
          
          <div className="space-y-4 md:space-y-6">
            {[
              { icon: '✅', title: 'Phase 1: Core Structure', description: 'Basic documentation framework and navigation' },
              { icon: '🔄', title: 'Phase 2: Content Creation', description: 'Writing guides, tutorials, and API docs' },
              { icon: '🎨', title: 'Phase 3: Design & Polish', description: 'UI/UX improvements and visual enhancements' },
              { icon: '🚀', title: 'Phase 4: Launch', description: 'Public release and community feedback' }
            ].map((phase, index) => (
              <div key={index} className="flex items-center gap-4 md:gap-6 p-4 md:p-6 bg-white/3 border border-white/30 rounded-2xl transition-all duration-300 hover:bg-white/8 hover:border-[#00ffcc] group">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-[#00ffcc] to-[#7b3ff2] rounded-full flex items-center justify-center text-lg md:text-xl text-[#0a0a0f] font-bold flex-shrink-0">
                  {phase.icon}
                </div>
                <div className="flex-1">
                  <h4 className="text-[#00ffcc] mb-2 text-base md:text-lg font-semibold group-hover:text-white transition-colors">
                    {phase.title}
                  </h4>
                  <p className="text-gray-400 text-sm md:text-base">
                    {phase.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div> */}

        {/* Notification */}
        <div className="bg-gradient-to-r from-[#00bcd4] to-[#00ffcc] text-[#0a0a0f] p-4 md:p-6 rounded-2xl max-w-lg mx-auto text-center font-semibold">
          <div className="flex items-center justify-center gap-2 md:gap-3">
            <span className="text-lg md:text-xl">🔔</span>
            <span className="text-sm md:text-base">
              Get notified when documentation is ready! Follow us on Twitter @LaunchEleven
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Document;
