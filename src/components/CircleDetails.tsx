'use client';

import React, { useState } from 'react';

export default function CircleDetails({ onBack }: { onBack?: () => void }) {
  const [activeTab, setActiveTab] = useState('Overview');

  return (
    <div className="min-h-screen w-full bg-gray-50 flex items-center justify-center font-sans">
      {/* App Container 
        Mobile: Full width, full height.
        Desktop: Constrained width, rounded corners, drop shadow.
      */}
      <div className="relative w-full h-screen sm:h-[850px] sm:max-w-[420px] bg-[#F7F8FA] sm:rounded-[2.5rem] sm:shadow-2xl sm:border sm:border-gray-100 flex flex-col overflow-hidden">
        
        {/* Scrollable Content Area */}
        {/* pb-[180px] ensures content doesn't hide behind the fixed bottom action bar */}
        <div className="flex-1 overflow-y-auto pb-[180px] no-scrollbar" style={{ scrollbarWidth: 'none' }}>
          
          {/* Hero Header Section */}
          <div className="relative w-full h-[280px] bg-slate-900 shrink-0">
            {/* Placeholder Image */}
            <img 
              src="https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=800&auto=format&fit=crop" 
              alt="iPhone Fund" 
              className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay"
            />
            {/* Dark Gradient Overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

            {/* Top Navigation */}
            <div className="absolute top-10 left-5 right-5 flex justify-between items-center z-10">
              <button 
                onClick={() => { if(onBack) onBack(); }}
                className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
              </button>
              <button className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg>
              </button>
            </div>

            {/* Title Area */}
            <div className="absolute bottom-12 left-6 z-10">
              <span className="inline-block bg-white/20 backdrop-blur-md text-white text-[10px] px-2.5 py-1 rounded font-bold uppercase tracking-widest mb-2 border border-white/10">
                Ajo Group
              </span>
              <h1 className="text-white text-[28px] font-extrabold tracking-tight drop-shadow-md">
                iPhone Fund
              </h1>
            </div>
          </div>

          {/* Floating Progress Card */}
          <div className="mx-5 -mt-8 relative z-20 bg-white rounded-3xl p-5 shadow-xl shadow-gray-200/50 border border-gray-100">
            {/* Top Row: Values & Progress Ring */}
            <div className="flex justify-between items-center mb-5">
              <div>
                <p className="text-[11px] text-gray-500 font-medium mb-1">Total Saved</p>
                <p className="text-3xl font-extrabold text-gray-900 tracking-tight">₦120,000</p>
                <p className="text-[11px] font-bold text-gray-400 mt-1">
                  Goal: <span className="text-[#a67c29]">₦400,000</span>
                </p>
              </div>

              {/* Custom Circular Progress Widget */}
              <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 64 64">
                  {/* Background Track */}
                  <circle cx="32" cy="32" r="28" fill="none" stroke="#F3F4F6" strokeWidth="6" />
                  {/* Progress Indicator (30%) */}
                  <circle 
                    cx="32" 
                    cy="32" 
                    r="28" 
                    fill="none" 
                    stroke="#8b6f26" 
                    strokeWidth="6" 
                    strokeDasharray="175.93" 
                    strokeDashoffset="123.15" /* 175.93 * (1 - 0.3) */
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <span className="absolute text-[13px] font-bold text-gray-800">30%</span>
              </div>
            </div>

            {/* Bottom Row: Time Left Banner */}
            <div className="bg-[#FCFBF8] rounded-2xl p-3 flex items-center gap-3 border border-[#F5EED9]">
              <div className="w-8 h-8 rounded-full bg-[#F5EED9] flex items-center justify-center text-[#a67c29]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              </div>
              <div>
                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Time Left</p>
                <p className="text-[13px] font-bold text-gray-800">15 Days Remaining</p>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex px-6 mt-6 border-b border-gray-200 relative">
            {['Overview', 'Members', 'Activity', 'Settings'].map((tab) => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-[12px] font-bold flex-1 text-center transition-colors relative ${
                  activeTab === tab ? 'text-[#8b6f26]' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-[2px] bg-[#8b6f26] rounded-t-full"></div>
                )}
              </button>
            ))}
          </div>

          {/* Members Section */}
          <div className="px-6 mt-8">
            <div className="flex justify-between items-end mb-4">
              <h3 className="text-[17px] font-bold text-gray-900 tracking-tight">Members (4)</h3>
              <button className="text-[11px] font-bold text-[#a67c29] hover:text-[#8b6f26] transition-colors">
                View All
              </button>
            </div>

            <div className="bg-white rounded-3xl p-2 shadow-sm border border-gray-100 flex flex-col gap-1">
              {/* Member: Tolu */}
              <div className="flex items-center justify-between p-3 rounded-2xl hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <img src="https://i.pravatar.cc/150?img=32" alt="Tolu" className="w-10 h-10 rounded-full object-cover border border-gray-100" />
                  <div>
                    <p className="text-[13px] font-bold text-gray-900">Tolu (You)</p>
                    <p className="text-[11px] font-medium text-gray-400">Admin</p>
                  </div>
                </div>
                <span className="text-[13px] font-bold text-[#a67c29]">₦25,000</span>
              </div>

              {/* Member: Chike */}
              <div className="flex items-center justify-between p-3 rounded-2xl hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-500 font-bold text-sm">
                    C
                  </div>
                  <div>
                    <p className="text-[13px] font-bold text-gray-900">Chike</p>
                    <p className="text-[11px] font-medium text-gray-400">Member</p>
                  </div>
                </div>
                <span className="text-[13px] font-bold text-gray-900">₦45,000</span>
              </div>
            </div>
          </div>

          {/* Recent Activity Section */}
          <div className="px-6 mt-8">
            <h3 className="text-[17px] font-bold text-gray-900 tracking-tight mb-4">Recent Activity</h3>
            
            <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
              <div className="relative">
                {/* Vertical Timeline Line */}
                <div className="absolute left-4 top-4 bottom-4 w-px bg-gray-100 z-0"></div>

                <div className="flex flex-col gap-6 relative z-10">
                  {/* Activity Item 1 */}
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-white border-2 border-gray-100 flex items-center justify-center shrink-0">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#8b6f26" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"></rect><circle cx="12" cy="12" r="2"></circle></svg>
                    </div>
                    <div className="pt-1">
                      <p className="text-[13px] text-gray-600 font-medium leading-snug">
                        <span className="font-bold text-gray-900">Tolu</span> contributed <span className="font-bold text-[#8b6f26]">₦10,000</span>
                      </p>
                      <p className="text-[10px] font-bold text-gray-400 mt-1">2h ago</p>
                    </div>
                  </div>

                  {/* Activity Item 2 */}
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-white border-2 border-gray-100 flex items-center justify-center shrink-0">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#4A5568" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="19" y1="8" x2="19" y2="14"></line><line x1="22" y1="11" x2="16" y2="11"></line></svg>
                    </div>
                    <div className="pt-1">
                      <p className="text-[13px] text-gray-600 font-medium leading-snug">
                        <span className="font-bold text-gray-900">Nneka</span> joined the circle
                      </p>
                      <p className="text-[10px] font-bold text-gray-400 mt-1">1d ago</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Fixed Bottom Action Bar */}
        <div className="absolute bottom-0 w-full bg-white border-t border-gray-100 p-5 pt-4 rounded-b-[2.5rem] z-30 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
          {/* Primary Action */}
          <button className="w-full bg-[#7A631D] hover:bg-[#6a5416] text-white py-4 rounded-xl text-[13px] font-bold flex items-center justify-center gap-2 mb-3 shadow-lg shadow-[#7A631D]/30 transition-all active:scale-[0.98]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            ADD CONTRIBUTION
          </button>
          
          {/* Secondary Actions */}
          <div className="flex gap-3">
            <button className="flex-1 bg-white hover:bg-gray-50 border border-gray-200 py-3.5 rounded-xl flex items-center justify-center gap-2 text-[11px] font-bold text-gray-700 transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="19" y1="8" x2="19" y2="14"></line><line x1="22" y1="11" x2="16" y2="11"></line></svg>
              Invite Member
            </button>
            <button className="flex-1 bg-white hover:bg-gray-50 border border-gray-200 py-3.5 rounded-xl flex items-center justify-center gap-2 text-[11px] font-bold text-gray-700 transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"></rect><circle cx="12" cy="12" r="2"></circle><path d="M6 12h.01M18 12h.01"></path></svg>
              Withdraw Funds
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
