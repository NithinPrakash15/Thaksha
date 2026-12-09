import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles } from "lucide-react";
import christmasHeroImg from "@/assets/christmas-hero.jpg";
import { ProductCard } from "@/components/ProductCard";
import type { DbProductSummary } from "@/lib/server-products";
import { useChristmasMotion, useIsChristmasSeason } from "@/lib/christmas-theme";

/**
 * Refined 4-Point Champagne Gold Editorial Star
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
        d="M12 2L13.85 10.15L22 12L13.85 13.85L12 22L10.15 13.85L2 12L10.15 10.15L12 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Slim, Tasteful Festive Announcement Bar
 */
export function ChristmasTopBanner() {
  const isChristmas = useIsChristmasSeason();
  if (!isChristmas) return null;

  return (
    <div className="relative bg-[#123B2E] text-[#F8F5EF] border-b border-[#D6B779]/35 py-2.5 px-4 z-40">
      <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-[10px] uppercase tracking-[0.24em] font-medium">
        <span className="inline-flex items-center gap-2 text-[#D6B779]">
          <ChristmasNorthStar className="w-2.5 h-2.5" />
          <span>The Christmas Atelier</span>
        </span>
        <span className="hidden sm:inline text-[#D6B779]/45">·</span>
        <span className="text-[#F8F5EF]/85 font-light tracking-[0.18em]">
          Complimentary express shipping across India on orders above ₹4,999
        </span>
      </div>
    </div>
  );
}

/**
 * Optional, Whisper-Light Atmospheric Snowfall
 * Sparse soft-focus snow motes that respect user motion preferences.
 */
export function ChristmasSnowfallCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isChristmas = useIsChristmasSeason();
  const { motionEnabled } = useChristmasMotion();

  useEffect(() => {
    if (!isChristmas || !motionEnabled) return;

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

    const particleCount = 22;
    const particles = Array.from({ length: particleCount }).map((_, i) => {
      const isGold = i % 6 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: isGold ? Math.random() * 1.3 + 0.8 : Math.random() * 2.0 + 1.0,
        speedY: Math.random() * 0.34 + 0.14,
        swayAmp: Math.random() * 0.25 + 0.08,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.009 + 0.004,
        opacity: isGold ? Math.random() * 0.24 + 0.14 : Math.random() * 0.32 + 0.14,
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
          ctx.fillStyle = "#D6B779";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 1.8);
          grad.addColorStop(0, "rgba(248, 245, 239, 0.95)");
          grad.addColorStop(1, "rgba(248, 245, 239, 0)");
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
  }, [isChristmas, motionEnabled]);

  if (!isChristmas || !motionEnabled) return null;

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
 * Fine-Line Botanical Pine, Ornament & Gold Garland Vignette
 */
function BotanicalPineSprig({
  className = "w-24 h-24",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const gradId = `xmas-foil-${uid}`;

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${flip ? "scale-x-[-1] scale-y-[-1]" : ""}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="10"
          y1="10"
          x2="108"
          y2="108"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#F8F5EF" />
          <stop offset="0.45" stopColor="#D6B779" />
          <stop offset="1" stopColor="#8F703B" />
        </linearGradient>
      </defs>

      <path
        d="M12 14 C36 22, 62 42, 86 78"
        stroke={`url(#${gradId})`}
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M20 16 C45 14, 72 22, 98 38"
        stroke={`url(#${gradId})`}
        strokeWidth="0.95"
        strokeLinecap="round"
        opacity="0.65"
      />

      {[
        "M26 20 L18 33 M26 20 L23 36 M26 20 L35 30",
        "M42 30 L33 45 M42 30 L40 48 M42 30 L53 40",
        "M58 44 L48 60 M58 44 L57 63 M58 44 L71 53",
        "M42 17 L50 6 M42 17 L57 10 M42 17 L43 5",
        "M64 21 L73 10 M64 21 L80 15 M64 21 L66 8",
      ].map((d, i) => (
        <path
          key={i}
          d={d}
          stroke={`url(#${gradId})`}
          strokeWidth="0.85"
          strokeLinecap="round"
          opacity="0.72"
        />
      ))}

      {/* Subtle Burgundy Berry Accents */}
      <circle cx="30" cy="24" r="2.1" fill="#702D36" />
      <circle cx="35" cy="21" r="1.6" fill="#8E3B46" />

      {/* Delicate Hanging Gold Ornament Silhouette */}
      <line x1="78" y1="30" x2="78" y2="41" stroke="#D6B779" strokeWidth="0.85" opacity="0.8" />
      <circle
        cx="78"
        cy="46.5"
        r="5"
        stroke="#D6B779"
        strokeWidth="0.95"
        fill="#123B2E"
        fillOpacity="0.6"
      />
      <circle cx="78" cy="46.5" r="1.3" fill="#D6B779" opacity="0.9" />
    </svg>
  );
}

/**
 * Centered Garland & Gold Star Section Divider
 */
export function ChristmasGarlandDivider({ label }: { label?: string }) {
  const isChristmas = useIsChristmasSeason();
  if (!isChristmas) return null;

  return (
    <div
      className="mx-auto max-w-7xl px-6 md:px-10 pt-6 pb-1 flex items-center justify-center gap-4"
      aria-hidden="true"
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D6B779]/40 to-[#D6B779]/60" />
      <div className="flex items-center gap-3 text-[#123B2E]/80">
        {/* Delicate symmetric pine garland flourish */}
        <svg viewBox="0 0 64 18" className="w-12 h-4 text-[#123B2E]/70" fill="none">
          <path d="M2 9 C18 9, 26 4, 32 9 C38 4, 46 9, 62 9" stroke="#D6B779" strokeWidth="1" />
          <path
            d="M12 9 L8 4 M18 8 L15 3 M24 7 L22 2"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
          <path
            d="M52 9 L56 4 M46 8 L49 3 M40 7 L42 2"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
          <circle cx="32" cy="9" r="2.2" fill="#702D36" />
        </svg>
        {label && (
          <span className="font-serif italic text-xs tracking-[0.22em] uppercase text-[#123B2E]">
            {label}
          </span>
        )}
        <ChristmasNorthStar className="w-2.5 h-2.5 text-[#D6B779]" />
      </div>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#D6B779]/40 to-[#D6B779]/60" />
    </div>
  );
}

/**
 * Cinematic Luxury Christmas Hero Section
 * Full-bleed editorial presentation on desktop and tailored visual framing on mobile.
 */
export function ChristmasHero() {
  return (
    <section
      id="top"
      className="relative bg-[#123B2E] text-[#F8F5EF] overflow-hidden border-b border-[#D6B779]/30 lg:min-h-[520px] xl:min-h-[560px] lg:flex lg:items-center"
    >
      {/* Subtle architectural champagne-gold inset border on desktop */}
      <div
        className="hidden lg:block absolute inset-4 border border-[#D6B779]/20 pointer-events-none z-20"
        aria-hidden="true"
      />

      {/* Mobile Image Showcase (clean crop preserving tree, candles & neem comb gift) */}
      <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden lg:hidden">
        <img
          src={christmasHeroImg}
          alt="Thaksha Christmas tree lit with warm golden lights beside a handcrafted neem wood comb and ivory linen gift wrap"
          className="h-full w-full object-cover object-[72%_55%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#123B2E] via-[#123B2E]/35 to-transparent" />
      </div>

      {/* Desktop Full-Bleed Editorial Backdrop */}
      <div className="hidden lg:block absolute inset-0 z-0">
        <img
          src={christmasHeroImg}
          alt="Thaksha Christmas tree lit with warm golden lights beside a handcrafted neem wood comb and ivory linen gift wrap"
          className="h-full w-full object-cover object-[68%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#123B2E]/95 via-[#123B2E]/58 via-38% to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#123B2E]/55 via-transparent to-[#123B2E]/25" />
      </div>

      {/* Foreground Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-12 pt-3 sm:pb-14 lg:py-20 md:px-10">
        <div className="max-w-xl animate-christmas-fade">
          <div className="mb-5 inline-flex items-center gap-2.5 border border-[#D6B779]/35 bg-[#123B2E]/70 px-3.5 py-1.5 backdrop-blur-sm">
            <ChristmasNorthStar className="w-3 h-3 text-[#D6B779]" />
            <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#D6B779]">
              Holiday Season · Until Dec 25
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] leading-[1.02] tracking-tight text-[#F8F5EF]">
            Make This Christmas{" "}
            <span className="italic font-normal text-[#D6B779]">Unforgettable</span>
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#F8F5EF]/88 font-light max-w-md">
            Celebrate the season with something special.
          </p>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#D6B779]/85 max-w-md">
            Hand-carved seasoned neem wood heirlooms, cured in cold-pressed botanical oils and
            presented for timeless holiday gifting.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="#christmas-collections"
              className="inline-flex items-center justify-center gap-3 bg-[#D6B779] px-9 py-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#123B2E] shadow-lg transition-all duration-300 hover:bg-[#F8F5EF] hover:text-[#123B2E] active:scale-[0.99] w-full sm:w-auto"
            >
              <span>Shop Now</span>
              <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* Subtle Corner Botanical Detail on Desktop */}
      <div className="hidden lg:block absolute top-3 right-3 z-20 pointer-events-none opacity-65">
        <BotanicalPineSprig className="w-24 h-24 scale-x-[-1]" />
      </div>
    </section>
  );
}

type CollectionTab = "specials" | "bestsellers" | "gifts";

/**
 * Curated Christmas Shopping Collections using Genuine Catalog Products
 */
export function ChristmasCollections({ products }: { products: DbProductSummary[] }) {
  const [activeTab, setActiveTab] = useState<CollectionTab>("specials");

  const tabs: Array<{ id: CollectionTab; label: string; subtitle: string }> = [
    {
      id: "specials",
      label: "Christmas Specials",
      subtitle: "Signature heirloom pieces curated for the festive season.",
    },
    {
      id: "bestsellers",
      label: "Festive Bestsellers",
      subtitle: "Ready-to-dispatch patron favorites in stock for immediate gifting.",
    },
    {
      id: "gifts",
      label: "Gift Collection",
      subtitle: "Our complete collection of sculpted combs, travel sleeves, and paddle brushes.",
    },
  ];

  const visibleProducts = useMemo(() => {
    if (activeTab === "specials") {
      const specials = products.filter((p) => p.isFeatured || Boolean(p.compareAt));
      return specials.length > 0 ? specials : products;
    }
    if (activeTab === "bestsellers") {
      return [...products].sort((a, b) => {
        const stockDiff = (b.stock > 0 ? 1 : 0) - (a.stock > 0 ? 1 : 0);
        if (stockDiff !== 0) return stockDiff;
        return b.stock - a.stock;
      });
    }
    return products;
  }, [activeTab, products]);

  const currentTabMeta = tabs.find((t) => t.id === activeTab) || tabs[0];

  return (
    <section
      id="christmas-collections"
      className="mx-auto max-w-7xl px-6 pt-3 pb-10 md:px-10 md:pt-5 md:pb-12 scroll-mt-20"
    >
      <header className="mb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="mb-2 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#702D36] font-semibold">
            <ChristmasNorthStar className="w-2.5 h-2.5 text-[#D6B779]" />
            <span>Holiday Curation</span>
          </span>
          <h2 className="max-w-3xl font-serif text-3xl sm:text-4xl md:text-5xl leading-tight text-[#123B2E]">
            Gifts shaped by nature, <span className="italic font-normal">carved</span> to endure.
          </h2>
          <p className="mt-2 text-sm text-[#123B2E]/70 max-w-xl">{currentTabMeta.subtitle}</p>
        </div>

        <Link
          to="/shop"
          className="text-xs uppercase tracking-[0.2em] text-[#123B2E] hover:text-[#702D36] border-b border-[#D6B779] pb-1 self-start transition-colors"
        >
          View Full Catalog ({products.length}) →
        </Link>
      </header>

      {/* Collection Filter Tabs */}
      <div
        role="tablist"
        aria-label="Christmas Gift Collections"
        className="mb-8 flex flex-wrap gap-2.5 border-y border-[#123B2E]/10 py-3.5"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2 text-[11px] uppercase tracking-[0.2em] transition-all duration-200 border ${
                isActive
                  ? "bg-[#123B2E] text-[#F8F5EF] border-[#123B2E] shadow-sm"
                  : "bg-transparent text-[#123B2E]/75 border-[#123B2E]/15 hover:border-[#D6B779] hover:text-[#123B2E]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        className={`grid gap-6 lg:gap-8 ${
          visibleProducts.length === 1
            ? "grid-cols-1 max-w-md"
            : visibleProducts.length === 2
              ? "grid-cols-1 md:grid-cols-2"
              : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {visibleProducts.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </section>
  );
}

/**
 * Refined Christmas Promotional Section (Genuine Store Privileges Only)
 */
export function ChristmasPromotionalBanner() {
  const isChristmas = useIsChristmasSeason();
  if (!isChristmas) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 pb-10 md:px-10 md:pb-12">
      <div className="relative overflow-hidden bg-[#123B2E] text-[#F8F5EF] border border-[#D6B779]/40 p-7 sm:p-10 md:p-12 shadow-xl">
        {/* Subtle inset hairline & corner botanical detail */}
        <div
          className="absolute inset-3 border border-[#D6B779]/20 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="hidden sm:block absolute -top-2 -right-2 pointer-events-none opacity-65"
          aria-hidden="true"
        >
          <BotanicalPineSprig className="w-28 h-28 scale-x-[-1]" />
        </div>

        <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_auto] items-center">
          <div className="max-w-2xl">
            <span className="inline-block bg-[#702D36] text-[#F8F5EF] px-3 py-1 text-[10px] uppercase tracking-[0.24em] font-medium mb-4">
              Seasonal Privilege
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#F8F5EF] leading-tight">
              Complimentary Express Dispatch{" "}
              <span className="italic font-normal text-[#D6B779]">Above ₹4,999</span>
            </h3>
            <p className="mt-4 text-sm sm:text-base text-[#F8F5EF]/80 leading-relaxed">
              Every handcrafted neem comb and brush is individually inspected, finished in
              cold-pressed botanical oils, and dispatched within 24 hours via our express air
              courier partners across India.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
            <Link
              to="/shop"
              className="inline-flex items-center justify-center gap-2.5 bg-[#D6B779] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#123B2E] transition-colors hover:bg-[#F8F5EF]"
            >
              <span>Shop Gift Collection</span>
              <ArrowRight size={14} />
            </Link>
            <span className="text-center text-[10px] uppercase tracking-[0.22em] text-[#D6B779]/80">
              Active through December 25
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Subtle Botanical Corner Flourishes for Editorial Quote Cards
 */
export function ChristmasCardFlourishes() {
  const isChristmas = useIsChristmasSeason();
  if (!isChristmas) return null;

  return (
    <>
      <div className="absolute top-2 left-2 pointer-events-none opacity-45" aria-hidden="true">
        <BotanicalPineSprig className="w-16 h-16" />
      </div>
      <div className="absolute bottom-2 right-2 pointer-events-none opacity-45" aria-hidden="true">
        <BotanicalPineSprig className="w-16 h-16" flip />
      </div>
    </>
  );
}

/**
 * Balanced Two-Column Editorial Story + Patron Quote Spread for Christmas Season
 * Replaces stacked narrow single-column blocks to eliminate empty vertical/side voids.
 */
export function ChristmasEditorialBand() {
  return (
    <section
      id="craft"
      className="bg-[#EFE9DC]/75 border-y border-[#D6B779]/35 px-6 py-12 md:px-10 md:py-14"
    >
      <div className="mx-auto max-w-7xl grid gap-8 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center bg-[#FAF7F0] border border-[#123B2E]/10 p-7 sm:p-9">
          <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#702D36]">
            <ChristmasNorthStar className="w-2.5 h-2.5 text-[#D6B779]" />
            <span>The Craft of Neem</span>
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-[#123B2E] leading-tight">
            Rooted in ancient botanicals. Shaped for modern rituals.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#123B2E]/75 leading-relaxed">
            Unlike brittle injection-molded plastics that create static friction and tear hair
            cuticles, seasoned neem wood is naturally antimicrobial, low-friction, and smooth. With
            every stroke, our combs massage the scalp and distribute vital sebum oils from root to
            tip.
          </p>
        </div>

        <div className="lg:col-span-6 relative flex flex-col justify-center bg-[#123B2E] text-[#F8F5EF] border border-[#D6B779]/40 p-7 sm:p-9 shadow-md">
          <ChristmasCardFlourishes />
          <span className="text-[10px] uppercase tracking-[0.28em] text-[#D6B779] mb-3 relative z-10">
            Patron Reflections
          </span>
          <p className="font-serif text-2xl sm:text-3xl italic leading-relaxed text-[#F8F5EF] relative z-10">
            &quot;The Origin comb completely changed my evening hair routine. The weight in the hand
            feels grounding, and there is zero static even in dry weather.&quot;
          </p>
          <p className="mt-5 text-xs uppercase tracking-[0.25em] text-[#D6B779] font-medium relative z-10">
            Priya Nambiar • Verified Patron
          </p>
        </div>
      </div>
    </section>
  );
}

/**
 * Cohesive Festive Footer Crest & Motion Control Toggle
 */
export function ChristmasFooterTop() {
  const isChristmas = useIsChristmasSeason();
  if (!isChristmas) return null;

  return (
    <div className="mx-auto max-w-7xl mb-6 flex items-center justify-center gap-4">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D6B779]/40" />
      <div className="inline-flex items-center gap-2.5 text-[10px] uppercase tracking-[0.28em] text-[#D6B779]">
        <ChristmasNorthStar className="w-2.5 h-2.5" />
        <span className="font-serif italic text-xs tracking-[0.2em]">
          Season&apos;s Greetings from Thaksha
        </span>
        <ChristmasNorthStar className="w-2.5 h-2.5" />
      </div>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D6B779]/40" />
    </div>
  );
}

export function ChristmasMotionToggle() {
  const isChristmas = useIsChristmasSeason();
  const { motionEnabled, toggleMotion } = useChristmasMotion();
  if (!isChristmas) return null;

  return (
    <button
      type="button"
      onClick={toggleMotion}
      className="inline-flex items-center gap-1.5 border border-[#D6B779]/30 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#D6B779]/90 hover:border-[#D6B779] hover:text-[#F8F5EF] transition-colors"
      aria-pressed={!motionEnabled}
    >
      <Sparkles size={11} />
      <span>Snowfall: {motionEnabled ? "On" : "Off"}</span>
    </button>
  );
}
