import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { routeAccess } from "./lib/routes";
import { NextResponse } from "next/server";

const matchers = Object.keys(routeAccess).map((route) => ({
  matcher: createRouteMatcher([route]),
  allowedRoles: routeAccess[route],
}));

export default clerkMiddleware(async (auth, req) => {
  const { userId, sessionClaims } = await auth();

  console.log("URL:", req.nextUrl.pathname);
  console.log("User:", userId);
  console.log("Role:", sessionClaims?.metadata?.role);

  const url = new URL(req.url);

  // const role =
  //   (sessionClaims?.metadata?.role as string | undefined)?.toLowerCase() ??
  //   (userId ? "patient" : "sign-in");

  const role = sessionClaims?.metadata?.role ?? "patient";

  const matchingRoute = matchers.find(({ matcher }) => matcher(req));

  if (matchingRoute && !matchingRoute.allowedRoles.includes(role)) {
    // Redirect unauthorized roles to their respective default pages
    return NextResponse.redirect(new URL(`/${role}`, url.origin));
  }

  // Continue if the user is authorized
  return NextResponse.next();
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for Clerk's auto-proxy path
    "/__clerk/:path*",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
