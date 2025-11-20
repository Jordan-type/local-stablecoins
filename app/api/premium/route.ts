import { NextRequest } from "next/server";
import { settlePayment, facilitator } from "thirdweb/x402";

import { thirdwebServerClient, celoMainnetTW } from "@/lib/thirdweb";
import { CUSD_TOKEN, USDC_TOKEN } from "@/lib/tokens";

export const runtime = "nodejs"; // x402 needs node runtime, not edge

const SERVER_WALLET = process.env.SERVER_WALLET_ADDRESS!;
if (!SERVER_WALLET) {
  throw new Error("SERVER_WALLET_ADDRESS env var is required");
}

// thirdweb "facilitator" – used by settlePayment
const thirdwebFacilitator = facilitator({
  client: thirdwebServerClient,
  serverWalletAddress: SERVER_WALLET,
});

// how much to charge (here: 10,000 units of 6-decimals token = 0.01)
const PRICE_AMOUNT = "10000";

function getPaymentToken(searchParams: URLSearchParams) {
  const token = (searchParams.get("token") || "cusd").toLowerCase();

  if (token === "usdc") {
    const addr = USDC_TOKEN?.addresses.mainnet;
    if (!addr) throw new Error("USDC mainnet address missing");
    return { symbol: "USDC", address: addr, decimals: 6 as const };
  }

  const addr = CUSD_TOKEN?.addresses.mainnet;
  if (!addr) throw new Error("cUSD mainnet address missing");
  return { symbol: "cUSD", address: addr, decimals: 18 as const };
}

export async function GET(request: NextRequest) {
  const paymentData = request.headers.get("x-payment") ?? undefined;

  const url = new URL(request.url);
  const paymentToken = getPaymentToken(url.searchParams);

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

  const result = await settlePayment({
    // must match the URL being called on the client
    resourceUrl: `${baseUrl}/api/premium?token=${paymentToken.symbol.toLowerCase()}`,
    method: "GET",
    paymentData,
    payTo: SERVER_WALLET,
    network: celoMainnetTW,
    price: {
      amount: PRICE_AMOUNT,
      asset: {
        // if omitted → native CELO; here we explicitly use cUSD
        address: paymentToken.address as `0x${string}`,
        decimals: paymentToken.decimals,
      },
    },
    facilitator: thirdwebFacilitator,
  });

  if (result.status === 200) {
    // ✅ Payment verified & settled – return premium content
    return Response.json({
      message: "Premium content",
      timestamp: Date.now(),
    });
  }

  // ❌ Payment required / failed
  return new Response(JSON.stringify(result.responseBody), {
    status: result.status,
    headers: result.responseHeaders,
  });
}
