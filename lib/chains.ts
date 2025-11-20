import { defineChain } from "viem";

const CELO_RPC = process.env.NEXT_PUBLIC_CELO_RPC ?? "https://forno.celo.org";
const CELOSEPOLIA_RPC = process.env.NEXT_PUBLIC_CELOSEPOLIA_RPC ?? "https://rpc.ankr.com/celo_sepolia";

export const celo = defineChain({
  id: 42220,
  name: "Celo",
  nativeCurrency: { name: "CELO", symbol: "CELO", decimals: 18 },
  rpcUrls: {
    default: { http: [CELO_RPC] },
    public: { http: [CELO_RPC] },
  },
  blockExplorers: {
    default: { name: "CeloScan", url: "https://celoscan.io" },
  },
});

export const celoSepolia = defineChain({
  id: 11142220,
  name: "Celo Sepolia",
  nativeCurrency: { name: "CELO", symbol: "CELO", decimals: 18 },
  rpcUrls: {
    default: { http: [CELOSEPOLIA_RPC] },
    public: { http: [CELOSEPOLIA_RPC] },
  },
  blockExplorers: {
    default: {
      name: "Blockscout",
      url: "https://celo-sepolia.blockscout.com",
    },
  },
});
