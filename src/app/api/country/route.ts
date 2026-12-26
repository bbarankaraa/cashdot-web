import type { NextRequest } from "next/server";

/** Vercel adds the visitor's country to each request. Nothing is stored. */
export function GET(request: NextRequest) {
  return Response.json({ country: request.headers.get("x-vercel-ip-country") }, { headers: { "Cache-Control": "private, no-store" } });
}
