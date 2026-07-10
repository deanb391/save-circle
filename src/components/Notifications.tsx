'use client';

import React from 'react';

export default function Notifications({ 
  onNavigateToHome,
  onNavigateToProfile
}: { 
  onNavigateToHome?: () => void,
  onNavigateToProfile?: () => void
}) {
  return (
    <div className="min-h-screen w-full bg-gray-50 flex items-center justify-center font-sans">
      {/* App Container 
        Mobile: Full width, full height.
        Desktop: Constrained width, rounded corners, drop shadow.
      */}
      <div className="relative w-full h-screen sm:h-[850px] sm:max-w-[400px] bg-[#F7F8FA] sm:rounded-[2.5rem] sm:shadow-2xl sm:border sm:border-gray-100 flex flex-col overflow-hidden">
        
        {/* Header Section */}
        <header className="flex items-center justify-between pt-10 pb-4 px-6 bg-[#F7F8FA] shrink-0 z-10">
          <div className="flex items-center gap-3">
            {/* User Avatar */}
            <div className="w-9 h-9 rounded-full bg-gray-200 overflow-hidden border border-gray-100 shadow-sm">
              <img 
                src="https://i.pravatar.cc/150?img=11" 
                alt="User Avatar" 
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-gray-800 font-bold text-[13px] sm:text-sm tracking-tight">
              Good Morning, Dean <span className="text-base">👋</span>
            </h1>
          </div>
          {/* Notification Icon */}
          <button className="relative p-2 text-[#D2A346] hover:bg-gray-100 rounded-full transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
          </button>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto px-6 pb-28 pt-2 no-scrollbar" style={{ scrollbarWidth: 'none' }}>
          
          {/* TODAY Section */}
          <div className="mb-8">
            <h2 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4 pl-1">Today</h2>
            <div className="flex flex-col gap-4">
              
              {/* Notification Item 1: Actionable / Unread */}
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 relative overflow-hidden flex gap-4">
                {/* Left Accent Border */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#D2A346]"></div>
                
                {/* Icon */}
                <div className="w-10 h-10 shrink-0 rounded-full bg-[#fdfaf3] flex items-center justify-center text-[#D2A346]">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"></rect><circle cx="12" cy="12" r="2"></circle><path d="M6 12h.01M18 12h.01"></path></svg>
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-[13px] font-bold text-gray-900">Contribution Reminder</h3>
                    <span className="text-[10px] font-bold text-[#D2A346]">2h ago</span>
                  </div>
                  <p className="text-[12px] text-gray-500 leading-relaxed font-medium mb-3">
                    It's time to add your weekly ₦5,000 to the "Lagos Tech Bros" circle.
                  </p>
                  <button className="bg-[#D2A346] hover:bg-[#c2953e] text-white text-[11px] font-bold py-2 px-4 rounded-xl transition-colors shadow-sm shadow-[#D2A346]/20">
                    Contribute Now
                  </button>
                </div>
              </div>

              {/* Notification Item 2: Milestone */}
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex gap-4">
                {/* Icon */}
                <div className="w-10 h-10 shrink-0 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5.8 11.3 2 22l10.7-3.79"></path><path d="M4 3h.01"></path><path d="M22 8h.01"></path><path d="M15 2h.01"></path><path d="M22 20h.01"></path><path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12v0c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"></path><path d="m22 13-.82-.33c-.86-.31-1.82.07-2.22.88l-.06.11c-.44.84-1.5 1.13-2.31.62l-.08-.05a2.03 2.03 0 0 0-2.82.4l-1.3 1.5"></path></svg>
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-[13px] font-bold text-gray-900">Goal Milestone Reached!</h3>
                    <span className="text-[10px] font-bold text-gray-400">5h ago</span>
                  </div>
                  <p className="text-[12px] text-gray-500 leading-relaxed font-medium">
                    You've reached 50% of your "New MacBook" goal. Keep it up!
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* YESTERDAY Section */}
          <div className="mb-6">
            <h2 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4 pl-1">Yesterday</h2>
            <div className="flex flex-col gap-4">
              
              {/* Notification Item 3: Alert */}
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex gap-4">
                {/* Icon */}
                <div className="w-10 h-10 shrink-0 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-500">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="19" y1="8" x2="19" y2="14"></line><line x1="22" y1="11" x2="16" y2="11"></line></svg>
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-[13px] font-bold text-gray-900">New Member Alert</h3>
                    <span className="text-[10px] font-bold text-gray-400">Yesterday</span>
                  </div>
                  <p className="text-[12px] text-gray-500 leading-relaxed font-medium">
                    Sarah just joined the "Weekend Trip" circle.
                  </p>
                </div>
              </div>

              {/* Notification Item 4: Success */}
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex gap-4">
                {/* Icon */}
                <div className="w-10 h-10 shrink-0 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"></path><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"></path><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"></path></svg>
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-[13px] font-bold text-gray-900">Payout Successful</h3>
                    <span className="text-[10px] font-bold text-gray-400">Yesterday</span>
                  </div>
                  <p className="text-[12px] text-gray-500 leading-relaxed font-medium">
                    Your turn payout of ₦150,000 has been credited to your main balance.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Bottom Action */}
          <div className="flex justify-center mt-6">
            <button className="text-[11px] font-bold text-[#D2A346] hover:text-[#b08738] transition-colors uppercase tracking-widest">
              Mark all as read
            </button>
          </div>

        </div>

        {/* Bottom Navigation */}
        <nav className="absolute bottom-0 w-full h-20 bg-white border-t border-gray-100 px-6 pb-2 flex items-center justify-between z-20">
          <button 
            onClick={() => { if(onNavigateToHome) onNavigateToHome(); }}
            className="flex flex-col items-center justify-center w-16 h-full text-gray-400 hover:text-[#D2A346] transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
            <span className="text-[10px] font-medium mt-1">Home</span>
          </button>
          
          <button className="flex flex-col items-center justify-center w-16 h-full text-gray-400 hover:text-[#D2A346] transition-colors">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="4"></circle></svg>
            <span className="text-[10px] font-medium mt-1">Circles</span>
          </button>
          
          {/* Active Nav Item: Activity */}
          <button className="flex flex-col items-center justify-center w-16 h-12 bg-[#D2A346] rounded-2xl text-[#4A3B18]">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><rect fill="white" x="8" y="6" width="8" height="2"></rect><rect fill="white" x="8" y="10" width="8" height="2"></rect><rect fill="white" x="8" y="14" width="4" height="2"></rect></svg>
            <span className="text-[10px] font-bold mt-1">Activity</span>
          </button>
          
          <button 
            onClick={() => { if(onNavigateToProfile) onNavigateToProfile(); }}
            className="flex flex-col items-center justify-center w-16 h-full text-gray-400 hover:text-[#D2A346] transition-colors"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
            <span className="text-[10px] font-medium mt-1">Profile</span>
          </button>
        </nav>

      </div>
    </div>
  );
}
