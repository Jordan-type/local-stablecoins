"use client";

import { useEffect, useState } from "react";
import { isAddress } from "viem";
import { useConnect, useDisconnect } from "wagmi";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { useWeb3 } from "@/contexts/useWeb3";
import { useFarcasterMiniapp } from "@/lib/useFarcasterMiniapp";
import StablecoinTable from "@/components/StablecoinTable";
import SwapCard from "@/components/SwapCard";

export default function Home() {
  const [mounted, setMounted] = useState(false);

  const { sdk, isMiniapp, isReady } = useFarcasterMiniapp();

  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  const {
    address,
    isConnected,
    needsChainSwitch,
    ensureCorrectChain,
    sendCUSD,
    sendCELO,
    isCUSDLoading,
    isCELOLoading,
    cUSDTxHash,
    celoTxHash,
    celoBalance,
    cUSDBalance,
  } = useWeb3();

  const [asset, setAsset] = useState<"cUSD" | "CELO">("cUSD");
  const [amountToSend, setAmountToSend] = useState("0.1");
  const [recipientAddress, setRecipientAddress] = useState("");
  const [sendError, setSendError] = useState<string | null>(null);

  useEffect(() => setMounted(true), []);

  const formatBalance = (balance: string) => {
    const num = parseFloat(balance);
    if (!Number.isFinite(num) || num === 0) return "0.00";
    if (num < 0.001) return "< 0.001";
    return num.toFixed(3);
  };

  const isValidRecipient = recipientAddress.trim() === "" || isAddress(recipientAddress.trim());

  const recipientToShow = recipientAddress.trim() || address || "";
    const isSending = isCUSDLoading || isCELOLoading;

  const handleConnect = async () => {
    try {
      if (isMiniapp) {
        // Inside Farcaster → use Farcaster connector (index 0)
        if (connectors.length > 0) {
          await connect({ connector: connectors[0] });
        }
      } else {
        // Normal browser → prefer injected (MetaMask) at index 1
        const browserConnector = connectors[1] ?? connectors[0];

        if (browserConnector) {
          await connect({ connector: browserConnector });
        }
      }
    } catch (err) {
      console.error("Error connecting wallet:", err);
    }
  };
  
  const handleSend = async () => {
    if (!address) return;

    const to = recipientAddress.trim() || address;

    const value = Number(amountToSend);
    if (!amountToSend || Number.isNaN(value)) {
      setSendError("Please enter a valid number.");
      return;
    }
    if (value <= 0) {
      setSendError("Amount must be greater than 0.");
      return;
    }
    if (!isValidRecipient) {
      setSendError("Please enter a valid recipient address.");
      return;
    }

    // pick correct balance to compare with
    const balanceNumber = Number(
      asset === "cUSD" ? cUSDBalance || "0" : celoBalance || "0"
    );
    if (!Number.isNaN(balanceNumber) && value > balanceNumber) {
      setSendError(`Insufficient ${asset} balance.`);
      return;
    }

    try {
      setSendError(null);
      await ensureCorrectChain();
      if (asset === "cUSD") {
        await sendCUSD(to, amountToSend);
      } else {
        await sendCELO(to, amountToSend);
      }
    } catch (err) {
      console.error("Error sending:", err);
      setSendError("Something went wrong while sending. Please try again.");
    }
  };

  if (!mounted || !isReady) {
    return (
      <div className="p-4">
        <div className="text-center py-8 text-gray-600">Initializing…</div>
      </div>
    );
  }

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <Header />
        <main className="flex-1 p-4 flex flex-col items-center justify-center">
          <h1 className="text-xl font-semibold text-black mb-3">
            Celo Local Stablecoins
          </h1>
          <p className="text-gray-600 text-sm mb-6 text-center max-w-xs">
            {isMiniapp
              ? "Connect your Farcaster wallet to explore and send Celo stablecoins."
              : "Open this miniapp inside Farcaster or connect your wallet to continue."}
          </p>
          <Button
            title="Connect Wallet"
            onClick={handleConnect}
            className="w-full bg-black text-white hover:bg-gray-800"
          />
        </main>
        <Footer />
      </div>
    );
  }

  // Connected dashboard
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      {/* top wallet strip */}
      <div className="border-b border-gray-200 px-4 py-3 bg-gray-50">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 mb-1">Connected</p>
            <p className="font-mono text-xs text-black">
              {address?.slice(0, 6)}…{address?.slice(-4)}
            </p>
          </div>
          <button
            onClick={() => disconnect()}
            className="text-xs underline text-gray-600 hover:text-black"
          >
            Disconnect
          </button>
        </div>
      </div>

      {/* balances */}
      <div className="border-b border-gray-200 px-4 py-3 bg-gray-50">
        <div className="flex justify-between items-center gap-4">
          <div className="flex-1">
            <p className="text-xs text-gray-500 mb-1">CELO Balance</p>
            <p className="font-semibold text-black">
              {formatBalance(celoBalance)}
            </p>
          </div>
          <div className="flex-1 text-right">
            <p className="text-xs text-gray-500 mb-1">cUSD Balance</p>
            <p className="font-semibold text-black">
              {formatBalance(cUSDBalance)}
            </p>
          </div>
        </div>
      </div>

      {/* chain warning */}
      {needsChainSwitch && (
        <div className="border-b border-yellow-300 bg-yellow-50 px-4 py-2 text-xs flex items-center justify-between">
          <span className="text-black">
            Switch to Celo testnet to send transactions.
          </span>
          <button
            onClick={ensureCorrectChain}
            className="px-2 py-1 border border-black rounded text-[11px] font-medium"
          >
            Switch
          </button>
        </div>
      )}

      <main className="flex-1 p-4 space-y-6">
        {/* tx banner */}
        {cUSDTxHash && (
          <div className="border border-gray-200 rounded p-3 text-sm">
            <p className="font-medium text-black mb-1">
              Transaction submitted
            </p>
            <a
              href={`https://alfajores.celoscan.io/tx/${cUSDTxHash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-gray-600 hover:text-black text-xs"
            >
              View on explorer
            </a>
          </div>
        )}

        {/* quick send card */}
        <section className="border border-black rounded-lg p-4 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-black">
                Send {asset}
              </h2>
              <p className="text-xs text-gray-600">
                Transfer Celo’s {asset === "cUSD" ? "cUSD stablecoin" : "CELO"}{" "}
                to any address.
              </p>
            </div>

            {/* small toggle between cUSD / CELO */}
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
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-black mb-1">
                Recipient Address
              </label>
              <Input
                type="text"
                value={recipientAddress}
                onChange={(e) => setRecipientAddress(e.target.value)}
                placeholder="0x… (leave empty to send to yourself)"
                className={`w-full ${
                  !isValidRecipient ? "border-red-300" : "border-gray-300"
                }`}
              />
              {!isValidRecipient && (
                <p className="text-[11px] text-red-600 mt-1">
                  Please enter a valid address.
                </p>
              )}
              {recipientToShow && (
                <p className="text-[11px] text-gray-500 mt-1">
                  Sending to: {recipientToShow.slice(0, 6)}…
                  {recipientToShow.slice(-4)}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-black mb-1">
                Amount ({asset})
              </label>
              <Input
                type="number"
                min="0"
                value={amountToSend}
                onChange={(e) => setAmountToSend(e.target.value)}
                className="w-full border-gray-300"
              />
            </div>

            {sendError && (
              <p className="text-[11px] text-red-600 mt-1">{sendError}</p>
            )}

            <Button
              title={
                isSending
                  ? "Sending…"
                  : `Send ${amountToSend || "0"} ${asset}`
              }
              onClick={handleSend}
              disabled={
                isSending ||
                needsChainSwitch ||
                !isValidRecipient ||
                !amountToSend
              }
              className="w-full bg-black text-white hover:bg-gray-800 disabled:opacity-50"
            />

            <div className="text-center">
              <a
                href="https://faucet.celo.org/alfajores"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] underline text-gray-600 hover:text-black"
              >
                Need test tokens? Get cUSD & CELO from the Celo faucet.
              </a>
            </div>
          </div>
        </section>

        <SwapCard/>

        {/* stablecoin table */}
        <section className="border border-black rounded-lg p-4">
          <div className="mb-3">
            <h2 className="text-base font-semibold text-black">
              Celo Local Stablecoins
            </h2>
            <p className="text-xs text-gray-600">
              View contracts and balances for regional and global stablecoins.
            </p>
          </div>
          <StablecoinTable />
        </section>
      </main>

      <Footer />
    </div>
  );
}
