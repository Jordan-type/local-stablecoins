import { createContext, useContext, useEffect, useState,type ReactNode, } from "react";
import { formatEther, parseEther } from "viem";
import { celoSepolia } from "@/lib/chains";
import { useAccount, useBalance, useReadContract, useSwitchChain, useWaitForTransactionReceipt, useWriteContract, useSendTransaction } from "wagmi";
import StableTokenABI from "./cusd-abi.json";

const cUSDTokenAddress = "0x874069Fa1Eb16D44d622F2e0Ca25eeA172369bC1"; // Testnet
const CELO_TOKEN_ADDRESS = "0x471EcE3750Da237f93B8E339c536989b8978a438"; // Mainnet CELO
const CUSD_TOKEN_ADDRESS = "0x765de816845861e75a25fca122bb6898b8b1282a"; // Mainnet cUSD

// ---- types & storage key for miniapp tx history ----
type Asset = "cUSD" | "CELO";

export type MiniappTx = {
  hash: `0x${string}`;
  asset: Asset;
  createdAt: number; // timestamp (ms)
};

const TX_HISTORY_KEY = "local-stablecoins:txHistory";

function useWeb3State() {
  const { address, isConnected, chain } = useAccount();
  const { switchChain } = useSwitchChain();
  
  // ---- miniapp tx history (local only) ----
  const [txHistory, setTxHistory] = useState<MiniappTx[]>([]);

  // cUSD transfer
  const { writeContractAsync: writeCUSD, data: cUSDTxHash } = useWriteContract();
  const { isLoading: isCUSDLoading } = useWaitForTransactionReceipt({ hash: cUSDTxHash, });

  // NEW: CELO transfer
  const { sendTransactionAsync, data: celoTxHash } = useSendTransaction();
  const { isLoading: isCELOLoading } = useWaitForTransactionReceipt({ hash: celoTxHash, });

  // Check if we need to switch chains
  const needsChainSwitch = chain?.id !== celoSepolia.id;

  // Get native CELO balance
  const { data: celoBalance, refetch: refetchCeloBalance } = useBalance({
    address: address,
    query: {
      enabled: !!address,
      refetchInterval: 10_000, // Refetch every 10 seconds
    },
  });

  // Get cUSD balance (using testnet address)
  const { data: cUSDBalance, refetch: refetchCUSDBalance } = useReadContract({
    address: cUSDTokenAddress,
    abi: StableTokenABI.abi,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    query: {
      enabled: !!address,
      refetchInterval: 10_000, // Refetch every 10 seconds
    },
  });

  // ----- TX HISTORY PERSISTENCE -----
  // load from localStorage on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(TX_HISTORY_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as MiniappTx[];
      console.log("Loaded txHistory from localStorage", parsed);
      setTxHistory(parsed);
    } catch (e) {
      console.error("Failed to load tx history", e);
    }
  }, []);

  // persist to localStorage whenever it changes
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(TX_HISTORY_KEY, JSON.stringify(txHistory));
      console.log("Saved txHistory to localStorage", txHistory);
    } catch (e) {
      console.error("Failed to save tx history", e);
    }
  }, [txHistory]);

  const pushTx = (hash: `0x${string}`, asset: Asset) => {
    setTxHistory((prev) => {
      if (prev.some((tx) => tx.hash === hash)) return prev; // avoid dups
      const next: MiniappTx[] = [
        { hash, asset, createdAt: Date.now() },
        ...prev,
      ];
      console.log("pushTx -> next history", next);
      return next.slice(0, 30); // keep last 30
    });
  };

  // 💡 Whenever wagmi sets a new tx hash, record it
  useEffect(() => {
    if (!cUSDTxHash) return;
    console.log("Detected new cUSD tx hash from wagmi", cUSDTxHash);
    pushTx(cUSDTxHash as `0x${string}`, "cUSD");
  }, [cUSDTxHash]);

  useEffect(() => {
    if (!celoTxHash) return;
    console.log("Detected new CELO tx hash from wagmi", celoTxHash);
    pushTx(celoTxHash as `0x${string}`, "CELO");
  }, [celoTxHash]);

  // ----- CHAIN / SEND HELPERS -----
  const ensureCorrectChain = async () => {
    if (needsChainSwitch) {
      await switchChain({ chainId: celoSepolia.id });
    }
  };

  const refreshBalancesSoon = () => {
    setTimeout(() => {
      refetchCeloBalance();
      refetchCUSDBalance();
    }, 2000);
  };

  const sendCUSD = async (to: string, amount: string) => {
    await ensureCorrectChain()

    const amountInWei = parseEther(amount);

    // This sets cUSDTxHash (no need to use the return value)
    await writeCUSD({
      address: cUSDTokenAddress,
      abi: StableTokenABI.abi,
      functionName: "transfer",
      args: [to, amountInWei],
    });

    // ✅ record tx in local miniapp history
    // pushTx(hash as `0x${string}`, "cUSD");
    

    // Refetch balances after transaction
    refreshBalancesSoon()
  };

  // NEW: send CELO (native)
  const sendCELO = async (to: string, amount: string) => {
    if (!address) throw new Error("No wallet connected");
    await ensureCorrectChain();

    const value = parseEther(amount);

    // This sets celoTxHash
    await sendTransactionAsync({
      account: address,
      to: to as `0x${string}`,
      value,
    });

    // ✅ record tx in local miniapp history
    // pushTx(hash as `0x${string}`, "CELO");

    refreshBalancesSoon()
  };


  // Format balances for display
  const formattedCeloBalance = celoBalance ? formatEther(celoBalance.value) : "0";
  const formattedCUSDBalance = cUSDBalance ? formatEther(cUSDBalance as bigint) : "0";

  return {
    // Account info
    address,
    isConnected,
    chain,
    needsChainSwitch,

    // Balances
    celoBalance: formattedCeloBalance,
    cUSDBalance: formattedCUSDBalance,

    // Actions
    sendCUSD,
    sendCELO,
    ensureCorrectChain,

    // Loading states
    isCUSDLoading,
    isCELOLoading,

    // Transaction hashes
    cUSDTxHash,
    celoTxHash,

    // ✅ miniapp tx history
    txHistory,
  };
};

// -------------------- CONTEXT WRAPPER --------------------

type Web3ContextType = ReturnType<typeof useWeb3State>;

const Web3Context = createContext<Web3ContextType | null>(null);

export function Web3Provider({ children }: { children: ReactNode }) {
  const value = useWeb3State();
  return <Web3Context.Provider value={value}>{children}</Web3Context.Provider>;
}

export function useWeb3() {
  const ctx = useContext(Web3Context);
  if (!ctx) {
    throw new Error("useWeb3 must be used within a Web3Provider");
  }
  return ctx;
}
