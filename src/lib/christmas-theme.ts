import { useEffect, useState } from "react";

/**
 * Seasonal Christmas 2026 activation window in Asia/Kolkata (IST, +05:30).
 * Active immediately through the end of December 25, 2026.
 * Automatically restores the original website starting December 26, 2026 00:00:00 IST.
 */
export const CHRISTMAS_START_TIMESTAMP = new Date("2026-12-01T00:00:00+05:30").getTime();
export const CHRISTMAS_END_TIMESTAMP = new Date("2026-12-26T00:00:00+05:30").getTime();

/**
 * Pure date-based check so both server/client rendering and automated tests
 * behave deterministically for Asia/Kolkata (IST) timestamps.
 */
export function isWithinChristmasSeason(now: number = Date.now()): boolean {
  return now >= CHRISTMAS_START_TIMESTAMP && now < CHRISTMAS_END_TIMESTAMP;
}

/**
 * Reactive hook that automatically enables the Christmas theme through Dec 25, 2026 IST
 * and restores the original theme at midnight on Dec 26, 2026 IST without manual intervention.
 */
export function useIsChristmasSeason(): boolean {
  const [isChristmas, setIsChristmas] = useState<boolean>(() => isWithinChristmasSeason());

  useEffect(() => {
    const sync = () => setIsChristmas(isWithinChristmasSeason());
    sync();

    const interval = window.setInterval(sync, 60_000);

    const msUntilEnd = CHRISTMAS_END_TIMESTAMP - Date.now() + 50;
    let expiryTimer: number | undefined;
    if (msUntilEnd > 0 && msUntilEnd <= 86_400_000) {
      expiryTimer = window.setTimeout(sync, msUntilEnd);
    }

    return () => {
      window.clearInterval(interval);
      if (expiryTimer !== undefined) {
        window.clearTimeout(expiryTimer);
      }
    };
  }, []);

  return isChristmas;
}
