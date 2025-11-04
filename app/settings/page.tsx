"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useWeb3 } from "@/contexts/useWeb3";
import { useDisconnect } from "wagmi";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState } from "react";

export default function SettingsPage() {
  const { isConnected, needsChainSwitch, ensureCorrectChain } = useWeb3();
  const { disconnect } = useDisconnect();
  const [autoSwitch, setAutoSwitch] = useState(true);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <main className="flex-1 p-4 space-y-6">
        <section className="border border-black rounded-lg p-4 space-y-4">
          <h1 className="text-lg font-semibold text-black">Settings</h1>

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
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-black">
                      Auto switch to Celo testnet
                    </p>
                    <p className="text-xs text-gray-600">
                      When enabled, the app will try to switch your wallet to
                      Celo Alfajores when sending.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAutoSwitch((v) => !v)}
                    className={`w-10 h-5 rounded-full border border-black flex items-center px-1 text-[10px] ${
                      autoSwitch ? "bg-black text-white" : "bg-white"
                    }`}
                  >
                    <span
                      className={`h-3 w-3 rounded-full bg-white transform transition-transform ${
                        autoSwitch ? "translate-x-4" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                {needsChainSwitch && (
                  <Button
                    title="Switch to Celo testnet now"
                    onClick={ensureCorrectChain}
                    className="w-full bg-black text-white hover:bg-gray-800"
                  />
                )}

                <div className="pt-2 border-t border-gray-200 mt-2">
                  <p className="text-xs text-gray-600 mb-2">
                    Wallet & session
                  </p>
                  <Button
                    title="Disconnect wallet"
                    onClick={() => disconnect()}
                    className="w-full bg-white text-black border border-black hover:bg-gray-50"
                  />
                </div>
              </div>
            </>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
