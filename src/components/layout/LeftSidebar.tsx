import { Home, Compass, Scroll, User as UserIcon, Shield, ScrollText, Anchor, Swords, Feather, Crown, Flame, Star, Target, Zap, BookOpen, Trophy, Flag, Hexagon, Circle, Square, Triangle, Diamond, Pentagon, Octagon } from "lucide-react";

export default function LeftSidebar() {
  const menus = [
    { label: "Atrium", icon: Home, active: true, href: "/dashboard" },
    { label: "Forum", icon: Compass, href: "#" },
    { label: "Codex", icon: Scroll, href: "#" },
    { label: "Profile", icon: UserIcon, href: "#" },
  ];

  // 20 Roman Legions with distinct purposes
  const legions = [
    { badge: "I", label: "Legio I Invicta", description: "Security & Defense", color: "#c9a962" },
    { badge: "II", label: "Legio II Praetoria", description: "Strategy & Tactics", color: "#8b7355" },
    { badge: "III", label: "Legio III Aquila", description: "Content & Articles", color: "#a08040" },
    { badge: "IV", label: "Legio IV Ferrata", description: "Gaming & Combat", color: "#718096" },
    { badge: "V", label: "Legio V Fulminata", description: "Technology & Innovation", color: "#4a90a4" },
    { badge: "VI", label: "Legio VI Victrix", description: "Victory & Success", color: "#7b68ee" },
    { badge: "VII", label: "Legio VII Claudia", description: "Arts & Culture", color: "#cd5c5c" },
    { badge: "VIII", label: "Legio VIII Augusta", description: "Leadership & Nobility", color: "#daa520" },
    { badge: "IX", label: "Legio IX Hispana", description: "Exploration & Discovery", color: "#228b22" },
    { badge: "X", label: "Legio X Fretensis", description: "Commerce & Trade", color: "#b8860b" },
    { badge: "XI", label: "Legio XI Claudia Pia", description: "Loyalty & Devotion", color: "#4169e1" },
    { badge: "XII", label: "Legio XII Fulminata", description: "Power & Energy", color: "#dc143c" },
    { badge: "XIII", label: "Legio XIII Gemina", description: "Partnership & Unity", color: "#9932cc" },
    { badge: "XIV", label: "Legio XIV Gemina Martia", description: "War & Martial Arts", color: "#8b0000" },
    { badge: "XV", label: "Legio XV Apollinaris", description: "Knowledge & Wisdom", color: "#4682b4" },
    { badge: "XVI", label: "Legio XVI Flavia Firma", description: "Stability & Strength", color: "#2e8b57" },
    { badge: "XVII", label: "Legio XVII Classica", description: "Naval & Maritime", color: "#1e90ff" },
    { badge: "XVIII", label: "Legio XVIII Libyca", description: "Resources & Wealth", color: "#d2691e" },
    { badge: "XIX", label: "Legio XIX Scythica", description: "Adaptation & Survival", color: "#556b2f" },
    { badge: "XX", label: "Legio XX Valeria Victrix", description: "Honor & Valor", color: "#8b4513" }
  ];

  return (
    <div className="flex flex-col gap-8 py-6 px-4">
      {/* Main Navigation */}
      <nav className="flex flex-col gap-1">
        {menus.map((item, idx) => (
          <a
            key={idx}
            href={item.href}
            className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
              item.active 
                ? "bg-[#0a0a0a] text-[#c9a962] border-l-2 border-[#c9a962]" 
                : "text-[#6b7280] hover:bg-[#050505] hover:text-[#9ca3af]"
            }`}
          >
            <item.icon className="h-5 w-5" />
            <span className="font-cinzel tracking-wide">{item.label}</span>
          </a>
        ))}
      </nav>

      <div className="mx-4 h-px bg-gradient-to-r from-transparent via-[#c9a962]/30 to-transparent" />

      {/* Legions Section */}
      <div className="flex-1 overflow-hidden">
        <div className="mb-4 px-4 flex items-center justify-between">
          <h3 className="text-xs font-cinzel font-bold uppercase tracking-widest text-[#c9a962]">
            Legions ({legions.length})
          </h3>
          <button className="text-xs text-[#c9a962]/70 hover:text-[#c9a962] font-cinzel transition-colors">
            Join
          </button>
        </div>
        <nav className="flex flex-col gap-1 max-h-[400px] overflow-y-auto scrollbar-thin">
          {legions.map((legion, idx) => (
            <a
              key={idx}
              href="#"
              className="flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium text-[#6b7280] transition-all hover:bg-[#050505] hover:text-[#9ca3af] group border-l-2 border-transparent hover:border-[#c9a962]/30"
            >
              {/* Legion Badge with dynamic color */}
              <div 
                className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-[#0a0a0a] to-[#050505] border transition-all"
                style={{ borderColor: `${legion.color}40` }}
              >
                <span 
                  className="font-cinzel text-[10px] font-bold"
                  style={{ color: legion.color }}
                >
                  {legion.badge}
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-cinzel tracking-wide text-[#9ca3af] group-hover:text-[#e8e8e8] text-xs truncate">
                  {legion.label}
                </span>
                <span className="text-[9px] text-[#4b5563] font-cinzel truncate">
                  {legion.description}
                </span>
              </div>
            </a>
          ))}
        </nav>
      </div>

      {/* Decorative Roman Element */}
      <div className="mt-auto mx-4 pt-6 border-t border-[#c9a962]/10">
        <div className="flex items-center justify-center gap-2 text-[#c9a962]/30">
          <Feather className="h-4 w-4" />
          <span className="text-xs font-cinzel tracking-widest">SPQR</span>
          <Feather className="h-4 w-4" />
        </div>
      </div>
    </div>
  );
}
