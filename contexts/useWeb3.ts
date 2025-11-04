import { formatEther, parseEther } from "viem";
import { celoAlfajores } from "viem/chains";
import {
  useAccount,
  useBalance,
  useReadContract,
  useSwitchChain,
  useWaitForTransactionReceipt,
  useWriteContract,
  useSendTransaction
} from "wagmi";
import StableTokenABI from "./cusd-abi.json";

const cUSDTokenAddress = "0x874069Fa1Eb16D44d622F2e0Ca25eeA172369bC1"; // Testnet
const CELO_TOKEN_ADDRESS = "0x471EcE3750Da237f93B8E339c536989b8978a438"; // Mainnet CELO
const CUSD_TOKEN_ADDRESS = "0x765de816845861e75a25fca122bb6898b8b1282a"; // Mainnet cUSD

export const useWeb3 = () => {
  const { address, isConnected, chain } = useAccount();
  const { switchChain } = useSwitchChain();

  // cUSD transfer
  const { writeContract: writeCUSD, data: cUSDTxHash } = useWriteContract();
  const { isLoading: isCUSDLoading } = useWaitForTransactionReceipt({
    hash: cUSDTxHash,
  });

  // NEW: CELO transfer
  const { sendTransaction, data: celoTxHash } = useSendTransaction();
  const { isLoading: isCELOLoading } = useWaitForTransactionReceipt({
    hash: celoTxHash,
  });

  // Check if we need to switch chains
  const needsChainSwitch = chain?.id !== celoAlfajores.id;

  // Get native CELO balance
  const { data: celoBalance, refetch: refetchCeloBalance } = useBalance({
    address: address,
    query: {
      enabled: !!address,
      refetchInterval: 10000, // Refetch every 10 seconds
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
      refetchInterval: 10000, // Refetch every 10 seconds
    },
  });

  const ensureCorrectChain = async () => {
    if (needsChainSwitch) {
      await switchChain({ chainId: celoAlfajores.id });
    }
  };

  const sendCUSD = async (to: string, amount: string) => {
    await ensureCorrectChain()

    const amountInWei = parseEther(amount);

    const result = await writeCUSD({
      address: cUSDTokenAddress,
      abi: StableTokenABI.abi,
      functionName: "transfer",
      args: [to, amountInWei],
    });

    // Refetch balances after transaction
    setTimeout(() => {
      refetchCeloBalance();
      refetchCUSDBalance();
    }, 2000);

    return result;
  };

  // NEW: send CELO (native)
  const sendCELO = async (to: string, amount: string) => {
    await ensureCorrectChain();

    const value = parseEther(amount);

    const result = await sendTransaction({
      to: to as `0x${string}`,
      value,
    });

    setTimeout(() => {
      refetchCeloBalance();
      refetchCUSDBalance();
    }, 2000);

    return result;
  };


  // Format balances for display
  const formattedCeloBalance = celoBalance
    ? formatEther(celoBalance.value)
    : "0";
  const formattedCUSDBalance = cUSDBalance
    ? formatEther(cUSDBalance as bigint)
    : "0";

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
  };
};
