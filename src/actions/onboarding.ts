"use server";
import { db } from "../lib/db";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export async function submitApplication(formData: FormData) {
  const session = await auth();
  const userId = session.userId;
  
  if (!userId) {
    throw new Error("Authentication required. Please sign in.");
  }

  // Get all form data
  const fullName = formData.get("full_name") as string;
  const birthDate = formData.get("birth_date") as string;
  const email = formData.get("email") as string;
  const beliefSystem = formData.get("belief_system") as string;
  const expertise = formData.getAll("expertise") as string[];
  const dailyActivityHours = formData.get("daily_activity_hours") as string;
  const readingHabit = formData.get("reading_habit") as string;
  const motivation = formData.get("motivation") as string;
  const contribution = formData.get("contribution") as string;
  const selfIntro = formData.get("self_intro") as string;
  const willEmotion = formData.get("will_emotion") as string;
  const faithDefense = formData.get("faith_defense") as string;
  
  // Roman name selection
  const namePrefix = formData.get("name_prefix") as string;
  const nameMiddle = formData.get("name_middle") as string;
  const nameSuffix = formData.get("name_suffix") as string;

  // Validate required fields
  if (!fullName || !birthDate || expertise.length === 0 || !dailyActivityHours || !readingHabit ||
      !motivation || !contribution || !selfIntro || !willEmotion || !faithDefense ||
      !namePrefix || !nameMiddle || !nameSuffix) {
    throw new Error("Lütfen tüm zorunlu alanları doldurun.");
  }

  // Validate text length
  if (motivation.length < 100 || contribution.length < 100 || selfIntro.length < 150 || 
      willEmotion.length < 100 || faithDefense.length < 100) {
    throw new Error("Lütfen tüm açık uçlu soruları minimum karakter sayısıyla cevaplayın.");
  }

  // Create alias from Roman name selection
  const alias = `${namePrefix} ${nameMiddle} ${nameSuffix}`;

  try {
    await db.execute({
      sql: `INSERT INTO users (
        id, clerk_id, email, alias, 
        full_name, birth_date, belief_system, expertise, daily_activity_hours, reading_habit,
        motivation, contribution, self_intro, will_emotion, faith_defense,
        name_prefix, name_middle, name_suffix, has_selected_name,
        status, tier
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 'pending', 'lobby')`,
      args: [
        userId, userId, email, alias,
        fullName, birthDate, beliefSystem || null, expertise.join(","), dailyActivityHours, readingHabit,
        motivation, contribution, selfIntro, willEmotion, faithDefense,
        namePrefix, nameMiddle, nameSuffix
      ]
    });
  } catch(e: any) {
    console.error("DB Error", e);
    const errorMsg = e?.message || String(e);
    
    // Check if user already exists
    if (errorMsg.includes("UNIQUE constraint failed") || errorMsg.includes("PRIMARY KEY") || 
        errorMsg.includes("already exists") || errorMsg.includes("Duplicate entry")) {
      throw new Error("You have already submitted an application. Please check your status.");
    }
    
    // Fallback without new columns if they don't exist
    if (errorMsg.includes("no such column") || errorMsg.includes("has_no_columns_named")) {
      try {
        await db.execute({
          sql: `INSERT INTO users (id, clerk_id, email, alias, status, tier)
                VALUES (?, ?, ?, ?, 'pending', 'lobby')`,
          args: [userId, userId, email, alias]
        });
      } catch (e2: any) {
        const fallbackErr = e2?.message || String(e2);
        if (fallbackErr.includes("UNIQUE") || fallbackErr.includes("PRIMARY KEY")) {
          throw new Error("You have already submitted an application.");
        }
        throw new Error("Database error: " + fallbackErr);
      }
    } else {
      throw new Error("Database error: " + errorMsg);
    }
  }

  // Redirect if successful
  redirect("/pending");
}
