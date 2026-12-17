import { useEffect, useState } from "react";

/** Current time in ms, refreshed on an interval. Only call from client-rendered, data-backed components. */
export function useNow(intervalMs = 15_000) {
  const [now, setNow] = useState(() => (typeof window === "undefined" ? 0 : Date.now()));

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = setInterval(tick, intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return now;
}
