"use client";

import { useAuth } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { 
  NAME_PREFIXES, 
  NAME_MIDDLES, 
  NAME_SUFFIXES,
  type NamePrefix,
  type NameMiddle,
  type NameSuffix,
} from "../../lib/romanNames";
import { Shuffle, Check, AlertCircle, ChevronRight, ChevronLeft } from "lucide-react";
import Link from "next/link";

export default function SelectNamePage() {
  const { isSignedIn, userId, isLoaded } = useAuth();
  const router = useRouter();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [prefix, setPrefix] = useState<NamePrefix | null>(null);
  const [middle, setMiddle] = useState<NameMiddle | null>(null);
  const [suffix, setSuffix] = useState<NameSuffix | null>(null);
  
  const [checking, setChecking] = useState(false);
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasName, setHasName] = useState<boolean | null>(null);

  // Check if user already has a name
  useEffect(() => {
    if (userId) {
      fetch(`/api/user-status?clerkId=${userId}`)
        .then(res => res.json())
        .then(data => {
          if (data.hasUser && data.hasSelectedName) {
            router.push("/dashboard");
          } else if (!data.hasUser) {
            // User hasn't applied yet, redirect to apply
            router.push("/apply");
          }
          setHasName(false);
        });
    }
  }, [userId, router]);

  // Check availability when all parts selected
  useEffect(() => {
    if (prefix && middle && suffix) {
      checkAvailability();
    }
  }, [prefix, middle, suffix]);

  const checkAvailability = async () => {
    if (!prefix || !middle || !suffix) return;
    
    setChecking(true);
    setError(null);
    
    try {
      const res = await fetch(
        `/api/check-name?prefix=${encodeURIComponent(prefix)}&middle=${encodeURIComponent(middle)}&suffix=${encodeURIComponent(suffix)}`
      );
      const data = await res.json();
      setIsAvailable(data.isAvailable);
      if (!data.isAvailable) {
        setError("This name combination is already taken. Please choose another.");
      }
    } catch (e) {
      setError("Failed to check name availability");
    } finally {
      setChecking(false);
    }
  };

  const handleSave = async () => {
    if (!prefix || !middle || !suffix || !isAvailable) return;
    
    setSaving(true);
    setError(null);
    
    try {
      const res = await fetch("/api/save-name", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prefix, middle, suffix }),
      });
      
      if (res.ok) {
        router.push("/dashboard");
      } else {
        const data = await res.json();
        setError(data.error || "Failed to save name");
      }
    } catch (e) {
      setError("Failed to save name");
    } finally {
      setSaving(false);
    }
  };

  const randomize = () => {
    const p = NAME_PREFIXES[Math.floor(Math.random() * NAME_PREFIXES.length)];
    const m = NAME_MIDDLES[Math.floor(Math.random() * NAME_MIDDLES.length)];
    const s = NAME_SUFFIXES[Math.floor(Math.random() * NAME_SUFFIXES.length)];
    setPrefix(p);
    setMiddle(m);
    setSuffix(s);
    setStep(3);
  };

  const getProgress = () => {
    if (suffix) return 100;
    if (middle) return 66;
    if (prefix) return 33;
    return 0;
  };

  if (!isLoaded || hasName === null) {
    return (
      <div className="min-h-screen bg-[#000000] flex items-center justify-center">
        <div className="w-2 h-2 bg-[#4b5563] rounded-full animate-pulse" />
      </div>
    );
  }

  if (!isSignedIn) {
    router.push("/");
    return null;
  }

  return (
    <div className="min-h-screen bg-[#000000] text-[#e8e8e8] flex flex-col items-center justify-center p-6">
      {/* Header */}
      <div className="mb-12 text-center">
        <Link href="/" className="font-serif text-3xl font-light tracking-[0.2em] text-white mb-4 block">
          mantoric
        </Link>
        <h1 className="text-lg font-light tracking-wide text-[#9ca3af]">
          Choose Your Roman Identity
        </h1>
        <p className="text-xs text-[#4b5563] mt-2 tracking-wider uppercase">
          This name will be yours forever
        </p>
      </div>

      {/* Progress Bar */}
      <div className="w-full max-w-md mb-8">
        <div className="flex justify-between text-[10px] uppercase tracking-wider text-[#4b5563] mb-2">
          <span>Praenomen</span>
          <span>Nomen</span>
          <span>Cognomen</span>
        </div>
        <div className="h-px bg-[#0f0f0f] w-full relative">
          <div 
            className="absolute top-0 left-0 h-full bg-white/20 transition-all duration-500"
            style={{ width: `${getProgress()}%` }}
          />
        </div>
      </div>

      {/* Name Preview */}
      {(prefix || middle || suffix) && (
        <div className="mb-8 text-center">
          <div className="font-serif text-2xl md:text-3xl font-light tracking-wide">
            {prefix && <span className="text-white">{prefix}</span>}{" "}
            {middle && <span className="text-[#9ca3af]">{middle}</span>}{" "}
            {suffix && <span className="text-[#6b7280]">{suffix}</span>}
          </div>
          {isAvailable === true && (
            <p className="text-xs text-emerald-400/60 mt-2 flex items-center justify-center gap-1">
              <Check className="h-3 w-3" /> Available
            </p>
          )}
          {isAvailable === false && (
            <p className="text-xs text-red-400/60 mt-2 flex items-center justify-center gap-1">
              <AlertCircle className="h-3 w-3" /> Already taken
            </p>
          )}
          {checking && (
            <p className="text-xs text-[#4b5563] mt-2">Checking availability...</p>
          )}
        </div>
      )}

      {/* Step 1: Prefix */}
      {step === 1 && (
        <div className="w-full max-w-2xl">
          <h2 className="text-sm font-medium text-[#9ca3af] mb-4 text-center uppercase tracking-wider">
            Select Praenomen (First Name)
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-h-[50vh] overflow-y-auto p-2">
            {NAME_PREFIXES.map((p) => (
              <button
                key={p}
                onClick={() => { setPrefix(p); setStep(2); }}
                className={`p-3 text-sm rounded transition-all ${
                  prefix === p 
                    ? "bg-white/10 text-white border border-white/20" 
                    : "bg-[#050505] text-[#6b7280] border border-[#0f0f0f] hover:border-[#1a1a1a] hover:text-[#9ca3af]"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Middle */}
      {step === 2 && (
        <div className="w-full max-w-2xl">
          <div className="flex items-center justify-between mb-4">
            <button 
              onClick={() => setStep(1)}
              className="text-[#4b5563] hover:text-white transition-colors flex items-center gap-1 text-xs"
            >
              <ChevronLeft className="h-4 w-4" /> Back
            </button>
            <h2 className="text-sm font-medium text-[#9ca3af] uppercase tracking-wider">
              Select Nomen (Middle)
            </h2>
            <div className="w-12" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-h-[50vh] overflow-y-auto p-2">
            {NAME_MIDDLES.map((m) => (
              <button
                key={m}
                onClick={() => { setMiddle(m); setStep(3); }}
                className={`p-3 text-sm rounded transition-all ${
                  middle === m 
                    ? "bg-white/10 text-white border border-white/20" 
                    : "bg-[#050505] text-[#6b7280] border border-[#0f0f0f] hover:border-[#1a1a1a] hover:text-[#9ca3af]"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 3: Suffix */}
      {step === 3 && (
        <div className="w-full max-w-2xl">
          <div className="flex items-center justify-between mb-4">
            <button 
              onClick={() => setStep(2)}
              className="text-[#4b5563] hover:text-white transition-colors flex items-center gap-1 text-xs"
            >
              <ChevronLeft className="h-4 w-4" /> Back
            </button>
            <h2 className="text-sm font-medium text-[#9ca3af] uppercase tracking-wider">
              Select Cognomen (Title)
            </h2>
            <div className="w-12" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-h-[40vh] overflow-y-auto p-2 mb-6">
            {NAME_SUFFIXES.map((s) => (
              <button
                key={s}
                onClick={() => setSuffix(s)}
                className={`p-3 text-sm rounded transition-all ${
                  suffix === s 
                    ? "bg-white/10 text-white border border-white/20" 
                    : "bg-[#050505] text-[#6b7280] border border-[#0f0f0f] hover:border-[#1a1a1a] hover:text-[#9ca3af]"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-col items-center gap-4">
            {error && (
              <p className="text-xs text-red-400/80 text-center">{error}</p>
            )}
            
            <div className="flex gap-3">
              <button
                onClick={randomize}
                className="flex items-center gap-2 px-4 py-2 rounded border border-[#0f0f0f] text-[#4b5563] text-xs uppercase tracking-wider hover:border-[#1a1a1a] hover:text-white transition-all"
              >
                <Shuffle className="h-3 w-3" />
                Random
              </button>
              
              <button
                onClick={handleSave}
                disabled={!isAvailable || saving}
                className="flex items-center gap-2 px-6 py-2 rounded bg-white/5 border border-white/20 text-white text-xs uppercase tracking-wider hover:bg-white/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? "Saving..." : (
                  <>
                    Confirm <ChevronRight className="h-3 w-3" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer info */}
      <div className="mt-12 text-center">
        <p className="text-[10px] text-[#374151] tracking-wider">
          {NAME_PREFIXES.length} × {NAME_MIDDLES.length} × {NAME_SUFFIXES.length} = {NAME_PREFIXES.length * NAME_MIDDLES.length * NAME_SUFFIXES.length} unique combinations
        </p>
      </div>
    </div>
  );
}
