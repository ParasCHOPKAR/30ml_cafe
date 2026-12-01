"use client";

import React from "react";
import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { CoffeeSteam } from "./CoffeeSteam";

interface ChalkboardHeroProps {
  onSelectDish: (dishId: string) => void;
}

const BOARD_HOTSPOTS = [
  { id: "chai", label: "Chai — ₹10", topClass: "top-[27%] h-[12.5%]" },
  {
    id: "coffee",
    label: "Coffee (Black / Milk) — ₹10 / ₹20",
    topClass: "top-[40%] h-[11.5%]",
  },
  {
    id: "maggi",
    label: "Maggi (Plain / Veg / Cheese) — ₹35 / ₹40 / ₹60",
    topClass: "top-[52%] h-[11.5%]",
  },
  {
    id: "white-sauce-pasta",
    label: "White Sauce Pasta — ₹100",
    topClass: "top-[64%] h-[10.5%]",
  },
  {
    id: "french-fries",
    label: "French Fries — ₹60",
    topClass: "top-[75%] h-[11.5%]",
  },
];

export function ChalkboardHero({ onSelectDish }: ChalkboardHeroProps) {
  return (
    <div
      className="animate-hero-up relative mx-auto w-full max-w-[360px] sm:max-w-md"
      style={{ animationDelay: "180ms" }}
    >
      {/* Breathing warm garden & espresso ambient aura */}
      <div
        className="animate-glow-breathe pointer-events-none absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-[#EFE09D]/20 via-[#C86D44]/18 to-[#6B8F71]/25 blur-3xl sm:-inset-6"
        aria-hidden="true"
      />

      {/* Floating top status tag */}
      <div className="animate-float-gentle pointer-events-none absolute -top-3.5 right-3 z-20 inline-flex items-center gap-2 rounded-full border border-[#EFE09D]/35 bg-[#12221C]/95 px-3 py-1 text-[11px] font-medium tracking-wide text-[#EFE09D] shadow-lg backdrop-blur-md sm:right-4">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6B8F71] opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#A9C9AE]" />
        </span>
        Brewing Fresh Now
      </div>

      {/* Illustrated 30 ml Cafe Chalkboard Menu */}
      <div className="group/board relative overflow-hidden rounded-3xl border border-[#EFE09D]/25 bg-[#12221C] shadow-[0_28px_75px_-12px_rgba(0,0,0,0.85)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#EFE09D]/45 hover:shadow-[0_34px_85px_-12px_rgba(239,224,157,0.2)]">
        <div className="relative aspect-[3/4] w-full">
          <Image
            src="/images/chalkboard-menu.jpg"
            alt="30 ml Cafe Menu chalkboard featuring Chai ₹10, Coffee Black/Milk ₹10/₹20, Maggi Plain/Veg/Cheese ₹35/₹40/₹60, White Sauce Pasta ₹100, and French Fries ₹60"
            width={768}
            height={1024}
            sizes="(max-width: 768px) 100vw, 448px"
            preload={true}
            className="h-full w-full object-cover transition-transform duration-700 group-hover/board:scale-[1.015]"
          />

          {/* Subtle top vignette glow */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/[0.03]"
            aria-hidden="true"
          />

          {/* Animated coffee & chai steam overlays aligned to cups on the board */}
          <CoffeeSteam
            size="sm"
            className="absolute left-[49.5%] top-[1%] -translate-x-1/2 opacity-90"
          />
          <CoffeeSteam
            size="sm"
            className="absolute left-[11.5%] top-[22%] opacity-85"
          />
          <CoffeeSteam
            size="sm"
            className="absolute left-[12%] top-[34%] opacity-85"
          />

          {/* Interactive row hotspots aligned to each menu item on the board */}
          {BOARD_HOTSPOTS.map((spot) => (
            <button
              key={spot.id}
              type="button"
              onClick={() => onSelectDish(spot.id)}
              aria-label={`Jump to ${spot.label}`}
              className={`group/spot absolute inset-x-[6%] ${spot.topClass} flex cursor-pointer items-center justify-end rounded-xl pr-3 transition-all duration-200 hover:bg-white/[0.06] hover:ring-1 hover:ring-[#EFE09D]/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFE09D]`}
            >
              <span className="inline-flex translate-x-1 items-center gap-1 rounded-full border border-[#EFE09D]/35 bg-[#141312]/85 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#EFE09D] opacity-0 shadow-md backdrop-blur-sm transition-all duration-200 group-hover/spot:translate-x-0 group-hover/spot:opacity-100">
                View
                <ArrowDownRight className="h-3 w-3" />
              </span>
            </button>
          ))}
        </div>
      </div>

      <p className="mt-3.5 text-center text-xs tracking-wide text-[#F5EFE6]/55">
        Tap any item on the board to jump to it • 100% Vegetarian Kitchen
      </p>
    </div>
  );
}
