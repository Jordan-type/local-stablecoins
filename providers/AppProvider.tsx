// app/providers/AppProvider.tsx
"use client";

import { ReactNode } from "react";
import { WagmiProvider, createConfig, http } from "wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { farcasterMiniApp } from "@farcaster/miniapp-wagmi-connector";
import { injected } from "@wagmi/connectors";

import { celo, celoSepolia } from "@/lib/chains";
import { Web3Provider } from "@/contexts/useWeb3";

// wc project id 
const wcProjectId = process.env.NEXT_PUBLIC_WC_PROJECT_ID;

const connectors = [
  farcasterMiniApp(), // 0 → Farcaster miniapp wallet
  injected({
    shimDisconnect: true,
  }), // 1 → MetaMask / browser wallet
];

// Wagmi + Farcaster + MetaMask (injected) connectors on Celo - (optional) WalletConnect
const config = createConfig({
  connectors,
  chains: [celo, celoSepolia],
  transports: {
    [celo.id]: http(
      process.env.NEXT_PUBLIC_CELO_RPC ?? "https://forno.celo.org"
    ),
    [celoSepolia.id]: http(
      process.env.NEXT_PUBLIC_CELOSEPOLIA_RPC ??
        "https://rpc.ankr.com/celo_sepolia"
    ),
  },
});

const queryClient = new QueryClient();

export function AppProvider({ children }: { children: ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <Web3Provider>
          {children}
        </Web3Provider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
