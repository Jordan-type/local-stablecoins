"use client";

import { useState } from "react";
import { STABLE_TOKENS } from "@/lib/tokens";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useWeb3 } from "@/contexts/useWeb3";

// Simple list of assets we allow in the swap UI
// CELO + all stable tokens from your tokens list
const SWAP_ASSETS = [
  { key: "CELO", label: "CELO" },
  ...STABLE_TOKENS.map((t) => ({ key: t.key, label: t.label })),
];

export default function SwapCard() {
  const { celoBalance, cUSDBalance } = useWeb3();

  const [fromKey, setFromKey] = useState<string>("cUSD");
  const [toKey, setToKey] = useState<string>("CELO");
  const [amountIn, setAmountIn] = useState<string>("1.0");
  const [error, setError] = useState<string | null>(null);

  const fromAsset = SWAP_ASSETS.find((a) => a.key === fromKey)!;
  const toAsset = SWAP_ASSETS.find((a) => a.key === toKey)!;

  const formatBalance = (value: string | undefined) => {
    const num = parseFloat(value || "0");
    if (!Number.isFinite(num) || num === 0) return "0.00";
    if (num < 0.001) return "< 0.001";
    return num.toFixed(3);
  };

  // For now we only know balances for CELO + cUSD via useWeb3
  const displayBalance =
    fromKey === "CELO"
      ? formatBalance(celoBalance)
      : fromKey === "cUSD"
      ? formatBalance(cUSDBalance)
      : "—";

  const handleFlip = () => {
    setFromKey(toKey);
    setToKey(fromKey);
  };

  const handleSwapClick = async () => {
    const value = Number(amountIn);

    if (!amountIn || Number.isNaN(value)) {
      setError("Please enter a valid number.");
      return;
    }
    if (value <= 0) {
      setError("Amount must be greater than 0.");
      return;
    }
    if (fromKey === toKey) {
      setError("Choose two different assets to swap.");
      return;
    }

    // 🔁  SWAP LOGIC GOES HERE
    // This is UI-only for now.
    // Later we’ll plug in a useMentoSwap() hook that:
    // - Picks the right Mento pool / path
    // - Approves tokens if needed (ERC20)
    // - Calls the Mento exchange contract.
    console.log(
      "Swap requested:",
      amountIn,
      fromAsset.key,
      "→",
      toAsset.key
    );

    setError("Swap on-chain not wired yet – UI only for now.");
  };

  return (
    <section className="border border-black rounded-lg p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-black">Swap</h2>
          <p className="text-xs text-gray-600">
            Swap between CELO and Celo stablecoins (Mento integration coming
            next).
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {/* From / To selectors */}
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <label className="block text-xs font-medium text-black mb-1">
              From
            </label>
            <select
              className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
              value={fromKey}
              onChange={(e) => setFromKey(e.target.value)}
            >
              {SWAP_ASSETS.map((a) => (
                <option key={a.key} value={a.key}>
                  {a.label}
                </option>
              ))}
            </select>
            <p className="text-[11px] text-gray-500 mt-1">
              Balance: {displayBalance} {fromAsset.label}
            </p>
          </div>

          <button
            type="button"
            onClick={handleFlip}
            className="mb-1 px-2 py-1 border border-black rounded text-[11px]"
          >
            ⇅
          </button>

          <div className="flex-1">
            <label className="block text-xs font-medium text-black mb-1">
              To
            </label>
            <select
              className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
              value={toKey}
              onChange={(e) => setToKey(e.target.value)}
            >
              {SWAP_ASSETS.map((a) => (
                <option key={a.key} value={a.key}>
                  {a.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Amount */}
        <div>
          <label className="block text-xs font-medium text-black mb-1">
            Amount ({fromAsset.label})
          </label>
          <Input
            type="number"
            min="0"
            value={amountIn}
            onChange={(e) => setAmountIn(e.target.value)}
            className="w-full border-gray-300"
          />
        </div>

        {error && (
          <p className="text-[11px] text-red-600 mt-1 whitespace-pre-line">
            {error}
          </p>
        )}

        <Button
          title={`Swap ${amountIn || "0"} ${fromAsset.label} → ${
            toAsset.label
          }`}
          onClick={handleSwapClick}
          className="w-full bg-black text-white hover:bg-gray-800 disabled:opacity-50"
        />
      </div>
    </section>
  );
}
