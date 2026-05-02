import Link from "next/link";
import { currentUser } from "@clerk/nextjs/server";
import { UserButton } from "@clerk/nextjs";

export default async function PendingPage() {
  const user = await currentUser();

  return (
    <div className="min-h-screen bg-[#000000] flex flex-col items-center justify-center text-center px-6 relative">
      {/* Top right profile card */}
      {user && (
        <div className="absolute top-6 right-6 z-20">
          <UserButton />
        </div>
      )}

      <div className="relative z-10 flex flex-col items-center gap-10 max-w-md">
        {/* Label */}
        <p className="text-[#374151] text-xs tracking-[0.3em] uppercase">Status</p>
        
        {/* Divider */}
        <div className="h-px w-16 bg-[#050505]" />

        {/* Title */}
        <div className="flex flex-col gap-4">
          <h1 className="font-serif text-3xl md:text-4xl font-light tracking-wide text-[#e8e8e8]">
            Under Review
          </h1>
          <p className="text-[#6b7280] text-sm font-light leading-relaxed">
            Your application has been received and is being reviewed by the council.
          </p>
        </div>

        {/* Status indicator */}
        <div className="flex items-center gap-3 px-6 py-3 border border-[#0f0f0f] rounded-full">
          <span className="w-2 h-2 bg-amber-500/60 rounded-full animate-pulse"></span>
          <span className="text-xs text-[#6b7280] tracking-wider uppercase">Pending</span>
        </div>

        {/* Divider */}
        <div className="h-px w-16 bg-[#050505]" />
        
        {/* Back link */}
        <Link 
          href="/" 
          className="text-[#374151] text-xs tracking-[0.2em] uppercase hover:text-[#1f2937] transition-colors"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
