"use client";

import { useEffect, useState } from "react";

type FarcasterSdk = any; // you can tighten this type later

export function useFarcasterMiniapp() {
  const [sdk, setSdk] = useState<FarcasterSdk | null>(null);
  const [isMiniapp, setIsMiniapp] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const init = async () => {
      try {
        const url = new URL(window.location.href);

        const mini =
          url.pathname.includes("/miniapp") ||
          url.searchParams.get("miniApp") === "true" ||
          window.navigator.userAgent.includes("Farcaster") ||
          window.navigator.userAgent.includes("Warpcast") ||
          window.parent !== window ||
          // @ts-expect-error farcaster global in some envs
          !!window.farcaster;

        setIsMiniapp(mini);

        const { sdk: farcasterSdk } = await import("@farcaster/miniapp-sdk");
        farcasterSdk.actions.ready();
        setSdk(farcasterSdk);
      } catch (err) {
        console.log("Farcaster SDK not available:", err);
      } finally {
        setIsReady(true);
      }
    };

    init();
  }, []);

  return { sdk, isMiniapp, isReady };
}
