"use client";

import { STABLE_TOKENS } from "@/lib/tokens";
import StablecoinRow from "@/components/StablecoinRow";

export default function StablecoinsPage() {
  return (
    <main className="p-4">
      <h1 className="mb-4 text-xl font-semibold">Celo Local Stablecoins</h1>
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b">
            <th className="py-2 text-left">Symbol</th>
            <th className="py-2 text-left">Use Case</th>
            <th className="py-2 text-left">Contract</th>
            <th className="py-2 text-right">Your Balance</th>
            <th className="py-2 text-left">Send</th>
          </tr>
        </thead>
        <tbody>
          {STABLE_TOKENS.map((t) => (
            <StablecoinRow key={t.key} token={t} />
          ))}
        </tbody>
      </table>
    </main>
  );
}
