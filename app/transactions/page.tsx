"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useWeb3 } from "@/contexts/useWeb3";
import Link from "next/link";

export default function TransactionsPage() {
  const { cUSDTxHash, celoTxHash, address, isConnected } = useWeb3();

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <main className="flex-1 p-4 space-y-6">
        <section className="border border-black rounded-lg p-4 space-y-3">
          <h1 className="text-lg font-semibold text-black">Recent activity</h1>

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
              {!cUSDTxHash && !celoTxHash ? (
                <p className="text-sm text-gray-600">
                  No transactions yet from this miniapp. Send CELO or cUSD on
                  the Home page to see activity here.
                </p>
              ) : (
                <ul className="space-y-3 text-sm">
                  {cUSDTxHash && (
                    <li className="border border-gray-200 rounded p-3">
                      <p className="font-medium text-black">cUSD transfer</p>
                      <a
                        href={`https://alfajores.celoscan.io/tx/${cUSDTxHash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-gray-600 hover:text-black break-all"
                      >
                        {cUSDTxHash}
                      </a>
                    </li>
                  )}
                  {celoTxHash && (
                    <li className="border border-gray-200 rounded p-3">
                      <p className="font-medium text-black">CELO transfer</p>
                      <a
                        href={`https://alfajores.celoscan.io/tx/${celoTxHash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-gray-600 hover:text-black break-all"
                      >
                        {celoTxHash}
                      </a>
                    </li>
                  )}
                </ul>
              )}

              <p className="text-[11px] text-gray-500 mt-3">
                Full history: search your address on{" "}
                <a
                  href={
                    address
                      ? `https://alfajores.celoscan.io/address/${address}`
                      : "https://alfajores.celoscan.io"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  CeloScan
                </a>
                .
              </p>
            </>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
