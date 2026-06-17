import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Next.js 16 renamed `middleware` → `proxy` (file + exported fn). Defaults to the
// Node.js runtime. This is an OPTIMISTIC gate: it only checks for the presence of
// an Auth.js session cookie and redirects to /login if missing. The authoritative
// check (validate session + load account status/role) happens in the gated pages
// via `auth()` — see app/portal/page.tsx. Keeping `pg` out of the proxy bundle.
const SESSION_COOKIES = [
  "authjs.session-token", // dev / http
  "__Secure-authjs.session-token", // prod / https
];

export function proxy(request: NextRequest) {
  const hasSession = SESSION_COOKIES.some((name) => request.cookies.has(name));
  if (hasSession) return NextResponse.next();

  const url = new URL("/login", request.url);
  url.searchParams.set("callbackUrl", request.nextUrl.pathname);
  return NextResponse.redirect(url);
}

export const config = {
  // Optimistic cookie gate for authed areas. `/onboarding` is added in P2 when the
  // existing public onboarding page is repurposed into the gated wizard.
  matcher: ["/portal/:path*", "/admin/:path*", "/desk/:path*"],
};
