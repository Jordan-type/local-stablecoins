"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useWeb3 } from "@/contexts/useWeb3";
import Link from "next/link";

export default function TransactionsPage() {
  const { address, isConnected, txHistory } = useWeb3();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const history = txHistory ?? [];
  console.log("txHistory in page", history);

  const explorerBase = "https://celo-sepolia.blockscout.com";

    // Avoid SSR / hydration mismatch
  if (!mounted) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <Header />
        <main className="flex-1 p-4">
          <p className="text-sm text-gray-600">Loading activity…</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1 p-4 space-y-6">
        <section className="border border-black rounded-lg p-4 space-y-3">
          <h1 className="text-lg font-semibold text-black">Activity</h1>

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
              {/* wallet summary */}
              <div className="border border-gray-200 rounded p-3 text-sm bg-gray-50">
                <p className="text-xs text-gray-500 mb-1">Connected address</p>
                <p className="font-mono text-xs text-black break-all">
                  {address}
                </p>
                <p className="text-[11px] text-gray-500 mt-2">
                  View full history on{" "}
                  <a
                    href={`${explorerBase}/address/${address}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    Celo Sepolia explorer
                  </a>
                  .
                </p>
              </div>

              {/* tx history from this miniapp */}
              <div className="space-y-2">
                <h2 className="text-sm font-semibold text-black">
                  Recent miniapp transactions
                </h2>

                {history.length === 0 ? (
                  <p className="text-sm text-gray-600">
                    No transactions yet from this miniapp. Send CELO or cUSD on
                    the Home page to see them here.
                  </p>
                ) : (
                  <ul className="space-y-3 text-sm">
                    {history.map((tx) => (
                      <li
                        key={tx.hash}
                        className="border border-gray-200 rounded p-3"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-medium text-black">
                            {tx.asset} transfer
                          </p>
                          <p className="text-[11px] text-gray-500">
                            {new Date(tx.createdAt).toLocaleString()}
                          </p>
                        </div>
                        <a
                          href={`${explorerBase}/tx/${tx.hash}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline text-gray-600 hover:text-black break-all"
                        >
                          {tx.hash}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
