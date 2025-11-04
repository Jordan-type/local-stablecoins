"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useWeb3 } from "@/contexts/useWeb3";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AccountsPage() {
  const { address, isConnected, celoBalance, cUSDBalance } = useWeb3();

  const format = (v: string) => {
    const n = parseFloat(v || "0");
    if (!Number.isFinite(n) || n === 0) return "0.00";
    if (n < 0.001) return "< 0.001";
    return n.toFixed(3);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <main className="flex-1 p-4 space-y-6">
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
              />
            </>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
