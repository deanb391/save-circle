'use client';

import React, { useState } from 'react';

export default function SignUp({ onComplete }: { onComplete?: () => void }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen w-full bg-gray-50 flex items-center justify-center font-sans p-0 sm:p-6">
      {/* 
        Card Container 
        Mobile: Full width, full height, no rounded corners.
        Desktop: Max-width 400px, rounded corners, soft shadow.
      */}
      <div className="w-full h-screen sm:h-auto sm:max-w-[420px] bg-white sm:rounded-3xl sm:shadow-xl sm:shadow-gray-200/50 sm:border sm:border-gray-100 p-6 sm:p-8 flex flex-col">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mt-8 sm:mt-4 mb-8">
          {/* Piggy Bank Icon */}
          <div className="w-14 h-14 bg-[#D2A346] rounded-full flex items-center justify-center mb-5 shadow-sm shadow-[#D2A346]/30">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4A3B18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.5-1 2-2h2v-4h-2c0-1-.5-1.5-1-2h0V5z"/>
              <path d="M2 9v1c0 1.1.9 2 2 2h1"/>
              <path d="M16 11h0"/>
            </svg>
          </div>
          
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Join the Circle</h1>
          <p className="text-gray-500 text-sm max-w-[250px]">
            Start your journey to financial security today.
          </p>
        </div>

        {/* Form Section */}
        <form className="flex-1 flex flex-col gap-5" onSubmit={(e) => { e.preventDefault(); if(onComplete) onComplete(); }}>
          
          {/* Phone Number Input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-700">Phone Number</label>
            <div className="flex h-12 rounded-xl overflow-hidden bg-[#F7F7F7] border border-transparent focus-within:border-[#D2A346] focus-within:ring-1 focus-within:ring-[#D2A346] transition-all">
              <div className="bg-[#EAEAEA] px-4 flex items-center justify-center text-gray-700 font-medium text-sm">
                +234
              </div>
              <input 
                type="tel" 
                placeholder="801 234 5678"
                className="flex-1 bg-transparent px-4 text-sm text-gray-900 placeholder:text-gray-400 outline-none w-full"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-700">Password</label>
            <div className="relative h-12 rounded-xl overflow-hidden bg-[#F7F7F7] border border-transparent focus-within:border-[#D2A346] focus-within:ring-1 focus-within:ring-[#D2A346] transition-all flex items-center">
              <input 
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className="flex-1 bg-transparent px-4 text-sm text-gray-900 placeholder:text-gray-400 outline-none w-full h-full"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="px-4 text-gray-400 hover:text-gray-600 transition-colors h-full flex items-center justify-center"
              >
                {showPassword ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg>
                )}
              </button>
            </div>
            <p className="text-xs text-gray-400 font-medium mt-1">Must be at least 8 characters.</p>
          </div>

          {/* Primary Action Button */}
          <button 
            type="submit"
            className="w-full h-12 mt-2 bg-[#D2A346] hover:bg-[#c2953e] text-[#4A3B18] font-bold text-[15px] rounded-xl transition-all shadow-md shadow-[#D2A346]/20 active:scale-[0.98]"
          >
            Create Account
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 border-t border-gray-200"></div>
          <span className="px-3 text-xs font-bold text-gray-400 uppercase tracking-wide">OR</span>
          <div className="flex-1 border-t border-gray-200"></div>
        </div>

        {/* Social Authentication Buttons */}
        <div className="flex flex-col gap-3 pb-8 sm:pb-0">
          <button className="w-full h-12 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-medium text-sm rounded-xl transition-all flex items-center justify-center gap-3">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>
          
          <button className="w-full h-12 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-medium text-sm rounded-xl transition-all flex items-center justify-center gap-3">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="black" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.15 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.62 1.52-1.43 2.96-2.53 4.08zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
            </svg>
            Continue with Apple
          </button>
        </div>

      </div>
    </div>
  );
}
