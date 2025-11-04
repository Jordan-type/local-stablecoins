import { NextResponse } from "next/server";

const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export async function GET() {
  return NextResponse.json({
    id: "celo-local-stablecoins",
    displayName: "Celo Local Stablecoins",
    description:"Send cUSD and explore Celo’s global & local stablecoins inside Farcaster.",
    iconUrl: `${APP_URL}/logo.svg`,
    homeUrl: `${APP_URL}/`,
    // optional: permissions / capabilities can go here later
  });
}
