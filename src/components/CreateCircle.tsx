'use client';

import React, { useState } from 'react';

export default function CreateCircle({ onBack }: { onBack?: () => void }) {
  const [contributionType, setContributionType] = useState<'equal' | 'custom'>('equal');

  return (
    <div className="min-h-screen w-full bg-gray-50 flex items-center justify-center font-sans">
      {/* App Container 
        Mobile: Full width, full height.
        Desktop: Constrained width, rounded corners, drop shadow.
      */}
      <div className="relative w-full h-screen sm:h-[850px] sm:max-w-[420px] bg-[#F7F8FA] sm:rounded-[2.5rem] sm:shadow-2xl sm:border sm:border-gray-100 flex flex-col overflow-hidden">
        
        {/* Sticky Header */}
        <header className="flex items-center justify-center relative pt-12 pb-6 px-6 bg-[#F7F8FA] shrink-0">
          <button 
            onClick={() => { if(onBack) onBack(); }}
            className="absolute left-6 w-10 h-10 bg-white border border-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-50 shadow-sm transition-colors z-10"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </button>
          <h1 className="text-[17px] font-bold text-gray-800">Create Circle</h1>
        </header>

        {/* Scrollable Form Content */}
        <div className="flex-1 overflow-y-auto px-6 pb-12 no-scrollbar" style={{ scrollbarWidth: 'none' }}>
          
          {/* Image Upload Area */}
          <div className="flex justify-center mb-6">
            <button className="w-20 h-20 rounded-full border-2 border-dashed border-[#D2A346]/40 bg-[#D2A346]/5 flex flex-col items-center justify-center gap-1 hover:bg-[#D2A346]/10 transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a67c29" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
                <line x1="12" y1="12" x2="16" y2="16"></line>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="10" y1="10" x2="14" y2="10"></line>
              </svg>
              <span className="text-[10px] font-semibold text-[#a67c29]">Upload</span>
            </button>
          </div>

          {/* Core Details Card */}
          <section className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 mb-5">
            <div className="flex flex-col gap-4">
              
              {/* Circle Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-800">Circle Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Dream Vacation 2024"
                  className="w-full h-11 px-4 bg-[#F7F8FA] border border-gray-200 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#D2A346] focus:ring-1 focus:ring-[#D2A346] transition-all"
                />
              </div>

              {/* Target & Deadline Row */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-gray-800">Target Amount (₦)</label>
                  <input 
                    type="text" 
                    placeholder="500,000"
                    className="w-full h-11 px-4 bg-[#F7F8FA] border border-gray-200 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#D2A346] focus:ring-1 focus:ring-[#D2A346] transition-all"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-gray-800">Deadline</label>
                  <div className="relative w-full h-11">
                    <input 
                      type="text" 
                      placeholder="mm/dd/yyyy"
                      className="w-full h-full pl-4 pr-10 bg-[#F7F8FA] border border-gray-200 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#D2A346] focus:ring-1 focus:ring-[#D2A346] transition-all"
                    />
                    <svg className="absolute right-3 top-1/2 -translate-y-1/2" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-800">Description <span className="text-gray-400 font-normal">(Optional)</span></label>
                <textarea 
                  placeholder="What are we saving for?"
                  rows={3}
                  className="w-full p-4 bg-[#F7F8FA] border border-gray-200 rounded-2xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#D2A346] focus:ring-1 focus:ring-[#D2A346] transition-all resize-none"
                />
              </div>

            </div>
          </section>

          {/* Contribution Type Card */}
          <section className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 mb-5">
            <h3 className="text-sm font-bold text-gray-900 mb-3">Contribution Type</h3>
            
            {/* Segmented Control */}
            <div className="w-full bg-[#F7F8FA] p-1 rounded-xl flex items-center mb-3">
              <button 
                onClick={() => setContributionType('equal')}
                className={`flex-1 h-10 text-xs font-bold rounded-lg transition-all ${contributionType === 'equal' ? 'bg-white shadow-sm text-gray-900 border border-gray-100' : 'text-gray-500 hover:text-gray-700'}`}
              >
                Equal Split
              </button>
              <button 
                onClick={() => setContributionType('custom')}
                className={`flex-1 h-10 text-xs font-bold rounded-lg transition-all ${contributionType === 'custom' ? 'bg-white shadow-sm text-gray-900 border border-gray-100' : 'text-gray-500 hover:text-gray-700'}`}
              >
                Custom Setup
              </button>
            </div>
            
            <p className="text-[11px] text-gray-500 font-medium leading-relaxed">
              {contributionType === 'equal' 
                ? "All members will contribute the same amount towards the goal." 
                : "Members can contribute varying amounts based on custom rules."}
            </p>
          </section>

          {/* Invite Members Card */}
          <section className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 mb-8">
            <h3 className="text-sm font-bold text-gray-900 mb-1">Invite Members</h3>
            <p className="text-[11px] text-gray-500 font-medium mb-4 max-w-[200px]">
              Build your circle by inviting friends and family.
            </p>
            
            <div className="grid grid-cols-3 gap-3">
              {/* Contacts Action */}
              <button className="bg-[#F7F8FA] hover:bg-gray-100 rounded-2xl flex flex-col items-center justify-center py-4 gap-2 transition-colors border border-transparent hover:border-gray-200">
                <div className="w-8 h-8 flex items-center justify-center text-[#9a7326]">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle><rect x="4" y="2" width="16" height="20" rx="2"></rect></svg>
                </div>
                <span className="text-[10px] font-bold text-gray-700">Contacts</span>
              </button>

              {/* Copy Link Action */}
              <button className="bg-[#F7F8FA] hover:bg-gray-100 rounded-2xl flex flex-col items-center justify-center py-4 gap-2 transition-colors border border-transparent hover:border-gray-200">
                <div className="w-8 h-8 flex items-center justify-center text-[#9a7326]">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
                </div>
                <span className="text-[10px] font-bold text-gray-700">Copy Link</span>
              </button>

              {/* WhatsApp Action */}
              <button className="bg-[#F7F8FA] hover:bg-gray-100 rounded-2xl flex flex-col items-center justify-center py-4 gap-2 transition-colors border border-transparent hover:border-gray-200">
                <div className="w-8 h-8 flex items-center justify-center text-[#9a7326]">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                </div>
                <span className="text-[10px] font-bold text-gray-700">WhatsApp</span>
              </button>
            </div>
          </section>
          
        </div>
      </div>
    </div>
  );
}
