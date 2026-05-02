"use client";

import { useAuth, useUser } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import { Feather, Calendar, Briefcase, Award, Activity, Mail } from "lucide-react";

interface UserData {
  alias: string;
  name_prefix: string;
  name_middle: string;
  name_suffix: string;
  email: string;
  occupation: string;
  age: number;
  activity_hours: string;
  tier: string;
  respect_points: number;
  status: string;
  bio_goal: string;
  bio_toxic: string;
  bio_value: string;
  created_at: string;
}

export default function ProfilePage() {
  const { isSignedIn, userId, isLoaded } = useAuth();
  const { user } = useUser();
  const router = useRouter();
  
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userId) {
      fetch(`/api/user-profile?clerkId=${userId}`)
        .then(res => res.json())
        .then(data => {
          if (data.user) {
            setUserData(data.user);
          }
          setLoading(false);
        })
        .catch(err => {
          console.error("Failed to fetch profile:", err);
          setLoading(false);
        });
    } else if (isLoaded && !isSignedIn) {
      router.push("/");
    }
  }, [userId, isLoaded, isSignedIn, router]);

  if (!isLoaded || loading) {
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
    <div className="min-h-screen bg-[#000000] text-[#e8e8e8]">
      {/* Header */}
      <header className="fixed top-0 z-50 flex h-16 w-full items-center justify-between border-b border-[#0a0a0a] bg-[#000000]/90 px-6 backdrop-blur-md">
        <Link href="/dashboard" className="flex items-center gap-2 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0a0a0a] text-[#e8e8e8] transition-transform group-hover:scale-105">
            <Feather className="h-5 w-5" />
          </div>
          <span className="text-xl font-light tracking-wide text-[#e8e8e8] font-serif">mantoric</span>
        </Link>
        
        <div className="flex items-center gap-3">
          <Link 
            href="/dashboard"
            className="text-xs text-[#6b7280] hover:text-[#9ca3af] transition-colors uppercase tracking-wider"
          >
            Dashboard
          </Link>
          <UserButton />
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        {userData ? (
          <div className="space-y-6">
            {/* Profile Card */}
            <div className="rounded-lg border border-[#0f0f0f] bg-[#050505] p-8">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                {/* Avatar */}
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#0a0a0a] text-[#9ca3af] text-3xl font-serif border border-[#1a1a1a]">
                  {userData.name_prefix?.[0] || user?.firstName?.[0] || "?"}
                </div>
                
                {/* Name & Info */}
                <div className="flex-1">
                  <h1 className="font-serif text-3xl font-light tracking-wide text-white mb-1">
                    {userData.alias || `${userData.name_prefix} ${userData.name_middle} ${userData.name_suffix}`}
                  </h1>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-[#6b7280] mt-2">
                    <span className="flex items-center gap-1">
                      <Award className="h-3 w-3" />
                      {userData.tier?.charAt(0).toUpperCase() + userData.tier?.slice(1) || "Lobby"}
                    </span>
                    <span className="flex items-center gap-1">
                      <Activity className="h-3 w-3" />
                      {userData.activity_hours} hrs/week
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      Member since {new Date(userData.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                {/* Respect Points */}
                <div className="text-center px-6 py-3 rounded-lg bg-[#0a0a0a] border border-[#1a1a1a]">
                  <p className="text-2xl font-serif text-white">{userData.respect_points || 0}</p>
                  <p className="text-[10px] uppercase tracking-wider text-[#4b5563]">Respect</p>
                </div>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Personal Info */}
              <div className="rounded-lg border border-[#0f0f0f] bg-[#050505] p-6">
                <h2 className="text-sm font-medium text-[#9ca3af] mb-4 uppercase tracking-wider flex items-center gap-2">
                  <Briefcase className="h-4 w-4" /> Identity
                </h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#4b5563]">Praenomen</span>
                    <span className="text-white">{userData.name_prefix}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#4b5563]">Nomen</span>
                    <span className="text-[#9ca3af]">{userData.name_middle}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#4b5563]">Cognomen</span>
                    <span className="text-[#6b7280]">{userData.name_suffix}</span>
                  </div>
                  <div className="h-px bg-[#0f0f0f] my-3" />
                  <div className="flex justify-between">
                    <span className="text-[#4b5563]">Occupation</span>
                    <span className="text-[#9ca3af]">{userData.occupation}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#4b5563]">Age</span>
                    <span className="text-[#9ca3af]">{userData.age}</span>
                  </div>
                </div>
              </div>

              {/* Contact */}
              <div className="rounded-lg border border-[#0f0f0f] bg-[#050505] p-6">
                <h2 className="text-sm font-medium text-[#9ca3af] mb-4 uppercase tracking-wider flex items-center gap-2">
                  <Mail className="h-4 w-4" /> Contact
                </h2>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-[#4b5563] block text-xs uppercase tracking-wider mb-1">Email</span>
                    <span className="text-[#9ca3af]">{userData.email}</span>
                  </div>
                  <div className="h-px bg-[#0f0f0f] my-3" />
                  <div className="flex justify-between">
                    <span className="text-[#4b5563]">Status</span>
                    <span className={`text-xs uppercase tracking-wider ${
                      userData.status === 'active' ? 'text-emerald-400/60' :
                      userData.status === 'pending' ? 'text-amber-400/60' :
                      'text-red-400/60'
                    }`}>
                      {userData.status}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#4b5563]">Tier</span>
                    <span className="text-[#9ca3af] uppercase">{userData.tier}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Application Answers */}
            <div className="rounded-lg border border-[#0f0f0f] bg-[#050505] p-6">
              <h2 className="text-sm font-medium text-[#9ca3af] mb-4 uppercase tracking-wider">
                Application
              </h2>
              <div className="space-y-4">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#4b5563] mb-1">What do you seek from Mantoric?</p>
                  <p className="text-sm text-[#9ca3af] leading-relaxed">{userData.bio_goal}</p>
                </div>
                <div className="h-px bg-[#0f0f0f]" />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#4b5563] mb-1">What do you find most toxic about modern social media?</p>
                  <p className="text-sm text-[#9ca3af] leading-relaxed">{userData.bio_toxic}</p>
                </div>
                <div className="h-px bg-[#0f0f0f]" />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#4b5563] mb-1">What value will you bring?</p>
                  <p className="text-sm text-[#9ca3af] leading-relaxed">{userData.bio_value}</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-[#4b5563]">Profile data not available</p>
          </div>
        )}
      </main>
    </div>
  );
}
