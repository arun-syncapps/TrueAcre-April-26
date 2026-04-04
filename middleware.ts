import { NextRequest, NextResponse } from "next/server";

/**
 * Next.js Edge Middleware.
 *
 * Runs before every matched request and adds security response headers.
 * Keeps the matcher narrow so it only runs on page and API routes, not
 * on static assets which Next.js serves independently.
 */
export function middleware(request: NextRequest): NextResponse {
  const response = NextResponse.next();

  // Security headers
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(self)"
  );

  // Content-Security-Policy — tightened for production; nonces would be ideal
  // but this base policy blocks the most common XSS vectors.
  response.headers.set(
    "Content-Security-Policy",
    [
      "default-src 'self'",
      // Next.js inline scripts / RSC hydration require 'unsafe-inline' until nonce support is added
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://*.posthog.com https://maps.googleapis.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' data: blob: https:",
      "connect-src 'self' https://*.posthog.com https://maps.googleapis.com https://maps.gstatic.com",
      "frame-src https://maps.google.com",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; ")
  );

  if (process.env.NODE_ENV === "production") {
    response.headers.set(
      "Strict-Transport-Security",
      "max-age=31536000; includeSubDomains"
    );
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static  (static files)
     * - _next/image   (image optimisation)
     * - favicon.ico
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
