import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import * as routes from "@/lib/routes";

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const hasCookies = request.cookies.has("refreshToken");

  // Define public routes first
  const isJobs = pathname.startsWith(routes.jobsRoutes);
  const isPublicAuth = routes.publicAuthRoutes.includes(pathname);
  const isInterview = pathname.startsWith(routes.interviewRoutes);
  const isJobPosting = pathname.startsWith(routes.jobPostingRoutes);

  // If the route is public, allow access
  if (isJobs || isPublicAuth || isInterview || isJobPosting) {
    return NextResponse.next();
  }

  const isLanding = pathname === routes.landingRoute;
  const isAuth = routes.authRoutes.includes(pathname);

  // Redirect authenticated users from landing/auth pages
  if ((isLanding || isAuth) && hasCookies) {
    return NextResponse.redirect(
      new URL(routes.DEFAULT_REDIRECT, request.nextUrl),
    );
  }

  // Check if route is protected
  const isProtected = !isLanding && !isAuth;
  
  // Redirect unauthenticated users from protected routes
  if (isProtected && !hasCookies) {
    return NextResponse.redirect(new URL("/auth/login", request.nextUrl));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};
