import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db } from "../../lib/db";
import MonitorClient from "./MonitorClient";

export default async function MonitorPage() {
  // Server-side authentication check
  const { userId } = await auth();

  // If not signed in, redirect to home
  if (!userId) {
    redirect("/");
  }

  // Only founder can access - check server-side env variable
  if (userId !== process.env.FOUNDER_CLERK_ID) {
    redirect("/");
  }

  // Fetch all users from database and convert to plain objects
  let allUsers: any[] = [];
  try {
    const result = await db.execute("SELECT * FROM users ORDER BY created_at DESC");
    // Convert Row objects to plain objects for Client Component serialization
    allUsers = result.rows.map(row => ({ ...row }));
  } catch (e) {
    console.error("Monitor query error:", e);
  }

  const pending = allUsers.filter((u: any) => u.status === "pending");
  const active = allUsers.filter((u: any) => u.status === "active");
  const rejected = allUsers.filter((u: any) => u.status === "rejected");

  return (
    <MonitorClient
      allUsers={allUsers}
      pending={pending}
      active={active}
      rejected={rejected}
    />
  );
}
