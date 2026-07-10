'use client';

import React from 'react';

export default function ProfileSettings({ 
  onNavigateToHome, 
  onNavigateToActivity,
  onNavigateToKYC,
  onLogout 
}: { 
  onNavigateToHome?: () => void,
  onNavigateToActivity?: () => void,
  onNavigateToKYC?: () => void,
  onLogout?: () => void
}) {
  const groupOne = [
    { label: "Account Settings", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg> },
    { label: "KYC Verification", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>, onClick: onNavigateToKYC },
    { label: "Notifications", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg> },
    { label: "Payment Methods", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2" ry="2"></rect><line x1="2" y1="10" x2="22" y2="10"></line></svg> },
  ];

  const groupTwo = [
    { label: "Transaction History", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> },
    { label: "Security & Privacy", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg> },
  ];

  const groupThree = [
    { label: "Invite Friends", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line></svg> },
    { label: "Help & Support", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg> },
    { label: "Terms & Policies", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg> },
    { label: "About SaveCircle", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg> },
  ];

  return (
    <div className="min-h-screen w-full bg-gray-50 flex items-center justify-center font-sans">
      {/* App Container 
        Mobile: Full width, full height.
        Desktop: Constrained width, rounded corners, drop shadow.
      */}
      <div className="relative w-full h-screen sm:h-[850px] sm:max-w-[400px] bg-[#F7F8FA] sm:rounded-[2.5rem] sm:shadow-2xl sm:border sm:border-gray-100 flex flex-col overflow-hidden">
        
        {/* Sticky Header */}
        <header className="flex items-center justify-between pt-12 pb-4 px-6 bg-[#F7F8FA] shrink-0 z-10">
          <div className="flex items-center gap-2 text-[#a67c29]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
            <h1 className="text-[15px] font-bold text-[#a67c29]">Profile</h1>
          </div>
          <button className="relative p-2 text-[#a67c29] hover:bg-gray-100 rounded-full transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>
          </button>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto pb-28 pt-2 px-6 no-scrollbar" style={{ scrollbarWidth: 'none' }}>
          
          {/* User ID Card */}
          <section className="bg-white rounded-[1.25rem] shadow-sm border border-gray-100 p-6 flex flex-col items-center relative mb-6">
            {/* Left Gold Accent Line */}
            <div className="absolute left-0 top-8 bottom-8 w-1 bg-[#D2A346] rounded-r-md"></div>
            
            <div className="relative mb-3">
              <div className="w-20 h-20 rounded-full bg-gray-200 border-2 border-white shadow-md overflow-hidden">
                <img src="https://i.pravatar.cc/150?img=11" alt="Dean Winchester" className="w-full h-full object-cover" />
              </div>
              {/* Online/Verified Badge */}
              <div className="absolute bottom-0 right-0 w-6 h-6 bg-emerald-500 border-2 border-white rounded-full flex items-center justify-center text-white">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              </div>
            </div>

            <h2 className="text-xl font-bold text-gray-900 mb-0.5">Dean Winchester</h2>
            <p className="text-[13px] text-gray-500 font-medium mb-3">0801 234 5678</p>
            
            <div className="bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-full flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline></svg>
              <span className="text-[10px] font-bold uppercase tracking-wider">Verified</span>
            </div>
          </section>

          {/* Settings Groups */}
          <SettingsGroup items={groupOne} />
          <SettingsGroup items={groupTwo} />
          <SettingsGroup items={groupThree} />

          {/* Logout Button */}
          <button 
            onClick={() => { if(onLogout) onLogout(); }}
            className="w-full bg-[#FFF5F5] hover:bg-[#FFE5E5] text-red-600 font-bold text-sm rounded-2xl py-4 flex items-center justify-center gap-2 transition-colors mb-6 border border-red-50"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
            Logout
          </button>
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
          <button 
            onClick={() => { if(onNavigateToActivity) onNavigateToActivity(); }}
            className="flex flex-col items-center justify-center w-16 h-full text-gray-400 hover:text-[#D2A346] transition-colors"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
            <span className="text-[10px] font-medium mt-1">Activity</span>
          </button>
          <button className="flex flex-col items-center justify-center w-16 h-12 bg-[#D2A346] rounded-2xl text-[#4A3B18]">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
            <span className="text-[10px] font-bold mt-1">Profile</span>
          </button>
        </nav>

      </div>
    </div>
  );
}

// --- Subcomponents & Data ---

const SettingsGroup = ({ items }: { items: any[] }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 mb-4 overflow-hidden">
    {items.map((item, index) => (
      <div 
        key={index} 
        onClick={item.onClick}
        className={`flex items-center justify-between p-4 bg-white cursor-pointer hover:bg-gray-50 transition-colors ${index !== items.length - 1 ? 'border-b border-gray-50' : ''}`}
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-[#fdfaf3] flex items-center justify-center text-[#D2A346]">
            {item.icon}
          </div>
          <span className="text-[13px] font-bold text-gray-800">{item.label}</span>
        </div>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </div>
    ))}
  </div>
);


