"use client";

import { useAuth, useUser } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import Link from "next/link";
import { UserButton, SignInButton } from "@clerk/nextjs";
import { motion, AnimatePresence } from "framer-motion";

// Stoic quotes for cinematic entrance
const stoicQuotes = [
  { text: "Amor Fati", author: "Seneca" },
  { text: "Memento Mori", author: "Marcus Aurelius" },
  { text: "Vivere est Militare", author: "Epictetus" },
  { text: "Per Aspera ad Astra", author: "Roman Proverb" }
];

export default function HomePage() {
  const { isSignedIn, userId, isLoaded } = useAuth();
  const { user } = useUser();

  // If user is signed in, check their application status
  const [userStatus, setUserStatus] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState<string | null>(null);
  const [hasUser, setHasUser] = useState(false);
  const [hasSelectedName, setHasSelectedName] = useState(true);
  const [loading, setLoading] = useState(true);
  
  // Cinematic entrance states
  const [showQuote, setShowQuote] = useState(true);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [showMain, setShowMain] = useState(false);
  const [buttonEnabled, setButtonEnabled] = useState(false);

  useEffect(() => {
    if (userId) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 30000); // 30s timeout for slow systems
      
      fetch(`/api/user-status?clerkId=${userId}`, { signal: controller.signal })
        .then(res => res.json())
        .then(data => {
          clearTimeout(timeout);
          setHasUser(data.hasUser);
          setUserStatus(data.status);
          setRejectionReason(data.rejectionReason);
          setHasSelectedName(data.hasSelectedName ?? true);
          setLoading(false);
        })
        .catch(err => {
          clearTimeout(timeout);
          // Ignore abort errors from timeout/clerk issues
          if (err?.name === 'AbortError') {
            console.log("Request timed out, using fallback");
          } else {
            console.error("DB error:", err);
          }
          // Graceful fallback - don't block UI on network errors
          setHasUser(false);
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [userId]);

  // Cinematic entrance effect
  useEffect(() => {
    if (!isLoaded) return;
    
    // Show quotes sequence
    const quoteTimer = setInterval(() => {
      setQuoteIndex(prev => {
        if (prev >= stoicQuotes.length - 1) {
          clearInterval(quoteTimer);
          setTimeout(() => {
            setShowQuote(false);
            setShowMain(true);
            // Enable button after Clerk and DB are fully ready
            setTimeout(() => setButtonEnabled(true), 800);
          }, 1500);
          return prev;
        }
        return prev + 1;
      });
    }, 2000);

    return () => clearInterval(quoteTimer);
  }, [isLoaded]);

  // Wait for Clerk to load - show cinematic loading
  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-[#000000] flex items-center justify-center relative overflow-hidden">
        {/* Marble texture background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1a1816]/20 via-[#000000] to-[#000000]" />
        <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MDAiIGhlaWdodD0iNDAwIj48ZmlsdGVyIGlkPSJub2lzZSI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuOSIgbnVtT2N0YXZlcz0iNCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNub2lzZSkiLz48L3N2Zz4=')]" />
        
        {/* Subtle gold glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#D4AF37]/5 rounded-full blur-3xl" />
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="w-3 h-3 bg-[#D4AF37]/50 rounded-full"
          transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
        />
      </div>
    );
  }

  // Determine the action button based on status
  const getActionButton = () => {
    if (!buttonEnabled) {
      return (
        <button 
          disabled 
          className="mt-8 px-8 py-3 border border-[#0f0f0f] rounded-full text-[#2a2a2a] text-xs tracking-[0.2em] uppercase font-medium cursor-not-allowed"
        >
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#2a2a2a] rounded-full animate-pulse" />
            Loading
          </span>
        </button>
      );
    }
    
    if (!isSignedIn) {
      return (
        <SignInButton mode="modal">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-8 px-8 py-3 border border-[#D4AF37]/30 bg-gradient-to-r from-[#D4AF37]/10 via-[#D4AF37]/5 to-[#D4AF37]/10 rounded-full text-[#D4AF37] text-xs tracking-[0.2em] uppercase font-cinzel font-medium hover:border-[#D4AF37]/50 hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] transition-all duration-500 group"
          >
            <span className="group-hover:text-[#E5C158] transition-colors">Enter the Atrium</span>
          </motion.button>
        </SignInButton>
      );
    }

    if (!hasUser) {
      return (
        <Link href="/apply">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-8 px-8 py-3 border border-[#D4AF37]/30 bg-gradient-to-r from-[#D4AF37]/10 via-[#D4AF37]/5 to-[#D4AF37]/10 rounded-full text-[#D4AF37] text-xs tracking-[0.2em] uppercase font-cinzel font-medium hover:border-[#D4AF37]/50 hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] transition-all duration-500 group"
          >
            <span className="group-hover:text-[#E5C158] transition-colors">Begin Your Journey</span>
          </motion.button>
        </Link>
      );
    }

    if (userStatus === "pending") {
      return (
        <Link href="/pending">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-8 px-8 py-3 border border-amber-500/30 bg-amber-500/10 rounded-full text-amber-400/80 text-xs tracking-[0.2em] uppercase font-cinzel font-medium hover:border-amber-500/50 hover:text-amber-400 transition-all duration-300"
          >
            Await Your Fate
          </motion.button>
        </Link>
      );
    }

    if (userStatus === "rejected") {
      return (
        <div className="mt-8 flex flex-col items-center gap-4 max-w-md px-6">
          <div className="px-8 py-3 border border-red-500/30 bg-red-500/10 rounded-full text-red-400/80 text-xs tracking-[0.2em] uppercase font-cinzel font-medium">
            Denied Entry
          </div>
          {rejectionReason && (
            <div className="text-center">
              <p className="text-[10px] uppercase tracking-wider text-[#4b5563] mb-2 font-cinzel">Reason</p>
              <p className="text-sm text-[#9ca3af] leading-relaxed">{rejectionReason}</p>
            </div>
          )}
          <p className="text-xs text-[#374151] mt-4 font-cinzel">
            You may petition again after 30 days
          </p>
        </div>
      );
    }

    if (userStatus === "active") {
      // If approved but hasn't selected a name yet
      if (!hasSelectedName) {
        return (
          <Link href="/select-name">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-8 px-8 py-3 border border-[#D4AF37]/30 bg-gradient-to-r from-[#D4AF37]/10 via-[#D4AF37]/5 to-[#D4AF37]/10 rounded-full text-[#D4AF37] text-xs tracking-[0.2em] uppercase font-cinzel font-medium hover:border-[#D4AF37]/50 hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] transition-all duration-500"
            >
              Claim Your Roman Name
            </motion.button>
          </Link>
        );
      }
      
      return (
        <Link href="/dashboard">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-8 px-8 py-3 border border-[#D4AF37]/30 bg-gradient-to-r from-[#D4AF37]/10 via-[#D4AF37]/5 to-[#D4AF37]/10 rounded-full text-[#D4AF37] text-xs tracking-[0.2em] uppercase font-cinzel font-medium hover:border-[#D4AF37]/50 hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] transition-all duration-500 group"
          >
            <span className="group-hover:text-[#E5C158] transition-colors">Enter the Forum</span>
          </motion.button>
        </Link>
      );
    }

    return null;
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {showQuote && (
          <motion.div
            key="quote"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="min-h-screen bg-[#000000] flex flex-col items-center justify-center relative overflow-hidden"
          >
            {/* Marble texture background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1a1816]/30 via-[#000000] to-[#000000]" />
            <div className="absolute inset-0 opacity-[0.02] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MDAiIGhlaWdodD0iNDAwIj48ZmlsdGVyIGlkPSJub2lzZSI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuOSIgbnVtT2N0YXZlcz0iNCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNub2lzZSkiLz48L3N2Zz4=')]" />
            
            {/* Gold glow effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" />
            
            <motion.div
              key={quoteIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="relative z-10 text-center"
            >
              <h2 className="font-cinzel text-4xl sm:text-5xl md:text-6xl text-[#D4AF37] tracking-[0.1em] mb-4">
                {stoicQuotes[quoteIndex].text}
              </h2>
              <p className="text-[#6b7280] text-sm tracking-[0.2em] uppercase font-cinzel">
                — {stoicQuotes[quoteIndex].author}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showMain && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="min-h-screen bg-[#000000] flex flex-col items-center justify-center relative overflow-hidden"
          >
            {/* Marble texture background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1a1816]/20 via-[#000000] to-[#000000]" />
            <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MDAiIGhlaWdodD0iNDAwIj48ZmlsdGVyIGlkPSJub2lzZSI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuOSIgbnVtT2N0YXZlcz0iNCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNub2lzZSkiLz48L3N2Zz4=')]" />

            {/* Top right profile card */}
            <div className="absolute top-6 right-6 z-20">
              {isSignedIn ? (
                <UserButton />
              ) : (
                <SignInButton mode="modal">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    className="px-4 py-2 border border-[#D4AF37]/20 rounded-lg text-[#6b7280] text-xs tracking-wider uppercase font-cinzel hover:border-[#D4AF37]/40 hover:text-[#D4AF37] transition-all duration-300"
                  >
                    Sign In
                  </motion.button>
                </SignInButton>
              )}
            </div>

            {/* Center content */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative z-10 flex flex-col items-center gap-12"
            >
              {/* Logo / Brand */}
              <Link 
                href="/" 
                className="group flex flex-col items-center gap-6 transition-all duration-500"
              >
                <h1 className="font-cinzel text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-[0.15em] text-white group-hover:text-[#D4AF37] transition-colors duration-700">
                  mantoric
                </h1>
                <motion.div 
                  className="h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
                  initial={{ width: 0 }}
                  animate={{ width: 96 }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </Link>

              {/* Subtitle */}
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-[#6b7280] text-sm tracking-[0.3em] uppercase font-cinzel"
              >
                Digital Stoicism
              </motion.p>

              {/* Action button based on status */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                {getActionButton()}
              </motion.div>
            </motion.div>

            {/* Footer */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="absolute bottom-8 left-0 right-0 text-center"
            >
              <p className="text-[#374151] text-[10px] tracking-[0.3em] uppercase font-cinzel">
                SPQR • MMXXVI
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
