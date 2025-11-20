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

// a safe dummy address used when a token is not deployed on the current chain
const ZERO_ADDRESS =
  "0x0000000000000000000000000000000000000000" as `0x${string}`;

export default function StablecoinRow({ token }: Props) {
  const chainId = useChainId();
  const { address: walletAddress } = useAccount();

  const [amount, setAmount] = useState("0.1");
  const [recipient, setRecipient] = useState("");

  const isMainnet = chainId === 42220;
  const tokenAddress =
    (isMainnet ? token.addresses.mainnet : token.addresses.sepolia) ?? null;

  const isSupported = !!tokenAddress;

  const explorer = isMainnet
    ? "https://celoscan.io/address/"
    : "https://celo-sepolia.blockscout.com/address/";

  // === READ: decimals ===
  const { data: decimals } = useReadContract({
    address: (tokenAddress ?? ZERO_ADDRESS) as `0x${string}`,
    abi: erc20Abi,
    functionName: "decimals",
    // only actually query when the token exists on this chain
    query: { enabled: isSupported },
  });

  // === READ: balanceOf ===
  const { data: rawBalance } = useReadContract({
    address: (tokenAddress ?? ZERO_ADDRESS) as `0x${string}`,
    abi: erc20Abi,
    functionName: "balanceOf",
    args: walletAddress && isSupported ? [walletAddress] : undefined,
    query: { enabled: !!walletAddress && isSupported },
  });

  const formattedBalance = useMemo(() => {
    if (!rawBalance || decimals === undefined || !isSupported) return "0";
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
  }, [rawBalance, decimals, isSupported]);

  // === WRITE: transfer ===
  const { writeContract, data: txHash, isPending } = useWriteContract();
  const { isLoading: isConfirming } = useWaitForTransactionReceipt({
    hash: txHash,
    query: { enabled: !!txHash },
  });

  const isSending = isPending || isConfirming;

  const handleSend = async () => {
    if (!walletAddress || !decimals || !amount || !isSupported || !tokenAddress)
      return;

    const to = recipient.trim() || walletAddress; // send to self if empty
    const value = parseUnits(amount, decimals as number);

    await writeContract({
      address: tokenAddress as `0x${string}`,
      abi: erc20Abi,
      functionName: "transfer",
      args: [to, value],
    });
  };

  return (
    <tr>
      {/* Symbol */}
      <td className="py-2 text-sm font-medium text-gray-900">
        {token.label}
      </td>

      {/* Use case */}
      <td className="py-2 text-sm text-gray-600">{token.useCase}</td>

      {/* Contract */}
      <td className="py-2 text-xs">
        {isSupported && tokenAddress ? (
          <a
            href={`${explorer}${tokenAddress}`}
            target="_blank"
            rel="noreferrer"
            className="underline"
          >
            {tokenAddress.slice(0, 8)}…{tokenAddress.slice(-6)}
          </a>
        ) : (
          <span className="text-gray-400 italic">Not on this network</span>
        )}
      </td>

      {/* Balance */}
      <td className="py-2 text-right text-sm">
        {walletAddress && isSupported ? formattedBalance : "—"}
      </td>

      {/* Send controls */}
      <td className="py-2">
        <div className="flex items-center gap-2">
          <input
            type="number"
            min="0"
            step="0.001"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-20 rounded border border-gray-300 px-1 py-0.5 text-xs"
            disabled={!isSupported}
          />
          <button
            onClick={handleSend}
            disabled={!walletAddress || !amount || isSending || !isSupported}
            className="rounded border border-gray-800 px-2 py-1 text-xs font-medium text-black disabled:opacity-50"
          >
            {isSending ? "Sending…" : "Send"}
          </button>
        </div>
      </td>
    </tr>
  );
}
