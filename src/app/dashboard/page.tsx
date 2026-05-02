import FeedList from "../../components/feed/FeedList";
import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db } from "../../lib/db";
import { Shield, Crown, Anchor, Swords, Scroll, Target, Flame } from "lucide-react";

// Sigillum (Roman seal) component
function SigillumSeal({ 
  type, 
  tier = "lobby",
  size = "md" 
}: { 
  type: "helmet" | "eagle" | "column" | "crown";
  tier?: "lobby" | "plus" | "elite";
  size?: "sm" | "md" | "lg";
}) {
  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-12 w-12",
    lg: "h-16 w-16"
  };

  const iconSizes = {
    sm: "h-4 w-4",
    md: "h-6 w-6",
    lg: "h-8 w-8"
  };

  // Tier-based colors
  const tierStyles = {
    lobby: "from-[#4a5568] to-[#2d3748] border-[#718096]",
    plus: "from-[#a08040] to-[#c9a962] border-[#c9a962]",
    elite: "from-[#c9a962] to-[#8b6914] border-[#c9a962]"
  };

  const Icon = type === "helmet" ? Shield : 
               type === "eagle" ? Crown : 
               type === "column" ? Scroll : Crown;

  return (
    <div className={`${sizeClasses[size]} rounded-lg bg-gradient-to-br ${tierStyles[tier]} border-2 flex items-center justify-center shadow-lg shadow-[#c9a962]/10`}>
      <Icon className={`${iconSizes[size]} text-white`} />
    </div>
  );
}

// Clan Badge component
function ClanBadge({ legion, size = "md" }: { legion: string; size?: "sm" | "md" }) {
  const legions: Record<string, { badge: string; color: string; name: string }> = {
    "invicta": { badge: "I", color: "bg-[#c9a962]", name: "Legio I Invicta" },
    "praetoria": { badge: "II", color: "bg-[#8b7355]", name: "Legio II Praetoria" },
    "aquila": { badge: "III", color: "bg-[#a08040]", name: "Legio III Aquila" },
    "ferrata": { badge: "IV", color: "bg-[#718096]", name: "Legio IV Ferrata" }
  };

  const info = legions[legion?.toLowerCase()] || { badge: "?", color: "bg-[#4b5563]", name: "Unassigned" };
  const sizeClass = size === "sm" ? "w-5 h-5 text-[8px]" : "w-6 h-6 text-[10px]";

  return (
    <div className={`${sizeClass} ${info.color} rounded flex items-center justify-center font-cinzel font-bold text-black`} title={info.name}>
      {info.badge}
    </div>
  );
}

export default async function DashboardPage() {
  // First check if user is authenticated
  const { userId } = await auth();

  if (!userId) {
    redirect("/");
  }

  // Get user details from both Clerk and database
  let clerkUser = null;
  let dbUser = null;
  
  try {
    clerkUser = await currentUser();
  } catch (e) {
    console.error("Error fetching Clerk user:", e);
  }

  // Get user from database for Roman name and clan info
  try {
    const result = await db.execute({
      sql: "SELECT * FROM users WHERE clerk_id = ?",
      args: [userId],
    });
    dbUser = result.rows[0] ?? null;
  } catch (e) {
    console.error("DB query error:", e);
  }

  // Check if current user is founder/admin
  const isFounder = userId === process.env.FOUNDER_CLERK_ID;

  // Build Roman name from database
  const romanName = dbUser?.name_prefix && dbUser?.name_middle && dbUser?.name_suffix
    ? `${String(dbUser.name_prefix)} ${String(dbUser.name_middle)} ${String(dbUser.name_suffix)}`
    : null;

  // Display name priority: Roman Name > Alias > First Name > Username > "Citizen"
  const displayName = String(
    romanName || 
    (dbUser?.alias ? String(dbUser.alias) : null) || 
    clerkUser?.firstName || 
    clerkUser?.username || 
    "Citizen"
  );

  return (
    <div className="w-full">
      {/* Welcome Section with Roman Theme */}
      <div className="mb-8 p-6 rounded-xl border border-[#c9a962]/30 bg-gradient-to-br from-[#050505] via-[#0a0a0a] to-[#050505] relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#c9a962]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#8b7355]/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-4">
            {/* Sigillum Seal instead of avatar */}
            <SigillumSeal 
              type={dbUser?.tier === "elite" ? "crown" : dbUser?.tier === "plus" ? "eagle" : "helmet"} 
              tier={(dbUser?.tier as "lobby" | "plus" | "elite") || "lobby"}
              size="lg"
            />
            
            <div className="flex-1">
              {/* Roman greeting */}
              <p className="text-xs font-cinzel text-[#c9a962]/70 uppercase tracking-[0.2em] mb-1">
                Salve, Citizen
              </p>
              
              {/* Primary name - Roman name or display name */}
              <h1 className="text-2xl font-cinzel font-bold text-[#e8e8e8] tracking-wide">
                {displayName}
              </h1>
              
              {/* Secondary info */}
              <div className="flex items-center gap-3 mt-2">
                {romanName && dbUser?.alias && romanName !== String(dbUser.alias) && (
                  <span className="text-sm text-[#6b7280]">aka {String(dbUser.alias)}</span>
                )}
                
                {/* Clan Badge */}
                {dbUser?.tier && (
                  <div className="flex items-center gap-2">
                    <ClanBadge legion={String(dbUser.tier)} size="sm" />
                    <span className="text-xs font-cinzel text-[#c9a962]/80 uppercase">
                      {dbUser.tier === "lobby" ? "Vigilum" : 
                       dbUser.tier === "plus" ? "Scribae" : 
                       dbUser.tier === "elite" ? "Patricii" : "Civis"}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Quick stats */}
            <div className="hidden sm:flex items-center gap-4">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-[#c9a962]">
                  <Flame className="h-4 w-4" />
                  <span className="font-cinzel font-bold">12</span>
                </div>
                <span className="text-[10px] text-[#4b5563] font-cinzel uppercase">Streak</span>
              </div>
              <div className="w-px h-8 bg-[#c9a962]/20" />
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-[#c9a962]">
                  <Target className="h-4 w-4" />
                  <span className="font-cinzel font-bold">847</span>
                </div>
                <span className="text-[10px] text-[#4b5563] font-cinzel uppercase">Points</span>
              </div>
            </div>
          </div>
          
          {/* Show Clerk ID only for founder/admin */}
          {isFounder && (
            <div className="mt-6 pt-4 border-t border-[#c9a962]/10">
              <p className="text-xs text-[#c9a962]/50 uppercase tracking-wider mb-1 font-cinzel">Clerk ID (Admin Only)</p>
              <code className="text-xs text-[#6b7280] bg-[#0a0a0a]/50 px-2 py-1 rounded font-mono border border-[#c9a962]/20">{userId}</code>
            </div>
          )}
        </div>
      </div>

      <FeedList />
    </div>
  );
}
