"use client";

import { Search, Bell, Feather, MessageCircle } from "lucide-react";
import { UserButton } from "@clerk/nextjs";

export default function Header() {
  return (
    <header className="fixed top-0 z-50 flex h-16 w-full items-center justify-between border-b border-[#0a0a0a] bg-[#000000]/90 px-6 backdrop-blur-md">
      <div className="flex items-center gap-6">
        <a href="/dashboard" className="flex items-center gap-2 cursor-pointer group">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0a0a0a] text-[#e8e8e8] transition-transform group-hover:scale-105">
            <Feather className="h-5 w-5" />
          </div>
          <span className="hidden text-xl font-light tracking-wide text-[#e8e8e8] md:block font-serif">mantoric</span>
        </a>
      </div>
      
      {/* Center Search & Navigation */}
      <div className="hidden max-w-2xl flex-1 items-center justify-center gap-8 md:flex">
        <nav className="flex gap-6 text-sm font-medium font-cinzel tracking-wide">
          <a href="/dashboard" className="text-[#c9a962] transition-colors hover:text-[#e8e8e8]">Atrium</a>
          <a href="#" className="text-[#6b7280] hover:text-[#9ca3af] transition-colors">Codex</a>
          <a href="#" className="text-[#6b7280] hover:text-[#9ca3af] transition-colors">Legions</a>
        </nav>
        <div className="relative w-64 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#c9a962]/50 group-focus-within:text-[#c9a962] transition-colors" />
          <input
            type="text"
            placeholder="Search the archives..."
            className="h-9 w-full rounded-full border border-[#c9a962]/20 bg-[#050505] pl-10 pr-4 text-sm text-[#9ca3af] focus:border-[#c9a962]/40 focus:outline-none transition-all hover:bg-[#0f0f0f] font-cinzel"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        <button className="hidden rounded-full p-2 text-[#6b7280] transition-colors hover:bg-[#0a0a0a] hover:text-[#9ca3af] md:block">
          <MessageCircle className="h-5 w-5" />
        </button>
        <button className="rounded-full p-2 text-[#6b7280] transition-colors hover:bg-[#0a0a0a] hover:text-[#9ca3af] relative">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500/80 border-2 border-[#0a0a0a]"></span>
        </button>
        <div className="flex items-center">
          <UserButton 
            appearance={{
              elements: {
                avatarBox: "h-8 w-8 rounded-full"
              }
            }}
          />
        </div>
      </div>
    </header>
  );
}
