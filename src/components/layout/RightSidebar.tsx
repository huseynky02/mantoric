import { Target, Trophy, Crown, Shield, Anchor, Swords, Flame, Scroll } from "lucide-react";

export default function RightSidebar() {
  // Clan/Legion standings with Roman theme
  const clanStandings = [
    { 
      name: "Legio I Invicta", 
      points: 2847, 
      rank: 1, 
      icon: Crown,
      color: "text-[#c9a962]",
      badge: "I"
    },
    { 
      name: "Legio III Aquila", 
      points: 2651, 
      rank: 2, 
      icon: Anchor,
      color: "text-[#a08040]",
      badge: "III"
    },
    { 
      name: "Legio II Praetoria", 
      points: 2423, 
      rank: 3, 
      icon: Shield,
      color: "text-[#8b7355]",
      badge: "II"
    },
    { 
      name: "Legio IV Ferrata", 
      points: 2198, 
      rank: 4, 
      icon: Swords,
      color: "text-[#718096]",
      badge: "IV"
    },
  ];

  // User's weekly discipline stats (mock data)
  const disciplineStats = {
    focusHours: 28.5,
    targetHours: 40,
    streak: 12,
    respectPoints: 847
  };

  const progress = (disciplineStats.focusHours / disciplineStats.targetHours) * 100;

  return (
    <div className="flex flex-col gap-6 py-6 px-4">
      {/* Discipline Tracker */}
      <div className="rounded-xl border border-[#c9a962]/20 bg-gradient-to-br from-[#050505] to-[#0a0a0a] p-5">
        <h3 className="mb-4 flex items-center gap-2 font-cinzel font-bold text-[#c9a962]">
          <Target className="h-5 w-5" />
          Discipline Tracker
        </h3>
        
        {/* Weekly Progress */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-[#6b7280] font-cinzel">Weekly Focus</span>
            <span className="text-sm text-[#c9a962] font-cinzel">
              {disciplineStats.focusHours} / {disciplineStats.targetHours} hrs
            </span>
          </div>
          <div className="h-2 bg-[#0a0a0a] rounded-full overflow-hidden border border-[#1a1a1a]">
            <div 
              className="h-full bg-gradient-to-r from-[#8b7355] via-[#c9a962] to-[#a08040] rounded-full transition-all duration-500"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[#050505] border border-[#0f0f0f] rounded-lg p-3 text-center">
            <Flame className="h-4 w-4 text-[#c9a962] mx-auto mb-1" />
            <p className="text-lg font-cinzel font-bold text-[#e8e8e8]">{disciplineStats.streak}</p>
            <p className="text-[10px] text-[#4b5563] font-cinzel uppercase">Day Streak</p>
          </div>
          <div className="bg-[#050505] border border-[#0f0f0f] rounded-lg p-3 text-center">
            <Scroll className="h-4 w-4 text-[#c9a962] mx-auto mb-1" />
            <p className="text-lg font-cinzel font-bold text-[#e8e8e8]">{disciplineStats.respectPoints}</p>
            <p className="text-[10px] text-[#4b5563] font-cinzel uppercase">Respect Points</p>
          </div>
        </div>
      </div>

      {/* Clan Standings / Leaderboard */}
      <div className="rounded-xl border border-[#c9a962]/20 bg-gradient-to-br from-[#050505] to-[#0a0a0a] p-5">
        <h3 className="mb-4 flex items-center gap-2 font-cinzel font-bold text-[#c9a962]">
          <Trophy className="h-5 w-5" />
          Legion Standings
        </h3>
        
        <div className="flex flex-col gap-3">
          {clanStandings.map((clan, idx) => (
            <div 
              key={idx} 
              className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                idx === 0 
                  ? "bg-[#c9a962]/5 border-[#c9a962]/30" 
                  : "bg-[#050505] border-[#0f0f0f] hover:border-[#c9a962]/20"
              }`}
            >
              {/* Rank */}
              <div className={`w-6 text-center font-cinzel font-bold text-sm ${
                idx === 0 ? "text-[#c9a962]" : 
                idx === 1 ? "text-[#a08040]" :
                idx === 2 ? "text-[#8b7355]" : "text-[#4b5563]"
              }`}>
                #{clan.rank}
              </div>
              
              {/* Badge */}
              <div className="flex h-7 w-7 items-center justify-center rounded bg-[#0a0a0a] border border-[#c9a962]/20">
                <span className="font-cinzel text-xs font-bold text-[#c9a962]">{clan.badge}</span>
              </div>
              
              {/* Clan Info */}
              <div className="flex-1">
                <p className="text-sm font-cinzel text-[#9ca3af]">{clan.name}</p>
              </div>
              
              {/* Points */}
              <p className="text-sm font-cinzel font-bold text-[#c9a962]">
                {clan.points.toLocaleString()}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-4 pt-4 border-t border-[#c9a962]/10 text-center">
          <p className="text-xs text-[#4b5563] font-cinzel italic">
            "In unity there is strength"
          </p>
        </div>
      </div>
    </div>
  );
}
