"use client";

import { useChainId } from "wagmi";
import { STABLE_TOKENS } from "@/lib/tokens";
import StablecoinRow from "@/components/StablecoinRow";

export default function StablecoinTable() {
  const chainId = useChainId();
  const isMainnet = chainId === 42220;

  const tokensForChain = STABLE_TOKENS.filter((t) =>
    isMainnet ? t.addresses.mainnet : t.addresses.sepolia
  );

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs border-t border-gray-200">
        <thead>
          <tr className="text-left text-[11px] uppercase tracking-wide text-gray-500">
            <th className="py-2">Symbol</th>
            <th className="py-2">Use Case</th>
            <th className="py-2">Contract</th>
            <th className="py-2 text-right">Your Balance</th>
            <th className="py-2">Send</th>
          </tr>
        </thead>
        <tbody>
          {tokensForChain.map((t) => (
            <StablecoinRow key={t.key} token={t} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
