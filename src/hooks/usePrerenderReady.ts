import { useEffect } from "react";
import { useIsFetching } from "@tanstack/react-query";

declare global {
  interface Window {
    prerenderReady?: boolean;
    __prerenderReadyAt?: number;
  }
}

export function usePrerenderReady(ready: boolean) {
  const fetching = useIsFetching();
  useEffect(() => {
    if (ready && fetching === 0) {
      window.prerenderReady = true;
      window.__prerenderReadyAt = Math.round(performance.now());
    }
  }, [ready, fetching]);
}
