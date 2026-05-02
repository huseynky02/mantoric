import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db } from "../../lib/db";
import Header from "../../components/layout/Header";
import LeftSidebar from "../../components/layout/LeftSidebar";
import RightSidebar from "../../components/layout/RightSidebar";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { userId } = await auth();

  // Redirect to home if not signed in (will trigger sign-in via proxy)
  if (!userId) redirect("/");

  // Check if user exists in database
  let user = null;
  try {
    const result = await db.execute({
      sql: "SELECT * FROM users WHERE clerk_id = ?",
      args: [userId],
    });
    user = result.rows[0] ?? null;
  } catch (e) {
    console.error("DB query error:", e);
  }

  // No application on file, redirect to apply
  if (!user || !user.alias) {
    redirect("/apply");
  }

  // Application pending, redirect to pending page
  if (user.status === "pending") {
    redirect("/pending");
  }

  // Application rejected, redirect to home with rejected param
  if (user.status === "rejected") {
    redirect("/?rejected=true");
  }

  // User is active, render the dashboard
  return (
    <div className="min-h-full flex flex-col bg-[#000000] text-[#374151] tracking-wide">
      <Header />
      <div className="flex w-full flex-1 pt-14">
        <aside className="hidden h-[calc(100vh-3.5rem)] w-[260px] flex-shrink-0 sticky top-14 overflow-y-auto border-r border-[#0f0f0f] bg-[#050505] lg:block">
          <LeftSidebar />
        </aside>
        <main className="flex-1 w-full max-w-[1400px] px-4 py-8 mx-auto sm:px-8">
          {children}
        </main>
        <aside className="hidden h-[calc(100vh-3.5rem)] w-[320px] flex-shrink-0 sticky top-14 overflow-y-auto border-l border-[#0f0f0f] bg-[#050505] xl:block">
          <RightSidebar />
        </aside>
      </div>
    </div>
  );
}
