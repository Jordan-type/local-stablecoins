"use client";

import { useState, useMemo } from "react";
import {
  useAccount,
  useChainId,
  useReadContract,
  useWriteContract,
  useWaitForTransactionReceipt,
} from "wagmi";
import { formatUnits, parseUnits } from "viem";

import { erc20Abi } from "@/lib/erc20";
import type { StableToken } from "@/lib/tokens";

type Props = {
  token: StableToken;
};

export default function StablecoinRow({ token }: Props) {
  const chainId = useChainId();
  const { address: walletAddress } = useAccount();

  const [amount, setAmount] = useState("0.1");
  const [recipient, setRecipient] = useState("");

  const isMainnet = chainId === 42220;
  const tokenAddress = isMainnet
    ? token.addresses.mainnet
    : token.addresses.sepolia;

  const explorer = isMainnet
    ? "https://celoscan.io/address/"
    : "https://celo-sepolia.blockscout.com/address/";

  // If this token doesn't exist on the current chain, hide the row
  if (!tokenAddress) return null;

  // Read token decimals
  const { data: decimals } = useReadContract({
    address: tokenAddress,
    abi: erc20Abi,
    functionName: "decimals",
    query: { enabled: !!tokenAddress },
  });

  // Read user's balance
  const { data: rawBalance } = useReadContract({
    address: tokenAddress,
    abi: erc20Abi,
    functionName: "balanceOf",
    args: walletAddress ? [walletAddress] : undefined,
    query: { enabled: !!walletAddress && !!tokenAddress },
  });

  const formattedBalance = useMemo(() => {
    if (!rawBalance || decimals === undefined) return "0";
    try {
      const value = formatUnits(rawBalance as bigint, decimals as number);
      const num = Number(value);
      if (!Number.isFinite(num)) return "0";
      if (num === 0) return "0";
      if (num < 0.001) return "<0.001";
      return num.toFixed(3);
    } catch {
      return "0";
    }
  }, [rawBalance, decimals]);

  // Write: transfer tokens
  const { writeContract, data: txHash, isPending } = useWriteContract();
  const { isLoading: isConfirming } = useWaitForTransactionReceipt({
    hash: txHash,
    query: { enabled: !!txHash },
  });

  const isSending = isPending || isConfirming;

  const handleSend = async () => {
    if (!walletAddress || !decimals || !amount) return;

    const to = recipient.trim() || walletAddress; // send to self if empty
    const value = parseUnits(amount, decimals as number);

    await writeContract({
      address: tokenAddress,
      abi: erc20Abi,
      functionName: "transfer",
      args: [to, value],
    });
  };

  return (
    <tr>
      <td className="py-2 text-sm font-medium text-gray-900">
        {token.label}
      </td>
      <td className="py-2 text-sm text-gray-600">{token.useCase}</td>
      <td className="py-2 text-xs">
        <a
          href={`${explorer}${tokenAddress}`}
          target="_blank"
          rel="noreferrer"
          className="underline"
        >
          {tokenAddress.slice(0, 8)}…{tokenAddress.slice(-6)}
        </a>
      </td>
      <td className="py-2 text-right text-sm">
        {walletAddress ? formattedBalance : "—"}
      </td>
      <td className="py-2">
        <div className="flex items-center gap-2">
          <input
            type="number"
            min="0"
            step="0.001"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-20 rounded border border-gray-300 px-1 py-0.5 text-xs"
          />
          <button
            onClick={handleSend}
            disabled={!walletAddress || !amount || isSending}
            className="rounded border border-gray-800 px-2 py-1 text-xs font-medium text-black disabled:opacity-50"
          >
            {isSending ? "Sending…" : "Send"}
          </button>
        </div>
      </td>
    </tr>
  );
}
