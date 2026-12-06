import { useEffect, useId, useRef, useState } from "react";

/**
 * Active throughout the Christmas 2026 festive season (Dec 1 – Dec 25, 2026 IST).
 * Automatically removed at midnight when December 26, 2026 begins.
 */
export const CHRISTMAS_START_TIMESTAMP = new Date("2026-12-01T00:00:00+05:30").getTime();
export const CHRISTMAS_EXPIRY_TIMESTAMP = new Date("2026-12-25T23:59:59+05:30").getTime();

export function isWithinChristmasSeason(now: number = Date.now()): boolean {
  return now >= CHRISTMAS_START_TIMESTAMP && now <= CHRISTMAS_EXPIRY_TIMESTAMP;
}

export function useIsChristmasSeason(): boolean {
  const [isChristmas, setIsChristmas] = useState<boolean>(() => isWithinChristmasSeason());

  useEffect(() => {
    const sync = () => setIsChristmas(isWithinChristmasSeason());
    sync();

    const interval = window.setInterval(sync, 60_000);

    const msUntilExpiry = CHRISTMAS_EXPIRY_TIMESTAMP - Date.now() + 50;
    let expiryTimer: number | undefined;
    if (msUntilExpiry > 0 && msUntilExpiry <= 86_400_000) {
      expiryTimer = window.setTimeout(sync, msUntilExpiry);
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
 * Minimalist Champagne-Gold 4-Point Editorial Star
 */
export function ChristmasNorthStar({ className = "w-3 h-3" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2L13.9 10.1L22 12L13.9 13.9L12 22L10.1 13.9L2 12L10.1 10.1L12 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Slim Luxury Evergreen & Champagne-Gold Announcement Bar
 * Clean editorial strip with restrained typography and a hairline gold border.
 */
export function ChristmasTopBanner() {
  const isChristmas = useIsChristmasSeason();
  if (!isChristmas) return null;

  return (
    <div className="relative overflow-hidden bg-[#19261D] text-[#FAF3E6] border-b border-[#C59B63]/30 py-2 px-4 z-40">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.08)_0,transparent_70%)] pointer-events-none" />
      <div className="relative mx-auto max-w-7xl flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-[10px] uppercase tracking-[0.26em] font-medium">
        <span className="inline-flex items-center gap-2 text-[#E2C28B]">
          <ChristmasNorthStar className="w-2.5 h-2.5 text-[#D4AF37]" />
          <span>Christmas &amp; Winter Solstice Edit</span>
        </span>
        <span className="hidden sm:inline text-[#C59B63]/45">·</span>
        <span className="text-[#FAF3E6]/80 font-light tracking-[0.2em]">
          Complimentary Botanical Gift Wrap Until Dec 25
        </span>
      </div>
    </div>
  );
}

/**
 * Ultra-Subtle Atmospheric Winter Snowfall
 * Sparse, slow, soft-focus winter snow motes and faint warm-gold dust.
 */
export function ChristmasSnowfallCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isChristmas = useIsChristmasSeason();

  useEffect(() => {
    if (!isChristmas) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const particleCount = 24;
    const particles = Array.from({ length: particleCount }).map((_, i) => {
      const isGold = i % 5 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: isGold ? Math.random() * 1.4 + 0.8 : Math.random() * 2.2 + 1.0,
        speedY: Math.random() * 0.38 + 0.16,
        swayAmp: Math.random() * 0.28 + 0.1,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.01 + 0.005,
        opacity: isGold ? Math.random() * 0.25 + 0.15 : Math.random() * 0.34 + 0.14,
        isGold,
      };
    });

    let animId = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.y += p.speedY;
        p.swayPhase += p.swaySpeed;
        p.x += Math.sin(p.swayPhase) * p.swayAmp;

        ctx.save();
        ctx.globalAlpha = p.opacity;

        if (p.isGold) {
          ctx.fillStyle = "#D4AF37";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 1.8);
          grad.addColorStop(0, "rgba(255, 253, 249, 0.9)");
          grad.addColorStop(1, "rgba(255, 253, 249, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 1.8, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();

        if (p.y > height + 12) {
          p.y = -10;
          p.x = Math.random() * width;
        }
        if (p.x > width + 12) p.x = -10;
        if (p.x < -12) p.x = width + 10;
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
    };
  }, [isChristmas]);

  if (!isChristmas) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[25]"
      style={{ width: "100vw", height: "100vh" }}
    />
  );
}

/**
 * Fine-Line Botanical Pine & Cedar Sprig Illustration (Letterpress Gold/Forest Style)
 * Reusable engraved-style botanical flourish for corners and editorial cards.
 */
export function BotanicalPineSprig({
  className = "w-28 h-28",
  flip = false,
  tone = "gold",
}: {
  className?: string;
  flip?: boolean;
  tone?: "gold" | "forest";
}) {
  const uid = useId().replace(/:/g, "");
  const gradId = `pine-foil-${uid}`;
  const strokePrimary = tone === "gold" ? `url(#${gradId})` : "#2D3A2C";

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${flip ? "scale-x-[-1] scale-y-[-1]" : ""}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="8" y1="8" x2="110" y2="110" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F4E3B5" />
          <stop offset="0.5" stopColor="#C59B63" />
          <stop offset="1" stopColor="#8B5E34" />
        </linearGradient>
      </defs>

      {/* Main Curved Botanical Stem */}
      <path
        d="M12 14 C36 22, 62 42, 86 78"
        stroke={strokePrimary}
        strokeWidth="1.15"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M20 16 C45 14, 72 22, 98 38"
        stroke={strokePrimary}
        strokeWidth="0.95"
        strokeLinecap="round"
        opacity="0.65"
      />

      {/* Delicate Pine Needle Clusters */}
      {[
        "M26 20 L18 33 M26 20 L23 36 M26 20 L35 30",
        "M42 30 L33 45 M42 30 L40 48 M42 30 L53 40",
        "M58 44 L48 60 M58 44 L57 63 M58 44 L71 53",
        "M74 61 L64 76 M74 61 L74 80 M74 61 L87 68",
        "M42 17 L50 6 M42 17 L57 10 M42 17 L43 5",
        "M64 21 L73 10 M64 21 L80 15 M64 21 L66 8",
        "M83 29 L93 20 M83 29 L98 27 M83 29 L86 16",
      ].map((d, i) => (
        <path
          key={i}
          d={d}
          stroke={strokePrimary}
          strokeWidth="0.85"
          strokeLinecap="round"
          opacity="0.72"
        />
      ))}

      {/* Minimalist Winter Berries */}
      <circle cx="30" cy="24" r="2.2" fill="#8C2D2D" opacity="0.88" />
      <circle cx="35" cy="21" r="1.7" fill="#A23939" opacity="0.85" />
      <circle cx="52" cy="36" r="1.9" fill="#8C2D2D" opacity="0.82" />

      {/* Micro North Star Accent */}
      <path
        d="M95 52 L96.3 56.7 L101 58 L96.3 59.3 L95 64 L93.7 59.3 L89 58 L93.7 56.7 Z"
        fill="#E5C38E"
        opacity="0.85"
      />
    </svg>
  );
}

/**
 * Editorial Botanical Gold-Foil Overlay for the Hero Product Frame
 * Adds an understated luxury inset border and delicate pine corner sprigs.
 */
export function ChristmasHeroFrameOverlay() {
  const isChristmas = useIsChristmasSeason();
  if (!isChristmas) return null;

  return (
    <div className="absolute inset-0 pointer-events-none z-10" aria-hidden="true">
      {/* Subtle architectural inset hairline */}
      <div className="absolute inset-3 border border-[#E5C38E]/35" />

      {/* Top-Right Pine & Berry Corner Flourish */}
      <div className="absolute top-1.5 right-1.5 opacity-90">
        <BotanicalPineSprig className="w-24 h-24 md:w-28 md:h-28 scale-x-[-1]" tone="gold" />
      </div>

      {/* Bottom-Left Symmetrical Flourish */}
      <div className="absolute bottom-1.5 left-1.5 opacity-80">
        <BotanicalPineSprig className="w-20 h-20 md:w-24 md:h-24 scale-y-[-1]" tone="gold" />
      </div>
    </div>
  );
}

/**
 * Subtle Warm Winter Glow for the Hero Background
 */
export function ChristmasHeroAura() {
  const isChristmas = useIsChristmasSeason();
  if (!isChristmas) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      <div className="absolute -top-20 left-1/4 w-[28rem] h-[28rem] bg-[radial-gradient(circle,rgba(197,155,99,0.12)_0,transparent_70%)] blur-3xl" />
      <div className="absolute bottom-0 right-1/5 w-96 h-96 bg-[radial-gradient(circle,rgba(45,58,44,0.06)_0,transparent_70%)] blur-3xl" />
    </div>
  );
}

/**
 * Centered Editorial Pine & Star Section Divider
 * Clean horizontal rule with botanical sprigs cradling a gold star.
 */
export function ChristmasSectionDivider({ label = "The Winter Gift Edit" }: { label?: string }) {
  const isChristmas = useIsChristmasSeason();
  if (!isChristmas) return null;

  return (
    <div
      className="mx-auto max-w-7xl px-6 md:px-10 pt-4 pb-2 flex items-center justify-center gap-4 text-[#8B5E34]"
      aria-hidden="true"
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C59B63]/35 to-[#C59B63]/50" />
      <div className="flex items-center gap-2.5 text-[10px] uppercase tracking-[0.28em] text-[#2D3A2C]/75 font-serif italic">
        <ChristmasNorthStar className="w-2.5 h-2.5 text-[#C59B63]" />
        <span>{label}</span>
        <ChristmasNorthStar className="w-2.5 h-2.5 text-[#C59B63]" />
      </div>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C59B63]/35 to-[#C59B63]/50" />
    </div>
  );
}

/**
 * Delicate Corner Sprigs for Editorial Cards (e.g., Testimonial / Gift Note)
 */
export function ChristmasCardFlourishes() {
  const isChristmas = useIsChristmasSeason();
  if (!isChristmas) return null;

  return (
    <>
      <div className="absolute top-2 left-2 pointer-events-none opacity-45" aria-hidden="true">
        <BotanicalPineSprig className="w-16 h-16" tone="forest" />
      </div>
      <div className="absolute bottom-2 right-2 pointer-events-none opacity-45" aria-hidden="true">
        <BotanicalPineSprig className="w-16 h-16" flip tone="forest" />
      </div>
    </>
  );
}
