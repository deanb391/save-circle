'use client';

import React, { useState } from 'react';

export default function SignIn({ onComplete, onGoToSignUp }: { onComplete?: () => void, onGoToSignUp?: () => void }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen w-full bg-gray-50 flex items-center justify-center font-sans p-0 sm:p-6">
      {/* 
        Card Container 
        Mobile: Full width, full height, no rounded corners.
        Desktop: Max-width 420px, rounded corners, soft shadow.
      */}
      <div className="relative w-full h-screen sm:h-auto sm:max-w-[420px] bg-white sm:rounded-[2rem] sm:shadow-2xl sm:shadow-gray-200/50 sm:border sm:border-gray-100 p-6 sm:p-8 flex flex-col overflow-hidden">
        
        {/* Decorative Background Elements (Matching the image_0b9b1e.png mockup) */}
        {/* Top Right Pale Yellow Arc */}
        <div className="absolute -top-16 -right-12 w-48 h-48 rounded-full border-[24px] border-[#F5EED9] opacity-70 pointer-events-none" />
        {/* Bottom Left Pale Green Arc */}
        <div className="absolute -bottom-20 -left-12 w-48 h-48 rounded-full border-[16px] border-[#EBF5EE] opacity-70 pointer-events-none" />

        {/* Relative z-10 wrapper to keep content above the absolute decorative circles */}
        <div className="relative z-10 flex flex-col flex-1">
          
          {/* Header Section */}
          <div className="flex flex-col items-center text-center mt-10 sm:mt-4 mb-8">
            {/* Lock Icon */}
            <div className="w-14 h-14 bg-[#D2A346] rounded-full flex items-center justify-center mb-4 shadow-md shadow-[#D2A346]/40">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4A3B18" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
            </div>
            
            <h1 className="text-2xl font-bold text-gray-900 mb-2 tracking-tight">Welcome Back</h1>
            <p className="text-gray-500 text-[13px] max-w-[240px] leading-relaxed">
              Sign in to continue growing your circles.
            </p>
          </div>

          {/* Form Section */}
          <form className="flex flex-col gap-6" onSubmit={(e) => { e.preventDefault(); if (onComplete) onComplete(); }}>
            
            {/* Phone Number Input */}
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Phone Number</label>
              <div className="flex items-center gap-3 h-10 border-b border-gray-200 focus-within:border-[#D2A346] transition-colors pb-2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <input 
                  type="tel" 
                  defaultValue="+234 800 000 0000"
                  className="flex-1 bg-transparent text-[15px] text-gray-900 placeholder:text-gray-400 outline-none w-full font-medium"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Password</label>
              <div className="flex items-center gap-3 h-10 border-b border-gray-200 focus-within:border-[#D2A346] transition-colors pb-2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path>
                </svg>
                <input 
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="flex-1 bg-transparent text-[15px] text-gray-900 placeholder:text-gray-300 outline-none w-full"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg>
                  )}
                </button>
              </div>
              <div className="flex justify-end mt-1">
                <a href="#" className="text-[11px] font-bold text-[#a67c29] hover:text-[#8a6620] transition-colors">
                  Forgot Password?
                </a>
              </div>
            </div>

            {/* Primary Action Button */}
            <button 
              type="submit"
              className="w-full h-14 mt-2 bg-[#D2A346] hover:bg-[#c2953e] text-[#3c2f10] font-bold text-[15px] rounded-xl transition-all shadow-lg shadow-[#D2A346]/20 active:scale-[0.98] flex items-center justify-center gap-2"
            >
              Sign In
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-8">
            <div className="flex-1 border-t border-gray-200"></div>
            <span className="px-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">OR CONTINUE WITH</span>
            <div className="flex-1 border-t border-gray-200"></div>
          </div>

          {/* Social Authentication Buttons */}
          <div className="flex flex-col gap-3">
            <button className="w-full h-12 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-medium text-[13px] rounded-xl transition-all flex items-center justify-center gap-3">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>
            
            <button className="w-full h-12 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-medium text-[13px] rounded-xl transition-all flex items-center justify-center gap-3">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="black" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.15 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.62 1.52-1.43 2.96-2.53 4.08zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
              </svg>
              Continue with Apple
            </button>
          </div>

          {/* Footer */}
          <div className="mt-auto pt-8 pb-4 sm:pb-0 text-center">
            <p className="text-[13px] text-gray-500 font-medium">
              Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); if(onGoToSignUp) onGoToSignUp(); }} className="text-[#a67c29] font-bold hover:underline ml-1">Sign Up</a>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
