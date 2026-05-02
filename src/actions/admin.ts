"use server";
import { db } from "../lib/db";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

function requireFounder(userId: string | null) {
  if (!userId || userId !== process.env.FOUNDER_CLERK_ID) {
    throw new Error("Unauthorized access.");
  }
}

export async function approveUser(clerkId: string) {
  const { userId } = await auth();
  requireFounder(userId);
  await db.execute({
    sql: "UPDATE users SET status = 'active', tier = 'lobby' WHERE clerk_id = ?",
    args: [clerkId],
  });
  revalidatePath("/monitor");
}

export async function rejectUser(clerkId: string, formData: FormData) {
  const { userId } = await auth();
  requireFounder(userId);
  const reason = formData.get("reason") as string;
  try {
    // Try with rejection_reason column
    await db.execute({
      sql: "UPDATE users SET status = 'rejected', rejection_reason = ? WHERE clerk_id = ?",
      args: [reason || "No reason provided", clerkId],
    });
  } catch (e: any) {
    // Fallback: update without rejection_reason column
    console.log("Reject with rejection_reason failed (column may not exist), using fallback:", e?.message || e);
    try {
      await db.execute({
        sql: "UPDATE users SET status = 'rejected' WHERE clerk_id = ?",
        args: [clerkId],
      });
    } catch (e2) {
      console.error("Reject fallback also failed:", e2);
      throw e2;
    }
  }
  revalidatePath("/monitor");
}

export async function unrejectUser(clerkId: string) {
  const { userId } = await auth();
  requireFounder(userId);
  try {
    // Try with rejection_reason column
    await db.execute({
      sql: "UPDATE users SET status = 'active', tier = 'lobby', rejection_reason = NULL WHERE clerk_id = ?",
      args: [clerkId],
    });
  } catch (e: any) {
    // Fallback: update without rejection_reason column
    console.log("Unreject with rejection_reason failed (column may not exist), using fallback:", e?.message || e);
    try {
      await db.execute({
        sql: "UPDATE users SET status = 'active', tier = 'lobby' WHERE clerk_id = ?",
        args: [clerkId],
      });
    } catch (e2) {
      console.error("Unreject fallback also failed:", e2);
      throw e2;
    }
  }
  revalidatePath("/monitor");
}

export async function deleteUser(clerkId: string) {
  const { userId } = await auth();
  requireFounder(userId);
  await db.execute({
    sql: "DELETE FROM users WHERE clerk_id = ?",
    args: [clerkId],
  });
  revalidatePath("/monitor");
}
