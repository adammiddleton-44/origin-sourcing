import { useEffect } from "react";
import { useIsFetching, useQueryClient } from "@tanstack/react-query";

declare global {
  interface Window {
    prerenderReady?: boolean;
    __prerenderReadyAt?: number;
  }
}

export function usePrerenderReady(ready: boolean) {
  const queryClient = useQueryClient();
  const fetching = useIsFetching();
  useEffect(() => {
    // Also check the live count: child components that mounted in this same
    // render start their queries in effects, after `fetching` was read.
    if (!(ready && fetching === 0 && queryClient.isFetching() === 0)) return;

    // Wait two frames so React Helmet's <head> update lands before the flag.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        window.prerenderReady = true;
        window.__prerenderReadyAt = Math.round(performance.now());
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [ready, fetching, queryClient]);
}
