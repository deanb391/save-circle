'use client';

import React from 'react';

export default function KYCVerification({ onBack }: { onBack?: () => void }) {
  return (
    <div className="min-h-screen w-full bg-gray-50 flex items-center justify-center font-sans">
      {/* App Container 
        Mobile: Full width, full height.
        Desktop: Constrained width, rounded corners, drop shadow.
      */}
      <div className="relative w-full h-screen sm:h-[850px] sm:max-w-[400px] bg-[#F7F8FA] sm:rounded-[2.5rem] sm:shadow-2xl sm:border sm:border-gray-100 flex flex-col overflow-hidden">
        
        {/* Sticky Header */}
        <header className="flex items-center justify-center relative pt-12 pb-6 px-6 bg-[#F7F8FA] shrink-0">
          <button 
            onClick={() => { if(onBack) onBack(); }}
            className="absolute left-6 w-10 h-10 bg-transparent flex items-center justify-center text-gray-500 hover:bg-gray-100 rounded-full transition-colors z-10"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </button>
          <h1 className="text-[17px] font-bold text-gray-800">Verification</h1>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto px-6 pb-12 no-scrollbar" style={{ scrollbarWidth: 'none' }}>
          
          {/* Hero Section */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-14 h-14 bg-[#D2A346] rounded-full flex items-center justify-center mb-4 shadow-md shadow-[#D2A346]/30">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4A3B18" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                <polyline points="9 12 11 14 15 10"></polyline>
              </svg>
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2 tracking-tight">Secure Your Account</h2>
            <p className="text-[13px] text-gray-500 font-medium leading-relaxed max-w-[260px]">
              Complete these steps to unlock full access, higher limits, and join secure Circles.
            </p>
          </div>

          {/* Progress Stepper */}
          <div className="flex items-center justify-between mb-8 px-2 relative">
            {/* Background connecting line */}
            <div className="absolute top-4 left-6 right-6 h-1 bg-gray-200 z-0"></div>
            {/* Active connecting line (Progress) */}
            <div className="absolute top-4 left-6 w-[30%] h-1 bg-[#8b6f26] z-0"></div>

            {/* Step 1: BVN (Completed) */}
            <div className="flex flex-col items-center z-10 gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-700 border-2 border-white shadow-sm flex items-center justify-center text-white">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              </div>
              <span className="text-[10px] font-bold text-emerald-700">BVN</span>
            </div>

            {/* Step 2: Identity (Active) */}
            <div className="flex flex-col items-center z-10 gap-2">
              <div className="w-8 h-8 rounded-full bg-[#8b6f26] border-2 border-white shadow-sm flex items-center justify-center text-white font-bold text-xs">
                2
              </div>
              <span className="text-[10px] font-bold text-[#8b6f26]">Identity</span>
            </div>

            {/* Step 3: Selfie (Pending) */}
            <div className="flex flex-col items-center z-10 gap-2">
              <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-gray-500 font-bold text-xs">
                3
              </div>
              <span className="text-[10px] font-bold text-gray-500">Selfie</span>
            </div>

            {/* Step 4: Address (Pending) */}
            <div className="flex flex-col items-center z-10 gap-2">
              <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-gray-500 font-bold text-xs">
                4
              </div>
              <span className="text-[10px] font-bold text-gray-500">Address</span>
            </div>
          </div>

          {/* Verification Cards List */}
          <div className="flex flex-col gap-4">
            
            {/* Completed Task: BVN */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4 relative overflow-hidden">
              {/* Left Green Accent */}
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-emerald-600"></div>
              
              <div className="w-12 h-12 shrink-0 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                  <path d="M4 10h3v7H4zM10.5 10h3v7h-3zM2 19h20v3H2zM17 10h3v7h-3zM12 1L2 6v2h20V6L12 1z"></path>
                </svg>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-[14px] font-bold text-gray-900">BVN Verification</h3>
                  <span className="bg-emerald-50 text-emerald-600 text-[9px] font-bold px-2 py-1 rounded uppercase tracking-wider">Verified</span>
                </div>
                <p className="text-[12px] text-gray-500 font-medium leading-snug">Bank Verification Number linked</p>
              </div>
            </div>

            {/* Active Task: Identity Verification */}
            <div className="bg-white rounded-2xl p-4 shadow-md shadow-[#D2A346]/10 border border-[#D2A346] flex items-center gap-4 relative cursor-pointer hover:bg-gray-50 transition-colors">
              <div className="w-12 h-12 shrink-0 rounded-full bg-[#D2A346] flex items-center justify-center text-[#4A3B18]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="16" rx="2" ry="2"></rect>
                  <circle cx="9" cy="10" r="2"></circle>
                  <line x1="15" y1="10" x2="19" y2="10"></line>
                  <line x1="15" y1="14" x2="19" y2="14"></line>
                  <path d="M5 18c0-2.5 3-4 4-4s4 1.5 4 4"></path>
                </svg>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-[14px] font-bold text-gray-900">Identity Verification</h3>
                  <span className="bg-[#fcf5e3] text-[#a67c29] text-[9px] font-bold px-2 py-1 rounded uppercase tracking-wider">Pending</span>
                </div>
                <p className="text-[12px] text-gray-500 font-medium leading-snug">Upload Official ID Card</p>
              </div>
              <div className="w-6 h-6 rounded-full bg-[#D2A346] flex items-center justify-center text-white shrink-0">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </div>
            </div>

            {/* Locked Task: Selfie Verification */}
            <div className="bg-[#FCFCFC] rounded-2xl p-4 border border-gray-100 flex items-center gap-4 opacity-80">
              <div className="w-12 h-12 shrink-0 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
                  <line x1="9" y1="9" x2="9.01" y2="9"></line>
                  <line x1="15" y1="9" x2="15.01" y2="9"></line>
                </svg>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-[14px] font-bold text-gray-600">Selfie Verification</h3>
                  <span className="bg-gray-100 text-gray-400 text-[9px] font-bold px-2 py-1 rounded uppercase tracking-wider">Not Started</span>
                </div>
                <p className="text-[12px] text-gray-400 font-medium leading-snug">Requires Identity completion</p>
              </div>
              <div className="shrink-0 text-gray-300">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
              </div>
            </div>

            {/* Locked Task: Address Verification */}
            <div className="bg-[#FCFCFC] rounded-2xl p-4 border border-gray-100 flex items-center gap-4 opacity-80">
              <div className="w-12 h-12 shrink-0 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-[14px] font-bold text-gray-600">Address Verification</h3>
                  <span className="bg-gray-100 text-gray-400 text-[9px] font-bold px-2 py-1 rounded uppercase tracking-wider">Not Started</span>
                </div>
                <p className="text-[12px] text-gray-400 font-medium leading-snug">Requires Identity completion</p>
              </div>
              <div className="shrink-0 text-gray-300">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
              </div>
            </div>

          </div>

          {/* Privacy/Trust Footer Notice */}
          <div className="mt-8 bg-[#F0F4F2] rounded-2xl p-4 flex gap-3 border border-[#E3EDE8]">
            <div className="text-emerald-700 mt-0.5 shrink-0">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M12 8v4"></path><path d="M12 16h.01"></path></svg>
            </div>
            <p className="text-[11px] text-emerald-800/80 font-medium leading-relaxed">
              Your personal data is encrypted and stored securely according to NDPR standards.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
