import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Public routes
const isPublic = createRouteMatcher([
  "/",
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/api/webhook(.*)",
]);

// Onboarding & pending pages – signed in but not yet fully approved users
const isOnboarding = createRouteMatcher(["/apply(.*)", "/pending(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  // If public page, allow through
  if (isPublic(req)) return NextResponse.next();

  const { userId, redirectToSignIn } = await auth();

  // If not signed in, redirect to sign-in
  if (!userId) {
    return redirectToSignIn({ returnBackUrl: req.url });
  }

  // User is signed in; status check is done at server component level.
  // Proxy only provides auth protection. Status (pending/active/rejected) redirects
  // are handled in /dashboard/layout.tsx and /apply via server-side checks.
  return NextResponse.next();
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
