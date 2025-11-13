import { RateLimiter } from "limiter";
import { NextResponse, NextRequest } from "next/server";

const limiters = new Map<string, RateLimiter>();

export async function rateLimiter(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") ?? "127.0.0.1";

  // CREATE A UNIQUE LIMITER FOR EACH IP
  if (!limiters.has(ip)) {
    const newLimiter = new RateLimiter({
      tokensPerInterval: 20,
      interval: "minute",
      fireImmediately: true
    });

    limiters.set(ip, newLimiter);
  }

  const limiter = limiters.get(ip)!;
  const remainingRequests = await limiter.removeTokens(1);

  if (remainingRequests < 0) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  return NextResponse.next();
}
