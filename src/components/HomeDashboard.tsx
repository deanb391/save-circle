'use client';

import React from 'react';

export default function HomeDashboard({ 
  onCreateNew,
  onNavigateToProfile,
  onNavigateToActivity,
  onNavigateToCircle
}: { 
  onCreateNew?: () => void,
  onNavigateToProfile?: () => void,
  onNavigateToActivity?: () => void,
  onNavigateToCircle?: () => void
}) {
  return (
    <div className="min-h-screen w-full bg-gray-50 flex items-center justify-center font-sans">
      {/* 
        App Container 
        Mobile: Full width, full height.
        Desktop: Constrained width, rounded corners, drop shadow.
      */}
      <div className="relative w-full h-screen sm:h-[850px] sm:max-w-[400px] bg-[#FDFDFD] sm:rounded-[2.5rem] sm:shadow-2xl sm:border sm:border-gray-100 flex flex-col overflow-hidden">
        
        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto pb-28 pt-8 px-6 no-scrollbar" style={{ scrollbarWidth: 'none' }}>
          
          {/* Header Section */}
          <header className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              {/* User Avatar Placeholder */}
              <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden border border-gray-100 shadow-sm">
                <img 
                  src="https://i.pravatar.cc/150?img=11" 
                  alt="User Avatar" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h1 className="text-gray-800 font-bold text-sm sm:text-base">
                Good Morning, Dean <span className="text-lg">👋</span>
              </h1>
            </div>
            {/* Notification Icon */}
            <button 
              onClick={() => { if(onNavigateToActivity) onNavigateToActivity(); }}
              className="relative p-2 text-[#D2A346] hover:bg-gray-50 rounded-full transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
              </svg>
              {/* Red Dot Unread Indicator */}
              <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
          </header>

          {/* Main Balance Card */}
          <section className="bg-[#2C2C2E] rounded-3xl p-6 shadow-xl shadow-black/10 mb-8 relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-[#E5D3B3] text-[10px] font-bold tracking-widest uppercase mb-1">Total Amount Saved</p>
              <h2 className="text-white text-4xl font-extrabold tracking-tight mb-4">₦1,250,000</h2>
              
              {/* Active Circles Pill */}
              <div className="inline-flex items-center gap-2 bg-[#3A3A3C] px-3 py-1.5 rounded-full mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span className="text-gray-200 text-xs font-semibold">4 Active Circles</span>
              </div>

              <hr className="border-[#3A3A3C] mb-4" />

              {/* Sub-card: Upcoming Contribution */}
              <div className="bg-[#3A3A3C]/50 rounded-2xl p-4 flex items-center gap-4 border border-[#4A4A4C]/50">
                <div className="w-10 h-10 rounded-xl bg-[#D2A346]/20 flex items-center justify-center text-[#D2A346]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                  </svg>
                </div>
                <div>
                  <p className="text-gray-300 text-xs font-medium">Upcoming Contribution</p>
                  <p className="text-white text-sm font-bold">₦50,000 on June 30</p>
                </div>
              </div>
            </div>
          </section>

          {/* Active Circles Section */}
          <section>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-900">Active Circles</h3>
              <button className="text-[#D2A346] text-xs font-bold hover:text-[#b88c3a] transition-colors">
                View All
              </button>
            </div>

            <div className="flex flex-col gap-4">
              {/* Circle Item 1: iPhone Fund */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col relative overflow-hidden">
                {/* Left Border Accent */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#D2A346]"></div>
                
                <div className="flex justify-between items-start mb-4 pl-2">
                  <div className="flex gap-3 items-center">
                    <div className="w-10 h-10 rounded-full border border-[#D2A346]/30 bg-[#FDFBF6] flex items-center justify-center text-[#D2A346]">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">iPhone Fund</h4>
                      <p className="text-[11px] text-gray-500 font-medium">Group Goal</p>
                    </div>
                  </div>
                  {/* Timer Pill */}
                  <div className="bg-emerald-50 text-emerald-600 px-2.5 py-1 rounded-full flex items-center gap-1.5 border border-emerald-100">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                    <span className="text-[10px] font-bold">Next: 3 days</span>
                  </div>
                </div>

                <div className="pl-2">
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-lg font-bold text-gray-900">₦120,000</span>
                    <span className="text-xs font-bold text-gray-400">/ ₦400,000</span>
                  </div>
                  {/* Progress Bar */}
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-4">
                    <div className="w-[30%] h-full bg-[#D2A346] rounded-full"></div>
                  </div>

                  <div className="flex justify-between items-center">
                    {/* Member Avatars */}
                    <div className="flex -space-x-2">
                      <img className="w-6 h-6 rounded-full border-2 border-white object-cover" src="https://i.pravatar.cc/150?img=32" alt="Member" />
                      <img className="w-6 h-6 rounded-full border-2 border-white object-cover" src="https://i.pravatar.cc/150?img=12" alt="Member" />
                      <img className="w-6 h-6 rounded-full border-2 border-white object-cover" src="https://i.pravatar.cc/150?img=47" alt="Member" />
                      <div className="w-6 h-6 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-[8px] font-bold text-gray-600">+2</div>
                    </div>
                    
                    <button 
                      onClick={() => { if(onNavigateToCircle) onNavigateToCircle(); }}
                      className="bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 text-xs font-bold py-1.5 px-4 rounded-xl transition-colors"
                    >
                      Contribute
                    </button>
                  </div>
                </div>
              </div>

              {/* Circle Item 2: Final Year Project Fund */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col relative overflow-hidden">
                {/* Left Border Accent */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#4A5568]"></div>
                
                <div className="flex justify-between items-start mb-4 pl-2">
                  <div className="flex gap-3 items-center">
                    <div className="w-10 h-10 rounded-full border border-gray-200 bg-gray-50 flex items-center justify-center text-[#4A5568]">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">Final Year Project Fund</h4>
                      <p className="text-[11px] text-gray-500 font-medium">Personal Goal</p>
                    </div>
                  </div>
                </div>

                <div className="pl-2">
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-lg font-bold text-gray-900">₦45,000</span>
                    <span className="text-xs font-bold text-gray-400">/ ₦100,000</span>
                  </div>
                  {/* Progress Bar */}
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-4">
                    <div className="w-[45%] h-full bg-[#4A5568] rounded-full"></div>
                  </div>

                  <div className="flex justify-end items-center">
                    <button 
                      onClick={() => { if(onNavigateToCircle) onNavigateToCircle(); }}
                      className="bg-white border border-gray-200 text-gray-700 text-xs font-bold py-1.5 px-4 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

        </div>

        {/* Floating Action Button (Add New) */}
        <button 
          onClick={() => { if(onCreateNew) onCreateNew(); }}
          className="absolute bottom-24 right-6 w-14 h-14 bg-[#D2A346] text-[#4A3B18] rounded-2xl shadow-lg shadow-[#D2A346]/40 flex items-center justify-center hover:bg-[#c2953e] hover:-translate-y-1 transition-all z-20"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </button>

        {/* Bottom Navigation */}
        <nav className="absolute bottom-0 w-full h-20 bg-white border-t border-gray-100 px-6 pb-2 flex items-center justify-between z-10">
          {/* Active Nav Item: Home */}
          <button className="flex flex-col items-center justify-center w-16 h-12 bg-[#D2A346] rounded-2xl text-[#4A3B18]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              <polyline points="9 22 9 12 15 12 15 22"></polyline>
            </svg>
            <span className="text-[10px] font-bold mt-1">Home</span>
          </button>
          
          {/* Nav Item: Circles */}
          <button className="flex flex-col items-center justify-center w-16 h-full text-gray-400 hover:text-[#D2A346] transition-colors">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <circle cx="12" cy="12" r="4"></circle>
            </svg>
            <span className="text-[10px] font-medium mt-1">Circles</span>
          </button>
          
          {/* Nav Item: Activity */}
          <button 
            onClick={() => { if(onNavigateToActivity) onNavigateToActivity(); }}
            className="flex flex-col items-center justify-center w-16 h-full text-gray-400 hover:text-[#D2A346] transition-colors"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="16" y1="13" x2="8" y2="13"></line>
              <line x1="16" y1="17" x2="8" y2="17"></line>
              <polyline points="10 9 9 9 8 9"></polyline>
            </svg>
            <span className="text-[10px] font-medium mt-1">Activity</span>
          </button>
          
          {/* Nav Item: Profile */}
          <button 
            onClick={() => { if(onNavigateToProfile) onNavigateToProfile(); }}
            className="flex flex-col items-center justify-center w-16 h-full text-gray-400 hover:text-[#D2A346] transition-colors"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
            <span className="text-[10px] font-medium mt-1">Profile</span>
          </button>
        </nav>

      </div>
    </div>
  );
}
