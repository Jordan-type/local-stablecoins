"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";

import { useWeb3 } from "@/contexts/useWeb3";

import { thirdwebBrowserClient } from "@/lib/thirdweb";
import { ConnectButton, useActiveWallet } from "thirdweb/react";
import { wrapFetchWithPayment } from "thirdweb/x402";

type PremiumModalState =
  | null
  | {
      title: string;
      message: string;
    };

export default function AccountsPage() {
  // wagmi / miniapp account (your existing logic)
  const { address, isConnected, celoBalance, cUSDBalance } = useWeb3();

  // thirdweb wallet for x402
  const wallet = useActiveWallet();

  const [mounted, setMounted] = useState(false);
  const [premiumModal, setPremiumModal] = useState<PremiumModalState>(null);

  useEffect(() => setMounted(true), []);

  const format = (v: string) => {
    const n = parseFloat(v || "0");
    if (!Number.isFinite(n) || n === 0) return "0.00";
    if (n < 0.001) return "< 0.001";
    return n.toFixed(3);
  };

  const handleAccessPremium = async () => {
    if (!wallet) return;

    try {
      // amount here should match the price in app/api/premium/route.ts
      const fetchWithPay = wrapFetchWithPayment(
        fetch,
        thirdwebBrowserClient,
        wallet,
        BigInt(10_000) // 10,000 units (e.g. 0.01 of a 6-dec token)
      );

      // You can switch to ?token=usdc if you support both on the server
      const res = await fetchWithPay("/api/premium?token=cusd");

      let data: any = null;
      try {
        data = await res.json();
      } catch {
        // ignore JSON parse errors, we'll fall back to generic message
      }

      console.log("Premium response", data);

      // x402 error shape: { x402Version, error, errorMessage, accepts }
      if (!res.ok || (data && data.error)) {
        const code = data?.error as string | undefined;
        const apiMessage = data?.errorMessage as string | undefined;

        let title = "Payment failed";
        let message =
          apiMessage ||
          "Something went wrong while processing your payment. Please try again.";

        if (code === "insufficient_funds") {
          // nicer copy for the case you're seeing now
          message =
            "You don’t have enough funds in your connected wallet to pay for this content.\n\n" +
            "Please top up your cUSD / USDC on Celo and try again.";
        }

        setPremiumModal({ title, message });
        return;
      }

      // success: show a small success modal instead of a raw alert
      setPremiumModal({
        title: "Payment successful",
        message: "You’ve unlocked the premium content. 🎉",
      });
    } catch (err) {
      console.error("Error during x402 payment:", err);
      setPremiumModal({
        title: "Unexpected error",
        message:
          "Something went wrong while talking to the payment server. Please try again in a moment.",
      });
    }
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <Header />
        <main className="flex-1 p-4">
          <p className="text-sm text-gray-600">Loading account…</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1 p-4 space-y-6">
        {/* ----- Existing account card ----- */}
        <section className="border border-black rounded-lg p-4 space-y-3">
          <h1 className="text-lg font-semibold text-black">Account</h1>

          {!isConnected ? (
            <p className="text-sm text-gray-600">
              No wallet connected. Go to{" "}
              <Link href="/" className="underline">
                Home
              </Link>{" "}
              to connect.
            </p>
          ) : (
            <>
              <div>
                <p className="text-xs text-gray-500 mb-1">Address</p>
                <p className="font-mono text-xs break-all text-black">
                  {address}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="border border-gray-200 rounded p-3">
                  <p className="text-xs text-gray-500 mb-1">CELO Balance</p>
                  <p className="font-semibold text-black text-lg">
                    {format(celoBalance)}
                  </p>
                </div>
                <div className="border border-gray-200 rounded p-3">
                  <p className="text-xs text-gray-500 mb-1">cUSD Balance</p>
                  <p className="font-semibold text-black text-lg">
                    {format(cUSDBalance)}
                  </p>
                </div>
              </div>

              <Button
                title="Send funds"
                onClick={() => (window.location.href = "/")}
                className="w-full bg-black text-white hover:bg-gray-800"
              >
                Send funds
              </Button>
            </>
          )}
        </section>

        {/* ----- x402 premium section ----- */}
        <section className="border border-black rounded-lg p-4 space-y-4">
          <h2 className="text-base font-semibold text-black">
            Premium features (x402)
          </h2>

          {!wallet ? (
            <div className="space-y-2">
              <p className="text-sm text-gray-600">
                Connect a wallet to pay with thirdweb x402.
              </p>
              <ConnectButton client={thirdwebBrowserClient} />
            </div>
          ) : (
            <>
              <p className="text-sm text-gray-600">
                You are connected as{" "}
                <span className="font-mono text-xs">
                  {wallet.getAccount()?.address}
                </span>
              </p>
              <Button
                title="Pay to access premium content"
                onClick={handleAccessPremium}
                className="w-full bg-black text-white hover:bg-gray-800"
              >
                Pay to access premium content
              </Button>
            </>
          )}
        </section>
      </main>

      <Footer />

      {/* ---- Simple modal for x402 results ---- */}
      {premiumModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white border border-black rounded-lg p-4 max-w-sm w-full mx-4">
            <h3 className="text-sm font-semibold text-black mb-2">
              {premiumModal.title}
            </h3>
            <p className="text-sm text-gray-700 mb-4 whitespace-pre-line">
              {premiumModal.message}
            </p>
            <div className="flex justify-end gap-2">
              <Button
                title="Close"
                onClick={() => setPremiumModal(null)}
                className="px-3 py-1 text-xs bg-white border border-black text-black hover:bg-gray-100"
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
