"use client";
import { MessageCircle, Scroll, Share, MoreHorizontal, Image as ImageIcon, Sparkles, BookOpen, ChevronDown, Shield, Crown, Anchor, Swords } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

// Sigillum (Roman seal) component for Forum
function SigillumAvatar({ tier, legion }: { tier: "lobby" | "plus" | "elite"; legion: string }) {
  const tierStyles = {
    lobby: { bg: "from-[#4a5568] to-[#2d3748]", border: "#718096", icon: Shield },
    plus: { bg: "from-[#a08040] to-[#c9a962]", border: "#c9a962", icon: Crown },
    elite: { bg: "from-[#c9a962] to-[#8b6914]", border: "#D4AF37", icon: Crown }
  };

  const style = tierStyles[tier];
  const Icon = style.icon;

  return (
    <div className={`h-10 w-10 rounded-lg bg-gradient-to-br ${style.bg} border-2 flex items-center justify-center shadow-lg`}
         style={{ borderColor: style.border }}>
      <Icon className="h-5 w-5 text-white" />
    </div>
  );
}

// Roman name generator for demo
const romanNames = [
  { praenomen: "Marcus", nomen: "Aurelius", cognomen: "Scipio", legion: "I", tier: "elite" as const },
  { praenomen: "Lucius", nomen: "Seneca", cognomen: "Cato", legion: "II", tier: "plus" as const },
  { praenomen: "Gaius", nomen: "Julius", cognomen: "Caesar", legion: "III", tier: "elite" as const },
  { praenomen: "Quintus", nomen: "Fabius", cognomen: "Maximus", legion: "IV", tier: "lobby" as const },
  { praenomen: "Publius", nomen: "Cornelius", cognomen: "Tacitus", legion: "V", tier: "plus" as const }
];

// Legion badge component
function LegionBadge({ legion }: { legion: string }) {
  return (
    <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-[#D4AF37]/20 text-[#D4AF37] text-[9px] font-cinzel font-bold">
      {legion}
    </span>
  );
}

export default function ForumFeed() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      type: "post",
      romanName: { praenomen: "Marcus", nomen: "Aurelius", cognomen: "Scipio" },
      legion: "Legio I Invicta",
      legionBadge: "I",
      tier: "elite" as const,
      target: "Codex Philosophia",
      time: "2 horae ago",
      content: "Today while contemplating Stoicism, I realized worrying about things we cannot control only consumes mental energy. What are your favorite practices for this?",
      respect: 342,
      comments: 54,
      respected: false,
    },
    {
      id: 2,
      type: "article",
      romanName: { praenomen: "Lucius", nomen: "Seneca", cognomen: "Cato" },
      legion: "Legio II Praetoria",
      legionBadge: "II",
      tier: "plus" as const,
      target: "Atrium Publicus",
      time: "5 horae ago",
      title: "A Guide to Deep Work and Enhancing Focus",
      readTime: "8 min read",
      content: "In a world of constant notifications and distractions, focusing is harder than ever. This article summarizes Cal Newport's Deep Work concept and how to integrate it into your daily routine...",
      respect: 1240,
      comments: 108,
      respected: true,
    },
    {
      id: 3,
      type: "post",
      romanName: { praenomen: "Gaius", nomen: "Julius", cognomen: "Caesar" },
      legion: "Legio III Aquila",
      legionBadge: "III",
      tier: "elite" as const,
      target: "Mercatura",
      time: "8 horae ago",
      content: "The biggest mistake when building your first venture is not launching before the product is perfect. The sooner you understand the MVP concept, the faster you will grow.",
      respect: 890,
      comments: 120,
      respected: false,
    }
  ]);

  const toggleRespect = (id: number) => {
    setPosts(prev => prev.map(p => {
      if (p.id !== id) return p;
      return { 
        ...p, 
        respected: !p.respected, 
        respect: p.respect + (p.respected ? -1 : 1) 
      };
    }));
  };

  return (
    <div className="flex w-full flex-col gap-6 py-2 px-1">
      {/* Create Post Box */}
      <div className="flex flex-col gap-3 rounded-xl border border-[#D4AF37]/20 bg-gradient-to-br from-[#050505] to-[#0a0a0a] p-4">
        <div className="flex gap-3">
          <SigillumAvatar tier="elite" legion="I" />
          <div className="flex w-full flex-col gap-3">
            {/* Target Selection */}
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 rounded-full border border-[#D4AF37]/20 bg-[#080808] px-3 py-1 text-xs font-medium text-[#D4AF37] transition-colors hover:bg-[#0a0a0a] font-cinzel">
                Atrium Publicus
                <ChevronDown className="h-3 w-3" />
              </button>
              <span className="text-[#4b5563] text-xs">•</span>
              <span className="text-[#6b7280] text-xs font-cinzel">Share your wisdom</span>
            </div>
            
            <textarea 
              placeholder="Quid didicisti hodie? (What did you learn today?)" 
              className="w-full resize-none bg-transparent text-lg text-[#d1d5db] placeholder:text-[#374151] focus:outline-none min-h-[60px] font-cinzel"
            ></textarea>
            
            <div className="flex items-center justify-between border-t border-[#D4AF37]/10 pt-3">
              <div className="flex items-center gap-2">
                <button className="flex h-8 w-8 items-center justify-center rounded-full text-[#6b7280] transition-colors hover:bg-[#D4AF37]/10 hover:text-[#D4AF37]">
                  <ImageIcon className="h-5 w-5" />
                </button>
                <button className="flex h-8 w-8 items-center justify-center rounded-full text-[#6b7280] transition-colors hover:bg-[#D4AF37]/10 hover:text-[#D4AF37]">
                  <BookOpen className="h-5 w-5" />
                </button>
                <button className="flex h-8 w-8 items-center justify-center rounded-full text-[#6b7280] transition-colors hover:bg-[#D4AF37]/10 hover:text-[#D4AF37]">
                  <Sparkles className="h-5 w-5" />
                </button>
              </div>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-full bg-gradient-to-r from-[#D4AF37]/20 via-[#D4AF37]/10 to-[#D4AF37]/20 border border-[#D4AF37]/30 px-5 py-2 text-sm font-medium text-[#D4AF37] transition-all hover:border-[#D4AF37]/50 font-cinzel"
              >
                Proclaim
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Feed */}
      <div className="flex flex-col gap-4">
        {posts.map((post) => (
          <div key={post.id} className="flex flex-col rounded-lg border border-[#0f0f0f] bg-[#050505] transition-all hover:border-[#1a1a1a]">
            {/* Content */}
            <div className="p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <SigillumAvatar tier={post.tier} legion={post.legionBadge} />
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-[#e8e8e8] hover:underline cursor-pointer font-cinzel tracking-wide">
                        {post.romanName.praenomen} {post.romanName.nomen} {post.romanName.cognomen}
                      </span>
                      <LegionBadge legion={post.legionBadge} />
                      <span className="text-[#1f2937]">•</span>
                      <span className="text-sm text-[#6b7280] font-cinzel">{post.time}</span>
                    </div>
                    <span className="text-xs font-medium text-[#4b5563] font-cinzel">{post.target}</span>
                  </div>
                </div>
                <button className="rounded-full p-2 text-[#6b7280] transition-colors hover:bg-[#D4AF37]/10 hover:text-[#D4AF37]">
                  <MoreHorizontal className="h-5 w-5" />
                </button>
              </div>
              
              {/* Article or Normal Post */}
              {post.type === "article" ? (
                <div className="mt-2 rounded-lg border border-[#D4AF37]/20 bg-gradient-to-br from-[#080808] to-[#050505] p-4">
                  <span className="mb-2 inline-flex items-center gap-1 rounded bg-[#D4AF37]/10 px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-[#D4AF37] font-cinzel">
                    <Scroll className="h-3 w-3" /> Codex • {post.readTime}
                  </span>
                  <h2 className="mb-2 text-xl font-medium tracking-tight text-[#e8e8e8] font-cinzel">
                    {post.title}
                  </h2>
                  <p className="mb-4 text-sm leading-relaxed text-[#4b5563]">
                    {post.content}
                  </p>
                  <button className="text-sm font-medium text-[#D4AF37] hover:text-[#E5C158] transition-colors font-cinzel">
                    Read full scroll
                  </button>
                </div>
              ) : (
                <p className="mb-2 text-[15px] leading-relaxed text-[#9ca3af]">
                  {post.content}
                </p>
              )}
            </div>

            {/* Action Bar - Roman Style */}
            <div className="flex justify-between px-5 pb-4 pt-1 sm:px-16">
              <button className="group flex items-center gap-2 text-[#6b7280] transition-colors hover:text-[#D4AF37]">
                <div className="flex h-8 w-8 items-center justify-center rounded-full group-hover:bg-[#D4AF37]/10">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <span className="text-sm font-medium font-cinzel">{post.comments}</span>
              </button>
              
              {/* Respect (like yerine) - Scroll ikonu */}
              <button 
                onClick={() => toggleRespect(post.id)}
                className={`group flex items-center gap-2 transition-colors ${post.respected ? 'text-[#D4AF37]' : 'text-[#6b7280] hover:text-[#D4AF37]'}`}
              >
                <div className={`flex h-8 w-8 items-center justify-center rounded-full group-hover:bg-[#D4AF37]/10 ${post.respected ? 'bg-[#D4AF37]/10' : ''}`}>
                  <Scroll className={`h-5 w-5 ${post.respected ? 'fill-[#D4AF37]' : ''}`} />
                </div>
                <span className="text-sm font-medium font-cinzel">{post.respect}</span>
                <span className="text-[10px] text-[#4b5563] font-cinzel uppercase hidden sm:inline">Respect</span>
              </button>

              <button className="group flex items-center gap-2 text-[#6b7280] transition-colors hover:text-[#D4AF37]">
                <div className="flex h-8 w-8 items-center justify-center rounded-full group-hover:bg-[#D4AF37]/10">
                  <Share className="h-5 w-5" />
                </div>
                <span className="text-[10px] text-[#4b5563] font-cinzel uppercase hidden sm:inline">Spread</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
