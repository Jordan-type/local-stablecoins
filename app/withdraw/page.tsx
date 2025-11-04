"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useWeb3 } from "@/contexts/useWeb3";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { isAddress } from "viem";
import Link from "next/link";

export default function WithdrawPage() {
  const {
    address,
    isConnected,
    sendCUSD,
    sendCELO,
    ensureCorrectChain,
    isCUSDLoading,
    isCELOLoading,
    celoBalance,
    cUSDBalance,
  } = useWeb3();

  const [asset, setAsset] = useState<"cUSD" | "CELO">("cUSD");
  const [recipientAddress, setRecipientAddress] = useState("");
  const [amount, setAmount] = useState("0.1");
  const [error, setError] = useState<string | null>(null);

  const isValidRecipient =
    recipientAddress.trim() !== "" && isAddress(recipientAddress.trim());

  const isSending = isCUSDLoading || isCELOLoading;

  const format = (v: string) => {
    const n = parseFloat(v || "0");
    if (!Number.isFinite(n) || n === 0) return "0.00";
    if (n < 0.001) return "< 0.001";
    return n.toFixed(3);
  };

  const handleWithdraw = async () => {
    if (!address) return;

    const to = recipientAddress.trim();
    const value = Number(amount);

    if (!to || !isValidRecipient) {
      setError("Enter a valid recipient address.");
      return;
    }
    if (!amount || Number.isNaN(value) || value <= 0) {
      setError("Enter a valid amount greater than 0.");
      return;
    }

    const balanceNumber = Number(
      asset === "cUSD" ? cUSDBalance || "0" : celoBalance || "0"
    );
    if (!Number.isNaN(balanceNumber) && value > balanceNumber) {
      setError(`Insufficient ${asset} balance.`);
      return;
    }

    try {
      setError(null);
      await ensureCorrectChain();
      if (asset === "cUSD") {
        await sendCUSD(to, amount);
      } else {
        await sendCELO(to, amount);
      }
    } catch (e) {
      console.error(e);
      setError("Something went wrong, please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <main className="flex-1 p-4 space-y-6">
        <section className="border border-black rounded-lg p-4 space-y-4">
          <h1 className="text-lg font-semibold text-black">Withdraw</h1>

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
              <div className="flex items-center justify-between text-xs text-gray-600">
                <span>CELO: {format(celoBalance)}</span>
                <span>cUSD: {format(cUSDBalance)}</span>
              </div>

              {/* asset toggle */}
              <div className="inline-flex border border-black rounded text-xs overflow-hidden">
                <button
                  className={`px-3 py-1 ${
                    asset === "cUSD" ? "bg-black text-white" : "bg-white"
                  }`}
                  onClick={() => setAsset("cUSD")}
                >
                  cUSD
                </button>
                <button
                  className={`px-3 py-1 ${
                    asset === "CELO" ? "bg-black text-white" : "bg-white"
                  }`}
                  onClick={() => setAsset("CELO")}
                >
                  CELO
                </button>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-black mb-1">
                    Recipient (external wallet / exchange)
                  </label>
                  <Input
                    type="text"
                    value={recipientAddress}
                    onChange={(e) => setRecipientAddress(e.target.value)}
                    placeholder="0x…"
                    className={`w-full ${
                      !recipientAddress
                        ? "border-gray-300"
                        : isValidRecipient
                        ? "border-gray-300"
                        : "border-red-300"
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-black mb-1">
                    Amount ({asset})
                  </label>
                  <Input
                    type="number"
                    min="0"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full border-gray-300"
                  />
                </div>

                {error && (
                  <p className="text-[11px] text-red-600 mt-1">{error}</p>
                )}

                <Button
                  title={
                    isSending
                      ? "Withdrawing…"
                      : `Withdraw ${amount || "0"} ${asset}`
                  }
                  onClick={handleWithdraw}
                  disabled={isSending}
                  className="w-full bg-black text-white hover:bg-gray-800 disabled:opacity-50"
                />
              </div>
            </>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
