import { NextRequest, NextResponse } from "next/server";
import { isAdminSession } from "@/lib/admin-session";
import { securityHeaders } from "@/lib/security-headers";

function requestHost(req: NextRequest) {
  const raw = req.headers.get("x-forwarded-host") || req.headers.get("host") || "";
  return raw.split(",")[0]?.trim().split(":")[0]?.toLowerCase() ?? "";
}

function withSecurityHeaders(res: NextResponse) {
  for (const header of securityHeaders) {
    res.headers.set(header.key, header.value);
  }
  return res;
}

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Vercel's domain-level apex redirect never reaches the app, so those
  // responses only carry platform HSTS. When the apex is connected to this
  // deployment, keep the same 307 to www and attach the site security headers.
  if (requestHost(req) === "onelegb4theother.com") {
    const destination = req.nextUrl.clone();
    destination.protocol = "https:";
    destination.hostname = "www.onelegb4theother.com";
    destination.port = "";
    return withSecurityHeaders(NextResponse.redirect(destination, 307));
  }

  // Protect all /admin/* routes except /admin (login page) and /api/admin/login
  const isAdminProtected =
    pathname.startsWith("/admin/") ||
    (pathname.startsWith("/api/admin/") && !pathname.startsWith("/api/admin/login"));

  if (isAdminProtected) {
    const session = req.cookies.get("admin_session");
    if (!(await isAdminSession(session?.value))) {
      // For API routes, return 401
      if (pathname.startsWith("/api/")) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
      // For page routes, redirect to login
      return NextResponse.redirect(new URL("/admin", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/api/admin/:path*",
    {
      source: "/",
      has: [{ type: "host", value: "onelegb4theother.com" }],
    },
    {
      source: "/:path*",
      has: [{ type: "host", value: "onelegb4theother.com" }],
    },
  ],
};
