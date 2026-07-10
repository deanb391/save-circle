'use client';

import React, { useState } from 'react';

export default function Onboarding({ onComplete }: { onComplete?: () => void }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const handleSkip = () => {
    setCurrentSlide(slides.length - 1);
  };

  // Mock function for the final action
  const handleGetStarted = () => {
    if (onComplete) onComplete();
  };

  return (
    <div className="min-h-screen w-full bg-gray-50 flex items-center justify-center font-sans">
      {/* Responsive Container:
        Mobile: Full height, full width.
        Desktop: Centered card, rounded corners, max-width, shadow.
      */}
      <div className="w-full h-screen sm:h-auto sm:max-w-4xl sm:min-h-[600px] bg-white sm:rounded-3xl sm:shadow-xl sm:border sm:border-gray-100 flex flex-col sm:flex-row overflow-hidden relative transition-all duration-500">
        
        {/* Skip button for mobile (absolute top right). Hidden on desktop as we'll integrate it into the content side */}
        {currentSlide < 2 && (
          <button 
            onClick={handleSkip}
            className="absolute top-6 right-6 z-20 text-sm font-semibold text-gray-500 hover:text-gray-800 sm:hidden"
          >
            Skip
          </button>
        )}

        {/* Left Side / Top Side: Visuals */}
        <div className="relative w-full h-[55%] sm:h-auto sm:w-1/2 bg-gradient-to-br from-gray-50 to-[#fdfbf6] flex items-center justify-center overflow-hidden p-8">
          {/* Subtle background glow effect */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#D2A346] opacity-10 rounded-full blur-3xl mix-blend-multiply" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-400 opacity-10 rounded-full blur-3xl mix-blend-multiply" />
          
          <div className="relative z-10 w-full max-w-sm">
            {slides[currentSlide].visual}
          </div>
        </div>

        {/* Right Side / Bottom Side: Content & Controls */}
        <div className="w-full h-[45%] sm:h-auto sm:w-1/2 flex flex-col justify-between p-8 sm:p-12 relative">
          
          {/* Desktop Skip Button */}
          <div className="hidden sm:flex justify-end w-full h-8">
            {currentSlide < 2 && (
              <button onClick={handleSkip} className="text-sm font-semibold text-gray-400 hover:text-gray-800 transition-colors">
                Skip
              </button>
            )}
          </div>

          {/* Text Content */}
          <div className="flex-1 flex flex-col justify-center text-center sm:text-left mt-4 sm:mt-0">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 tracking-tight">
              {slides[currentSlide].title}
            </h2>
            <p className="text-gray-500 text-sm sm:text-base leading-relaxed max-w-xs mx-auto sm:mx-0">
              {slides[currentSlide].description}
            </p>
          </div>

          {/* Bottom Controls (Dots & Buttons) */}
          <div className="w-full mt-auto pt-6 flex flex-col items-center sm:items-start gap-6">
            
            {/* Pagination Dots */}
            <div className="flex space-x-2">
              {slides.map((_, index) => (
                <div
                  key={index}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    currentSlide === index ? 'w-6 bg-[#D2A346]' : 'w-1.5 bg-gray-200'
                  }`}
                />
              ))}
            </div>

            {/* Action Buttons */}
            <div className="w-full flex items-center justify-between sm:justify-start gap-4">
              {/* Mobile-only bottom left skip (for Slide 1 exact match) */}
              {currentSlide === 0 && (
                <button 
                  onClick={handleSkip}
                  className="text-xs font-bold tracking-widest text-gray-400 uppercase sm:hidden"
                >
                  Skip
                </button>
              )}

              {currentSlide === 0 ? (
                <div className="hidden sm:block w-full" /> /* Spacer for alignment */
              ) : currentSlide === 1 ? (
                <button
                  onClick={handleNext}
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#D2A346] hover:bg-[#c2953e] text-white font-medium rounded-2xl transition-all shadow-lg shadow-[#D2A346]/20 flex items-center justify-center gap-2"
                >
                  Next
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </button>
              ) : (
                <button
                  onClick={handleGetStarted}
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#D2A346] hover:bg-[#c2953e] text-white font-medium rounded-2xl transition-all shadow-lg shadow-[#D2A346]/20 flex items-center justify-center gap-2"
                >
                  Get Started
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </button>
              )}
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}

// --- Data & Placeholder Visuals ---

const slides = [
  {
    id: 1,
    title: "Stay Accountable",
    description: "Track contributions and encourage one another to stay consistent.",
    visual: (
      <div className="w-full aspect-square flex flex-col items-center justify-center gap-4 relative">
        {/* Floating Card 1 */}
        <div className="w-[85%] bg-white rounded-2xl p-4 shadow-xl shadow-gray-200/50 border border-gray-50 transform -rotate-2">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] font-bold text-gray-500 tracking-wider">CIRCLE PROGRESS</span>
            <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-full flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> On Track
            </span>
          </div>
          <div className="flex justify-between items-end mb-1">
            <span className="text-xs font-semibold text-gray-800">Weekly Goal</span>
            <span className="text-xs font-bold text-gray-900">₦150k / <span className="text-gray-400">₦200k</span></span>
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="w-3/4 h-full bg-[#8b6f26] rounded-full"></div>
          </div>
        </div>

        {/* Floating Card 2 */}
        <div className="w-[85%] bg-white rounded-2xl p-4 shadow-xl shadow-gray-200/50 border border-gray-50 transform translate-x-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#D2A346]/20 flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D2A346" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
            </div>
            <div>
              <p className="text-[10px] text-gray-500 font-medium">Reminder</p>
              <p className="text-xs font-bold text-gray-800">Contribution due tomorrow</p>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Save Together",
    description: "Save with friends, family, and communities towards shared goals.",
    visual: (
      <div className="w-full aspect-square bg-white rounded-[2rem] shadow-xl shadow-emerald-900/5 border border-gray-50 flex items-center justify-center p-6 relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, gray 1px, transparent 0)', backgroundSize: '16px 16px' }}></div>
        
        {/* Central Graphic */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-24 h-24 bg-gradient-to-br from-[#f8e7b9] to-[#D2A346] rounded-full shadow-inner flex items-center justify-center border-4 border-white outline outline-4 outline-gray-50 mb-4">
            <span className="text-4xl font-bold text-white drop-shadow-md">₦</span>
          </div>
          <h3 className="text-xl font-bold text-slate-800">SAVE TOGETHER</h3>
          <p className="text-[8px] text-slate-400 mt-1 uppercase tracking-widest text-center">Community Savings Made Simple,<br/>Trustworthy, & Rewarding</p>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Reach Goals Faster",
    description: "Turn big financial goals into achievable milestones through collective saving.",
    visual: (
      <div className="w-full aspect-square bg-white rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-50 flex items-center justify-center p-6 relative overflow-hidden">
        
        {/* Confetti / Celebration Abstract Elements */}
        <div className="absolute top-8 left-8 w-3 h-3 bg-blue-400 rounded-sm rotate-12"></div>
        <div className="absolute top-12 right-12 w-2 h-2 bg-[#D2A346] rounded-full"></div>
        <div className="absolute bottom-16 left-12 w-2 h-2 bg-emerald-400 rounded-full"></div>
        <div className="absolute top-1/2 right-8 w-3 h-3 bg-purple-400 rounded-sm -rotate-12"></div>

        <div className="relative z-10 flex flex-col items-center w-full text-center mt-8">
          {/* Abstract Target / Goal */}
          <div className="w-20 h-20 rounded-full border-[6px] border-[#D2A346]/20 flex items-center justify-center mb-6">
            <div className="w-12 h-12 rounded-full border-[4px] border-[#D2A346]/50 flex items-center justify-center">
              <div className="w-6 h-6 rounded-full bg-[#D2A346]"></div>
            </div>
          </div>
          
          <h3 className="text-sm font-bold text-indigo-900 tracking-wide uppercase mb-1">Congratulations, [User Name]!</h3>
          <p className="text-[10px] font-medium text-gray-500 uppercase tracking-wider">Your Ajo Cycle is Complete!</p>
        </div>
      </div>
    ),
  }
];
