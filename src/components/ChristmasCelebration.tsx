import { useEffect, useId, useRef, useState } from "react";
import { X } from "lucide-react";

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

    // Schedule exact removal if expiry is within the next 24 hours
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
 * Artisanal Champagne-Gold North Star & Botanical Pine Emblem
 */
export function ChristmasStarIcon({
  className = "w-5 h-5",
  glowing = true,
}: {
  className?: string;
  glowing?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const goldGradId = `xmas-star-gold-${uid}`;
  const pineGradId = `xmas-pine-${uid}`;

  return (
    <span className={`relative inline-flex items-center justify-center ${className}`}>
      {glowing && (
        <span className="absolute inset-0 rounded-full bg-[#E5C38E]/35 blur-sm animate-christmas-twinkle pointer-events-none" />
      )}
      <svg
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-sm"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={goldGradId}
            x1="6"
            y1="4"
            x2="30"
            y2="32"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#FFF6DC" />
            <stop offset="0.4" stopColor="#E5C38E" />
            <stop offset="1" stopColor="#B48342" />
          </linearGradient>
          <linearGradient
            id={pineGradId}
            x1="8"
            y1="24"
            x2="28"
            y2="32"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#6D8C6B" />
            <stop offset="1" stopColor="#2D4A34" />
          </linearGradient>
        </defs>

        {/* Subtle botanical pine needles cradling the star */}
        <path
          d="M9 27C12.5 26 15.5 27.5 18 30C20.5 27.5 23.5 26 27 27"
          stroke={`url(#${pineGradId})`}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M11 29.5C13.8 28.8 16 29.5 18 31C20 29.5 22.2 28.8 25 29.5"
          stroke={`url(#${pineGradId})`}
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.8"
        />

        {/* Delicate 8-point Bethlehem / North Star */}
        <path
          d="M18 3L20.1 13.4L29 16L20.1 18.6L18 29L15.9 18.6L7 16L15.9 13.4L18 3Z"
          fill={`url(#${goldGradId})`}
        />
        <path
          d="M18 9.5L19.4 14.6L24.5 16L19.4 17.4L18 22.5L16.6 17.4L11.5 16L16.6 14.6L18 9.5Z"
          fill="#FFFDF6"
          opacity="0.7"
        />

        {/* Tiny Holly Berry Accent */}
        <circle cx="18" cy="30.5" r="1.4" fill="#9E2A2B" />
        <circle cx="17.5" cy="30" r="0.45" fill="#FDE8E8" opacity="0.85" />
      </svg>
    </span>
  );
}

/**
 * Luxury Evergreen & Champagne Gold Announcement Top Banner
 */
export function ChristmasTopBanner() {
  const isChristmas = useIsChristmasSeason();
  if (!isChristmas) return null;

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-[#0F1B13] via-[#1B3022] to-[#0F1B13] text-[#FAF5EB] border-b border-[#C59B63]/40 py-2.5 px-4 z-40 text-xs shadow-md">
      {/* Warm candlelight ambient sheen */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(229,195,142,0.14)_0,transparent_72%)] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-4 text-center">
        <div className="hidden sm:flex items-center">
          <ChristmasStarIcon className="w-5 h-5" />
        </div>

        <div className="flex items-center gap-2">
          <span className="font-serif tracking-[0.26em] text-[10px] md:text-[11px] text-[#E5C38E] uppercase font-semibold inline-flex items-center gap-1.5">
            <span className="sm:hidden">
              <ChristmasStarIcon className="w-4 h-4" />
            </span>
            <span>Yuletide &amp; Winter Solstice</span>
          </span>
        </div>

        <span className="hidden sm:inline text-[#C59B63]/55">•</span>

        <p className="font-serif tracking-[0.18em] text-[10px] md:text-[11px] text-[#EFE7D8]/90 uppercase font-light">
          Artisanal Heirloom Gifting • Complimentary Keepsake Wrap Until Dec 25
        </p>

        <div className="hidden sm:flex items-center">
          <ChristmasStarIcon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}

/**
 * Architectural Evergreen & Gold Fairy-Light Garland Filigree
 * Delicate scalloped gold wire with pine sprigs and softly twinkling warm-white lights.
 */
export function ChristmasGarlandAccent() {
  const isChristmas = useIsChristmasSeason();
  if (!isChristmas) return null;

  const lights = Array.from({ length: 18 }, (_, i) => i);

  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden h-4 bg-gradient-to-b from-[#132018]/90 via-[#1B2C21]/35 to-transparent pointer-events-none z-30 border-b border-[#C59B63]/15"
    >
      <svg
        viewBox="0 0 1440 24"
        preserveAspectRatio="none"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Delicate scalloped champagne-gold wire */}
        <path
          d="M0 4 Q 40 18 80 4 T 160 4 T 240 4 T 320 4 T 400 4 T 480 4 T 560 4 T 640 4 T 720 4 T 800 4 T 880 4 T 960 4 T 1040 4 T 1120 4 T 1200 4 T 1280 4 T 1360 4 T 1440 4"
          stroke="#C59B63"
          strokeOpacity="0.45"
          strokeWidth="0.9"
        />
        {/* Pine accent flourishes at crests */}
        {lights.map((idx) => {
          const x = 40 + idx * 80;
          const isGold = idx % 2 === 0;
          return (
            <g key={idx}>
              <circle
                cx={x}
                cy="11"
                r={isGold ? "2.1" : "1.7"}
                fill={isGold ? "#F4E3B5" : "#FFFDF7"}
                className="animate-christmas-twinkle"
                style={{ animationDelay: `${(idx % 5) * 0.45}s` }}
              />
              <circle
                cx={x}
                cy="11"
                r="5"
                fill={isGold ? "#E5C38E" : "#FFF8E7"}
                opacity="0.16"
                className="animate-christmas-twinkle"
                style={{ animationDelay: `${(idx % 5) * 0.45}s` }}
              />
              {idx % 3 === 0 && (
                <circle cx={x + 40} cy="4.5" r="1.4" fill="#9E2A2B" opacity="0.75" />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Gentle Atmospheric Winter Snowfall & Champagne Stardust Canvas
 * Soft out-of-focus snow motes, delicate 6-point crystal flakes, and warm golden dust.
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

    const particleCount = 38;
    const particles = Array.from({ length: particleCount }).map((_, i) => {
      const kind = i % 7 === 0 ? "crystal" : i % 4 === 0 ? "gold" : "snow";
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: kind === "crystal" ? Math.random() * 2.5 + 3.2 : Math.random() * 2.2 + 1.1,
        speedY: kind === "crystal" ? Math.random() * 0.45 + 0.35 : Math.random() * 0.65 + 0.25,
        swayAmp: Math.random() * 0.45 + 0.15,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.015 + 0.008,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.012,
        opacity: kind === "gold" ? Math.random() * 0.35 + 0.2 : Math.random() * 0.42 + 0.22,
        kind,
      };
    });

    let animId = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.y += p.speedY;
        p.swayPhase += p.swaySpeed;
        p.x += Math.sin(p.swayPhase) * p.swayAmp;
        p.rotation += p.rotationSpeed;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.globalAlpha = p.opacity;

        if (p.kind === "crystal") {
          ctx.rotate(p.rotation);
          ctx.strokeStyle = "#FFFDF9";
          ctx.lineWidth = 0.85;
          const r = p.radius;
          for (let arm = 0; arm < 3; arm++) {
            ctx.rotate(Math.PI / 3);
            ctx.beginPath();
            ctx.moveTo(-r, 0);
            ctx.lineTo(r, 0);
            ctx.stroke();
          }
        } else if (p.kind === "gold") {
          ctx.fillStyle = "#E5C38E";
          ctx.beginPath();
          ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.radius * 1.4);
          grad.addColorStop(0, "rgba(255, 253, 248, 0.95)");
          grad.addColorStop(1, "rgba(255, 253, 248, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(0, 0, p.radius * 1.4, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();

        if (p.y > height + 16) {
          p.y = -12;
          p.x = Math.random() * width;
        }
        if (p.x > width + 16) p.x = -12;
        if (p.x < -16) p.x = width + 12;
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
 * Interactive Champagne & Frost Click Sparkles
 * Delicate luxury winter starburst on non-input clicks.
 */
export function ChristmasClickSparkles() {
  const isChristmas = useIsChristmasSeason();

  useEffect(() => {
    if (!isChristmas) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        !target ||
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      const container = document.createElement("div");
      container.style.position = "fixed";
      container.style.left = `${e.clientX}px`;
      container.style.top = `${e.clientY}px`;
      container.style.pointerEvents = "none";
      container.style.zIndex = "9999";
      document.body.appendChild(container);

      const colors = ["#E5C38E", "#F4E3B5", "#C59B63", "#FFFDF8"];
      const count = 6;

      for (let i = 0; i < count; i++) {
        const mote = document.createElement("div");
        const angle = (i * (360 / count) + Math.random() * 20) * (Math.PI / 180);
        const distance = Math.random() * 28 + 16;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;

        mote.textContent = i % 2 === 0 ? "✦" : "✧";
        mote.style.position = "absolute";
        mote.style.left = "0px";
        mote.style.top = "0px";
        mote.style.color = colors[i % colors.length];
        mote.style.fontSize = `${Math.random() * 5 + 9}px`;
        mote.style.lineHeight = "1";
        mote.style.userSelect = "none";
        mote.style.transition = "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
        mote.style.transform = "translate(-50%, -50%) scale(1)";
        mote.style.opacity = "1";

        container.appendChild(mote);

        window.requestAnimationFrame(() => {
          mote.style.transform = `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(0)`;
          mote.style.opacity = "0";
        });
      }

      window.setTimeout(() => {
        container.remove();
      }, 680);
    };

    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, [isChristmas]);

  return null;
}

/**
 * Heirloom Fluted Glass & Brushed Brass Hanging Ornaments
 * Gently swaying ornaments framing desktop viewports without obstructing content.
 */
export function HangingChristmasOrnaments() {
  const isChristmas = useIsChristmasSeason();
  if (!isChristmas) return null;

  return (
    <>
      <div
        className="hidden md:block fixed top-0 left-3 lg:left-7 z-30 pointer-events-none animate-christmas-sway-left"
        aria-hidden="true"
      >
        <HeirloomOrnamentSvg variant="emerald" cordLength={138} />
      </div>

      <div
        className="hidden md:block fixed top-0 right-3 lg:right-7 z-30 pointer-events-none animate-christmas-sway-right"
        aria-hidden="true"
      >
        <HeirloomOrnamentSvg variant="champagne" cordLength={156} />
      </div>
    </>
  );
}

function HeirloomOrnamentSvg({
  variant,
  cordLength,
}: {
  variant: "emerald" | "champagne";
  cordLength: number;
}) {
  const uid = useId().replace(/:/g, "");
  const brassId = `orn-brass-${uid}`;
  const orbId = `orn-orb-${uid}`;
  const sheenId = `orn-sheen-${uid}`;
  const topY = cordLength;

  return (
    <div className="relative w-14 lg:w-16 h-64 lg:h-72 select-none">
      {/* Subtle warm ambient halo around bauble */}
      <div
        className="absolute left-1/2 -translate-x-1/2 size-12 rounded-full bg-[#E5C38E]/20 blur-xl animate-christmas-twinkle pointer-events-none"
        style={{ top: `${Math.round((topY + 34) / 2.75)}%` }}
      />

      <svg
        viewBox="0 0 64 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_10px_18px_rgba(15,27,19,0.28)]"
      >
        <defs>
          <linearGradient
            id={brassId}
            x1="20"
            y1={topY}
            x2="44"
            y2={topY + 60}
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#FFF5D6" />
            <stop offset="0.45" stopColor="#C59B63" />
            <stop offset="1" stopColor="#8A612B" />
          </linearGradient>

          {variant === "emerald" ? (
            <radialGradient id={orbId} cx="0.36" cy="0.32" r="0.68">
              <stop offset="0%" stopColor="#5C7D60" />
              <stop offset="45%" stopColor="#263D2B" />
              <stop offset="100%" stopColor="#0E1A12" />
            </radialGradient>
          ) : (
            <radialGradient id={orbId} cx="0.36" cy="0.32" r="0.68">
              <stop offset="0%" stopColor="#FFF6DF" />
              <stop offset="42%" stopColor="#D6AE72" />
              <stop offset="100%" stopColor="#7C5424" />
            </radialGradient>
          )}

          <linearGradient
            id={sheenId}
            x1="20"
            y1={topY + 20}
            x2="44"
            y2={topY + 65}
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Fine Gold Silk Cord */}
        <line
          x1="32"
          y1="0"
          x2="32"
          y2={topY}
          stroke={`url(#${brassId})`}
          strokeWidth="1.2"
          strokeOpacity="0.85"
        />

        {/* Delicate Pine Bow & Berry Detail above Cap */}
        <path
          d={`M32 ${topY - 2} C25 ${topY - 7}, 19 ${topY - 5}, 16 ${topY - 1}`}
          stroke="#46634B"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d={`M32 ${topY - 2} C39 ${topY - 7}, 45 ${topY - 5}, 48 ${topY - 1}`}
          stroke="#46634B"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <circle cx="30.2" cy={topY - 2.5} r="1.8" fill="#8C262B" />
        <circle cx="33.8" cy={topY - 2.5} r="1.8" fill="#A13137" />

        {/* Brass Suspension Ring & Sculpted Crown Cap */}
        <circle cx="32" cy={topY + 2} r="3.4" stroke={`url(#${brassId})`} strokeWidth="1.4" />
        <path
          d={`M25 ${topY + 12} C25 ${topY + 6}, 39 ${topY + 6}, 39 ${topY + 12} L41 ${topY + 17} L23 ${topY + 17} Z`}
          fill={`url(#${brassId})`}
        />

        {/* Fluted Teardrop / Heirloom Bauble Silhouette */}
        <path
          d={`M32 ${topY + 16} C46 ${topY + 17}, 53 ${topY + 30}, 51 ${topY + 44} C49 ${topY + 56}, 39 ${topY + 66}, 32 ${topY + 71} C25 ${topY + 66}, 15 ${topY + 56}, 13 ${topY + 44} C11 ${topY + 30}, 18 ${topY + 17}, 32 ${topY + 16} Z`}
          fill={`url(#${orbId})`}
          stroke="#E5C38E"
          strokeOpacity="0.45"
          strokeWidth="0.9"
        />

        {/* Subtle Vertical Fluting Filigree Lines */}
        <path
          d={`M32 ${topY + 17} C38 ${topY + 28}, 39 ${topY + 50}, 32 ${topY + 70}`}
          stroke="#F4E3B5"
          strokeOpacity="0.28"
          strokeWidth="0.8"
        />
        <path
          d={`M32 ${topY + 17} C26 ${topY + 28}, 25 ${topY + 50}, 32 ${topY + 70}`}
          stroke="#F4E3B5"
          strokeOpacity="0.28"
          strokeWidth="0.8"
        />

        {/* Equatorial Gold Filigree Band with Micro-Stars */}
        <path
          d={`M14 ${topY + 42} Q32 ${topY + 47} 50 ${topY + 42}`}
          stroke="#F4E3B5"
          strokeOpacity="0.5"
          strokeWidth="0.9"
        />
        <circle cx="32" cy={topY + 44.5} r="1.4" fill="#FFF5D6" opacity="0.85" />
        <circle cx="22" cy={topY + 43.2} r="0.9" fill="#FFF5D6" opacity="0.65" />
        <circle cx="42" cy={topY + 43.2} r="0.9" fill="#FFF5D6" opacity="0.65" />

        {/* Specular Glass Highlight */}
        <ellipse
          cx="23"
          cy={topY + 32}
          rx="3.2"
          ry="7.5"
          transform={`rotate(-18 23 ${topY + 32})`}
          fill={`url(#${sheenId})`}
        />

        {/* Bottom Brass Finial Tip */}
        <circle cx="32" cy={topY + 73} r="2" fill={`url(#${brassId})`} />
        <path
          d={`M30.5 ${topY + 75} L33.5 ${topY + 75} L32 ${topY + 83} Z`}
          fill={`url(#${brassId})`}
        />
      </svg>
    </div>
  );
}

/**
 * Subtle Frosted Champagne & Winter Candlelight Aura for Hero Section
 */
export function ChristmasHeroAura() {
  const isChristmas = useIsChristmasSeason();
  if (!isChristmas) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      <div className="absolute -top-10 left-1/4 w-96 h-96 bg-[radial-gradient(circle,rgba(229,195,142,0.14)_0,transparent_70%)] blur-3xl animate-christmas-twinkle" />
      <div className="absolute top-1/3 right-1/5 w-80 h-80 bg-[radial-gradient(circle,rgba(45,58,44,0.08)_0,transparent_70%)] blur-2xl" />
    </div>
  );
}

/**
 * Dismissible Luxury Yuletide Concierge Card (Bottom Right)
 */
export function ChristmasGiftingBadge() {
  const isChristmas = useIsChristmasSeason();
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (window.sessionStorage.getItem("thaksha_christmas_badge_dismissed_2026")) {
      setDismissed(true);
    }
  }, []);

  if (!isChristmas || dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    window.sessionStorage.setItem("thaksha_christmas_badge_dismissed_2026", "true");
  };

  return (
    <aside
      aria-label="Yuletide Gifting Note"
      className="fixed bottom-5 right-5 z-40 max-w-sm rounded-lg border border-[#C59B63]/45 bg-[#121F17]/95 backdrop-blur-md p-4 text-[#FAF5EB] shadow-2xl animate-reveal"
    >
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-full bg-[#C59B63]/15 border border-[#C59B63]/40 flex items-center justify-center flex-shrink-0">
          <ChristmasStarIcon className="w-5 h-5" />
        </div>
        <div className="flex-1 pr-1 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] uppercase tracking-[0.25em] text-[#E5C38E] font-semibold">
              Yuletide Edition • Until Dec 25
            </span>
          </div>
          <p className="font-serif text-sm font-semibold text-[#FAF5EB] mt-0.5 tracking-wide">
            Heirloom Holiday Gifting
          </p>
          <p className="text-[11px] text-[#C8C2B6] mt-1 leading-relaxed">
            Every order through December 25 arrives in complimentary botanical keepsake wrapping
            with a gilded gift note.
          </p>
        </div>
        <button
          onClick={handleDismiss}
          className="text-[#A8A297] hover:text-[#FAF5EB] p-0.5 transition-colors"
          aria-label="Dismiss Christmas gifting note"
        >
          <X size={14} />
        </button>
      </div>
    </aside>
  );
}
