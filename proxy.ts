import { NextResponse, type NextRequest } from "next/server";
import { puppies } from "@/data/puppies";

const SLUGS = new Set(puppies.map((p) => p.slug));

/**
 * With Cache Components, unknown dynamic params render on request and the
 * page's notFound() arrives after the 200 status has streamed. Catch unknown
 * puppy slugs up front and rewrite them to a missing route so the response is
 * a real 404 (rendered by app/not-found.tsx).
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (slug && !SLUGS.has(decodeURIComponent(slug))) {
    return NextResponse.rewrite(new URL("/_not-found-puppy", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/puppies/:slug+",
};
