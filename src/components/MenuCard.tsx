"use client";

import React, { useState } from "react";
import { Clock, Minus, Plus, Sparkles } from "lucide-react";
import type { MenuItem, MenuVariant } from "@/data/menu";
import { DishArtwork } from "./DishArtwork";

interface MenuCardProps {
  item: MenuItem;
  isHighlighted: boolean;
  getQuantity: (cartKey: string) => number;
  onAdd: (item: MenuItem, variant: MenuVariant, prepPreference: string) => void;
  onIncrement: (cartKey: string) => void;
  onDecrement: (cartKey: string) => void;
}

export function buildCartKey(variantId: string, prepPreference: string) {
  return `${variantId}::${prepPreference}`;
}

export function MenuCard({
  item,
  isHighlighted,
  getQuantity,
  onAdd,
  onIncrement,
  onDecrement,
}: MenuCardProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    item.variants[0].id
  );
  const [selectedPrep, setSelectedPrep] = useState<string>(
    item.prepPreferences[0]
  );

  const activeVariant =
    item.variants.find((v) => v.id === selectedVariantId) ?? item.variants[0];
  const cartKey = buildCartKey(activeVariant.id, selectedPrep);
  const qty = getQuantity(cartKey);

  function getVariantTotalQty(variantId: string) {
    return item.prepPreferences.reduce(
      (sum, prep) => sum + getQuantity(buildCartKey(variantId, prep)),
      0
    );
  }

  const accentBorder =
    item.chalkTone === "pink"
      ? "hover:border-[#E89B93]/40"
      : "hover:border-[#EFE09D]/40";

  const accentPill =
    item.chalkTone === "pink"
      ? "bg-[#E89B93] text-[#0D1B17] border-[#E89B93]"
      : "bg-[#EFE09D] text-[#0D1B17] border-[#EFE09D]";

  const badgeTone =
    item.chalkTone === "pink"
      ? "bg-[#E89B93]/15 text-[#E89B93] border-[#E89B93]/25"
      : "bg-[#EFE09D]/15 text-[#EFE09D] border-[#EFE09D]/25";

  return (
    <article
      id={`dish-${item.id}`}
      className={`group relative flex flex-col justify-between rounded-3xl border bg-[#142620]/75 p-5 backdrop-blur-md transition-all duration-300 sm:p-6 ${
        isHighlighted
          ? "border-[#EFE09D] ring-2 ring-[#EFE09D]/35 shadow-[0_0_40px_-10px_rgba(239,224,157,0.32)]"
          : `border-white/12 ${accentBorder} hover:-translate-y-0.5 hover:bg-[#182E26]/90`
      }`}
    >
      {/* Top row: Veg mark + Badge + Prep time */}
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {/* Indian Veg symbol */}
            <span
              className="inline-flex h-4 w-4 items-center justify-center rounded-[3px] border border-[#6B8F71]"
              title="100% Vegetarian"
            >
              <span className="h-2 w-2 rounded-full bg-[#6B8F71]" />
            </span>

            {item.badge && (
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${badgeTone}`}
              >
                <Sparkles className="h-3 w-3" />
                {item.badge}
              </span>
            )}
          </div>

          <span className="inline-flex items-center gap-1 text-xs text-[#F5EFE6]/55">
            <Clock className="h-3.5 w-3.5" />
            {item.prepTime}
          </span>
        </div>

        {/* Dish Title + Artwork */}
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <h3 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold tracking-tight text-[#F5EFE6]">
              {item.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#F5EFE6]/70">
              {item.description}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0B1713]/80 p-2 transition-transform duration-300 group-hover:scale-105">
            <DishArtwork itemId={item.id} />
          </div>
        </div>

        {/* Variant Selector Pills */}
        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between text-xs text-[#F5EFE6]/50">
            <span>
              {item.variants.length > 1 ? "Choose style" : "Serving"}
            </span>
            {activeVariant.note && (
              <span className="text-[#F5EFE6]/65">{activeVariant.note}</span>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {item.variants.map((variant) => {
              const isSelected = variant.id === activeVariant.id;
              const variantQty = getVariantTotalQty(variant.id);

              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedVariantId(variant.id)}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E89B93] ${
                    isSelected
                      ? accentPill
                      : "border-white/12 bg-[#0B1713]/75 text-[#F5EFE6]/85 hover:border-white/25 hover:text-[#F5EFE6]"
                  }`}
                >
                  <span>{variant.label}</span>
                  <span
                    className={`font-[family-name:var(--font-jetbrains)] ${
                      isSelected ? "text-[#0D1B17]/85" : "text-[#F5EFE6]/55"
                    }`}
                  >
                    ₹{variant.price}
                  </span>
                  {variantQty > 0 && (
                    <span
                      className={`ml-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold ${
                        isSelected
                          ? "bg-[#0D1B17] text-[#F5EFE6]"
                          : "bg-[#C86D44] text-white"
                      }`}
                    >
                      {variantQty}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Prep / Taste Preference */}
          <div className="mt-3.5">
            <span className="mb-1.5 block text-[11px] font-medium text-[#F5EFE6]/45">
              Preparation style
            </span>
            <div className="flex flex-wrap gap-1.5">
              {item.prepPreferences.map((prep) => {
                const isActivePrep = prep === selectedPrep;
                return (
                  <button
                    key={prep}
                    type="button"
                    onClick={() => setSelectedPrep(prep)}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-all active:scale-95 ${
                      isActivePrep
                        ? "border-[#A9C9AE]/55 bg-[#6B8F71]/25 text-[#A9C9AE]"
                        : "border-white/10 bg-[#0B1713]/50 text-[#F5EFE6]/60 hover:border-white/20 hover:text-[#F5EFE6]/85"
                    }`}
                  >
                    {prep}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Bar: Dynamic Price + Add/Stepper */}
      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
        <div>
          <span className="block text-[11px] uppercase tracking-wider text-[#F5EFE6]/45">
            {activeVariant.label} • {selectedPrep}
          </span>
          <span className="font-[family-name:var(--font-jetbrains)] text-2xl font-semibold text-[#F5EFE6]">
            ₹{activeVariant.price}
          </span>
        </div>

        {qty === 0 ? (
          <button
            type="button"
            onClick={() => onAdd(item, activeVariant, selectedPrep)}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-2xl bg-[#F5EFE6] px-4.5 py-2.5 text-sm font-semibold text-[#0D1B17] shadow-sm transition-all hover:bg-[#EFE09D] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFE09D]"
          >
            <Plus className="h-4 w-4" />
            Add to Tray
          </button>
        ) : (
          <div className="inline-flex items-center gap-2 rounded-2xl border border-[#EFE09D]/40 bg-[#0B1713] p-1">
            <button
              type="button"
              onClick={() => onDecrement(cartKey)}
              aria-label={`Remove one ${item.name} (${activeVariant.label}, ${selectedPrep})`}
              className="flex h-9 w-9 items-center justify-center rounded-xl text-[#F5EFE6] transition-colors hover:bg-white/10 active:scale-90"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="min-w-6 text-center font-[family-name:var(--font-jetbrains)] text-sm font-semibold text-[#EFE09D]">
              {qty}
            </span>
            <button
              type="button"
              onClick={() => onIncrement(cartKey)}
              aria-label={`Add one more ${item.name} (${activeVariant.label}, ${selectedPrep})`}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFE09D] text-[#0D1B17] transition-colors hover:bg-[#f5eab5] active:scale-90"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
