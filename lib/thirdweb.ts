import { createThirdwebClient, defineChain  as defineTWChain} from "thirdweb";
import { celo, celoSepolia } from "@/lib/chains";

// ---- thirdweb chain objects, reusing viem config ----
export const celoMainnetTW = defineTWChain({
  id: celo.id,
  name: celo.name,
  nativeCurrency: celo.nativeCurrency,
  rpc: celo.rpcUrls.default.http[0],    // thirdweb expects a single rpc string, we take the first viem RPC URL
});

// Celo Sepolia chain for thirdweb
export const celoSepoliaTW = defineTWChain({
  id: celoSepolia.id,
  name: celoSepolia.name,
  nativeCurrency: celoSepolia.nativeCurrency,
  rpc: celoSepolia.rpcUrls.default.http[0],
});

// ---- server client (uses secret key) ----
export const thirdwebServerClient = createThirdwebClient({
  clientId: process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID!,
  secretKey: process.env.THIRDWEB_SECRET_KEY!,
});

// ---- browser client (uses clientId) ----
export const thirdwebBrowserClient = createThirdwebClient({
  clientId: process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID!,
});
