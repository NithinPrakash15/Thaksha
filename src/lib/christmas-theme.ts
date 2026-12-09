import { useEffect, useState } from "react";

/**
 * Seasonal Christmas 2026 activation window in Asia/Kolkata (IST, +05:30).
 * Active immediately through the end of December 25, 2026.
 * Automatically restores the original website starting December 26, 2026 00:00:00 IST.
 */
export const CHRISTMAS_START_TIMESTAMP = new Date("2026-12-01T00:00:00+05:30").getTime();
export const CHRISTMAS_END_TIMESTAMP = new Date("2026-12-26T00:00:00+05:30").getTime();

const MOTION_STORAGE_KEY = "thaksha_christmas_reduce_motion";
const MOTION_EVENT = "thaksha:christmas-motion";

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

/**
 * Allows visitors to disable seasonal motion effects (snowfall & subtle transitions),
 * while automatically respecting OS-level `prefers-reduced-motion: reduce`.
 */
export function useChristmasMotion(): {
  motionEnabled: boolean;
  toggleMotion: () => void;
} {
  const [userDisabled, setUserDisabled] = useState<boolean>(false);
  const [osReduced, setOsReduced] = useState<boolean>(false);

  useEffect(() => {
    const readPref = () => {
      try {
        setUserDisabled(window.localStorage.getItem(MOTION_STORAGE_KEY) === "true");
      } catch {
        setUserDisabled(false);
      }
    };
    readPref();

    const mediaQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (mediaQuery) {
      setOsReduced(mediaQuery.matches);
      const onMediaChange = (e: MediaQueryListEvent) => setOsReduced(e.matches);
      mediaQuery.addEventListener("change", onMediaChange);
      window.addEventListener(MOTION_EVENT, readPref);
      return () => {
        mediaQuery.removeEventListener("change", onMediaChange);
        window.removeEventListener(MOTION_EVENT, readPref);
      };
    }

    window.addEventListener(MOTION_EVENT, readPref);
    return () => window.removeEventListener(MOTION_EVENT, readPref);
  }, []);

  const toggleMotion = () => {
    const nextDisabled = !userDisabled;
    setUserDisabled(nextDisabled);
    try {
      window.localStorage.setItem(MOTION_STORAGE_KEY, String(nextDisabled));
    } catch {
      // Ignore storage quota or private-mode access errors
    }
    window.dispatchEvent(new Event(MOTION_EVENT));
  };

  return {
    motionEnabled: !userDisabled && !osReduced,
    toggleMotion,
  };
}
