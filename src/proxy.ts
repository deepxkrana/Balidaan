import { NextResponse, type NextRequest } from "next/server";

// English is served without a prefix ("/martyrs"), Hindi under "/hi".
// Internally every page lives under app/[lang], so unprefixed paths are rewritten to /en.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/hi" || pathname.startsWith("/hi/")) return;

  // Canonical: /en/... → /...
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals, API routes and files with an extension (favicon, images…)
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
