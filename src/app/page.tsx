"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Onboarding from "../components/Onboarding";
import SignUp from "../components/SignUp";
import SignIn from "../components/SignIn";
import HomeDashboard from "../components/HomeDashboard";
import CreateCircle from "../components/CreateCircle";
import ProfileSettings from "../components/ProfileSettings";
import Notifications from "../components/Notifications";
import CircleDetails from "../components/CircleDetails";
import KYCVerification from "../components/KYCVerification";

// --- SPLASH SCREEN COMPONENT ---
function SplashScreen({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    // Automatically transition to the next screen after 3 seconds
    const timer = setTimeout(() => {
      onComplete();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="relative min-h-screen w-full bg-white flex flex-col items-center justify-center overflow-hidden font-sans">
      
      {/* Background Concentric Circles */}
      {/* These scale dynamically based on the screen size while maintaining perfect circular shapes */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] sm:w-[800px] aspect-square border border-gray-50 rounded-full" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] sm:w-[600px] aspect-square border border-gray-50 rounded-full" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] sm:w-[400px] aspect-square border border-gray-50 rounded-full" />

      {/* Main Content Container */}
      <div className="relative z-10 flex flex-col items-center">
        
        {/* App Logo */}
        <div className="mb-4">
          <Image 
            src="/saveclogo.png" 
            alt="Save Circle Logo" 
            width={112} 
            height={112} 
            className="w-24 h-24 sm:w-28 sm:h-28 object-contain"
            priority
          />
        </div>

        {/* Brand Name */}
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-1">
          <span className="text-[#D2A346]">Save</span>
          <span className="text-gray-800 ml-1 drop-shadow-sm">Circle</span>
        </h1>

        {/* Tagline */}
        <p className="text-[#C69C45] text-[10px] sm:text-xs font-medium tracking-[0.08em] uppercase mb-4 text-center px-4">
          One Goal. One Circle. One Future.
        </p>

        {/* Bottom Decorative Line */}
        <div className="w-10 h-[2px] bg-[#D2A346] rounded-full opacity-60"></div>
        
      </div>
    </div>
  );
}

// --- MAIN APP CONTROLLER ---
export default function AppFlow() {
  const [currentScreen, setCurrentScreen] = useState<"splash" | "onboarding" | "signup" | "signin" | "home" | "create-circle" | "profile" | "activity" | "circle-details" | "kyc">("splash");

  return (
    <main>
      {currentScreen === "splash" && (
        <SplashScreen onComplete={() => setCurrentScreen("onboarding")} />
      )}
      {currentScreen === "onboarding" && (
        <Onboarding onComplete={() => setCurrentScreen("signin")} />
      )}
      {currentScreen === "signin" && (
        <SignIn 
          onComplete={() => setCurrentScreen("home")} 
          onGoToSignUp={() => setCurrentScreen("signup")}
        />
      )}
      {currentScreen === "signup" && (
        <SignUp onComplete={() => setCurrentScreen("home")} />
      )}
      {currentScreen === "home" && (
        <HomeDashboard 
          onCreateNew={() => setCurrentScreen("create-circle")} 
          onNavigateToProfile={() => setCurrentScreen("profile")}
          onNavigateToActivity={() => setCurrentScreen("activity")}
          onNavigateToCircle={() => setCurrentScreen("circle-details")}
        />
      )}
      {currentScreen === "create-circle" && (
        <CreateCircle onBack={() => setCurrentScreen("home")} />
      )}
      {currentScreen === "circle-details" && (
        <CircleDetails onBack={() => setCurrentScreen("home")} />
      )}
      {currentScreen === "profile" && (
        <ProfileSettings 
          onNavigateToHome={() => setCurrentScreen("home")}
          onNavigateToActivity={() => setCurrentScreen("activity")}
          onNavigateToKYC={() => setCurrentScreen("kyc")}
          onLogout={() => setCurrentScreen("signin")}
        />
      )}
      {currentScreen === "activity" && (
        <Notifications 
          onNavigateToHome={() => setCurrentScreen("home")}
          onNavigateToProfile={() => setCurrentScreen("profile")}
        />
      )}
      {currentScreen === "kyc" && (
        <KYCVerification onBack={() => setCurrentScreen("profile")} />
      )}
    </main>
  );
}
