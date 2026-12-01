"use client";

import React, { useMemo, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import {
  ArrowUp,
  ArrowUpDown,
  CheckCircle2,
  Coffee,
  Flame,
  Leaf,
  Phone,
  Search,
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
  X,
} from "lucide-react";
import {
  CAFE_MENU,
  CATEGORY_TABS,
  type MenuCategory,
  type MenuItem,
  type MenuVariant,
} from "@/data/menu";
import { ChalkboardHero } from "./ChalkboardHero";
import { CoffeeSteam } from "./CoffeeSteam";
import { buildCartKey, MenuCard } from "./MenuCard";
import { type CartEntry, OrderDrawer } from "./OrderDrawer";
import { VisitCraftSection } from "./VisitCraftSection";

type MenuSort = "board" | "price-asc" | "prep-asc";

const CART_STORAGE_KEY = "30ml-cafe-tray-v1";
const CART_EVENT_NAME = "30ml-tray-change";
const EMPTY_CART: Record<string, CartEntry> = {};

let cachedRawCart: string | null = null;
let cachedParsedCart: Record<string, CartEntry> = EMPTY_CART;

function subscribeToCartStore(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CART_EVENT_NAME, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CART_EVENT_NAME, callback);
  };
}

function getCartSnapshot(): Record<string, CartEntry> {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (raw === cachedRawCart) {
      return cachedParsedCart;
    }
    cachedRawCart = raw;
    if (!raw) {
      cachedParsedCart = EMPTY_CART;
      return cachedParsedCart;
    }
    const parsed = JSON.parse(raw) as Record<string, CartEntry>;
    cachedParsedCart =
      parsed && typeof parsed === "object" ? parsed : EMPTY_CART;
    return cachedParsedCart;
  } catch {
    return EMPTY_CART;
  }
}

function getCartServerSnapshot(): Record<string, CartEntry> {
  return EMPTY_CART;
}

function updateStoredCart(
  updater: (prev: Record<string, CartEntry>) => Record<string, CartEntry>
) {
  const current = getCartSnapshot();
  const next = updater(current);
  try {
    const raw = JSON.stringify(next);
    cachedRawCart = raw;
    cachedParsedCart = next;
    localStorage.setItem(CART_STORAGE_KEY, raw);
    window.dispatchEvent(new Event(CART_EVENT_NAME));
  } catch {
    // Ignore storage quota or private-browsing errors
  }
}

export function CafeMenuClient() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [underFiftyOnly, setUnderFiftyOnly] = useState(false);
  const [sortBy, setSortBy] = useState<MenuSort>("board");
  const [highlightedDishId, setHighlightedDishId] = useState<string | null>(
    null
  );
  const cart = useSyncExternalStore(
    subscribeToCartStore,
    getCartSnapshot,
    getCartServerSnapshot
  );
  const [isTrayOpen, setIsTrayOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function showToast(message: string) {
    setToastMessage(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }

  const filteredMenu = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = CAFE_MENU.filter((item) => {
      if (activeCategory !== "all" && item.category !== activeCategory) {
        return false;
      }

      if (underFiftyOnly) {
        const hasBudgetOption = item.variants.some((v) => v.price <= 50);
        if (!hasBudgetOption) return false;
      }

      if (!query) return true;

      const matchesTitle = item.name.toLowerCase().includes(query);
      const matchesDesc = item.description.toLowerCase().includes(query);
      const matchesVariant = item.variants.some((v) =>
        v.label.toLowerCase().includes(query)
      );

      return matchesTitle || matchesDesc || matchesVariant;
    });

    if (sortBy === "price-asc") {
      return [...filtered].sort(
        (a, b) =>
          Math.min(...a.variants.map((v) => v.price)) -
          Math.min(...b.variants.map((v) => v.price))
      );
    }

    if (sortBy === "prep-asc") {
      return [...filtered].sort((a, b) => a.prepMinutes - b.prepMinutes);
    }

    return filtered;
  }, [activeCategory, searchQuery, underFiftyOnly, sortBy]);

  const cartEntries = useMemo(() => Object.values(cart), [cart]);
  const totalItems = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartEntries]
  );
  const totalPrice = useMemo(
    () =>
      cartEntries.reduce(
        (sum, entry) => sum + entry.unitPrice * entry.quantity,
        0
      ),
    [cartEntries]
  );

  function getQuantity(cartKey: string) {
    return cart[cartKey]?.quantity ?? 0;
  }

  function handleAdd(
    item: MenuItem,
    variant: MenuVariant,
    prepPreference: string
  ) {
    const cartKey = buildCartKey(variant.id, prepPreference);
    updateStoredCart((prev) => {
      const existing = prev[cartKey];
      return {
        ...prev,
        [cartKey]: {
          cartKey,
          variantId: variant.id,
          itemId: item.id,
          itemName: item.name,
          variantLabel: variant.label,
          prepPreference,
          prepMinutes: item.prepMinutes,
          unitPrice: variant.price,
          quantity: existing ? existing.quantity + 1 : 1,
        },
      };
    });
    showToast(`Added ${item.name} (${variant.label}) to Tray`);
  }

  function handleIncrement(cartKey: string) {
    updateStoredCart((prev) => {
      const existing = prev[cartKey];
      if (!existing) return prev;
      return {
        ...prev,
        [cartKey]: {
          ...existing,
          quantity: existing.quantity + 1,
        },
      };
    });
  }

  function handleDecrement(cartKey: string) {
    updateStoredCart((prev) => {
      const existing = prev[cartKey];
      if (!existing) return prev;
      if (existing.quantity <= 1) {
        const next = { ...prev };
        delete next[cartKey];
        return next;
      }
      return {
        ...prev,
        [cartKey]: {
          ...existing,
          quantity: existing.quantity - 1,
        },
      };
    });
  }

  function handleSelectFromBoard(dishId: string) {
    setActiveCategory("all");
    setSearchQuery("");
    setUnderFiftyOnly(false);
    setHighlightedDishId(dishId);

    requestAnimationFrame(() => {
      const el = document.getElementById(`dish-${dishId}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });

    setTimeout(() => {
      setHighlightedDishId((current) => (current === dishId ? null : current));
    }, 2400);
  }

  function handleAddCombo(pairs: Array<{ itemId: string; variantId: string }>) {
    updateStoredCart((prev) => {
      const next = { ...prev };
      for (const pair of pairs) {
        const item = CAFE_MENU.find((m) => m.id === pair.itemId);
        const variant = item?.variants.find((v) => v.id === pair.variantId);
        if (!item || !variant) continue;

        const prepPreference = item.prepPreferences[0];
        const cartKey = buildCartKey(variant.id, prepPreference);
        const existing = next[cartKey];
        next[cartKey] = {
          cartKey,
          variantId: variant.id,
          itemId: item.id,
          itemName: item.name,
          variantLabel: variant.label,
          prepPreference,
          prepMinutes: item.prepMinutes,
          unitPrice: variant.price,
          quantity: existing ? existing.quantity + 1 : 1,
        };
      }
      return next;
    });
    showToast("Pairing added to Tray");
    setIsTrayOpen(true);
  }

  function resetFilters() {
    setActiveCategory("all");
    setSearchQuery("");
    setUnderFiftyOnly(false);
    setSortBy("board");
  }

  return (
    <div className="relative min-h-screen bg-[#0D1B17] text-[#F5EFE6]">
      {/* Rich botanical & espresso radial backdrops */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_at_top_right,_rgba(200,109,68,0.18),_rgba(107,143,113,0.14)_48%,_transparent_78%)]"
        aria-hidden="true"
      />

      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0D1B17]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 sm:px-6 sm:py-2.5">
          <a
            href="#"
            className="group flex items-center gap-3 focus-visible:outline-none sm:gap-3.5"
          >
            <Image
              src="/images/logo.png"
              alt="30 ml Cafe logo"
              width={640}
              height={640}
              sizes="72px"
              loading="eager"
              className="h-14 w-14 shrink-0 object-contain drop-shadow-[0_4px_12px_rgba(239,224,157,0.2)] transition-transform duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_6px_18px_rgba(239,224,157,0.35)] sm:h-[72px] sm:w-[72px]"
            />
            <div className="leading-tight">
              <span className="block font-[family-name:var(--font-fraunces)] text-lg font-semibold tracking-tight text-[#F5EFE6] sm:text-2xl">
                30 ml Cafe
              </span>
              <span className="block text-[10px] uppercase tracking-[0.18em] text-[#A9C9AE]/80 sm:text-[11px] sm:tracking-[0.2em]">
                Garden Brews &amp; Bites
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-[#F5EFE6]/75 md:flex">
            <a
              href="#menu"
              className="transition-colors hover:text-[#EFE09D]"
            >
              Menu
            </a>
            <a
              href="#combos"
              className="transition-colors hover:text-[#EFE09D]"
            >
              Pocket Combos
            </a>
            <a
              href="#visit"
              className="transition-colors hover:text-[#EFE09D]"
            >
              Hours &amp; Craft
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setIsTrayOpen(true)}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-[#142620]/90 px-3.5 py-2 text-sm font-medium text-[#F5EFE6] shadow-sm transition-all hover:border-[#EFE09D]/50 hover:bg-[#193028] active:scale-95"
          >
            <ShoppingBag className="h-4 w-4 text-[#E89B93]" />
            <span>Tray</span>
            {totalItems > 0 && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-[#EFE09D] px-2 py-0.5 font-[family-name:var(--font-jetbrains)] text-xs font-bold text-[#0D1B17]">
                <span>{totalItems}</span>
                <span>•</span>
                <span>₹{totalPrice}</span>
              </span>
            )}
          </button>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-4 pb-28 pt-7 sm:px-6 sm:pt-14">
        {/* Hero Split */}
        <section className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Warm breathing ambient aura behind hero copy */}
          <div
            className="animate-glow-breathe pointer-events-none absolute -left-16 -top-10 h-72 w-72 rounded-full bg-[#C86D44]/16 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative order-2 lg:order-1 lg:col-span-6">
            <div
              className="animate-hero-up flex flex-wrap items-center gap-2 sm:gap-3"
              style={{ animationDelay: "40ms" }}
            >
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#6B8F71]/45 bg-[#6B8F71]/15 px-3 py-1 text-[11px] font-medium text-[#A9C9AE] shadow-sm sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-xs">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6B8F71] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#A9C9AE]" />
                </span>
                <Leaf className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                Open-Air Garden Cafe
              </div>

              {/* Animated Steaming Espresso Cup Badge */}
              <div className="relative inline-flex items-center gap-2 rounded-full border border-[#EFE09D]/30 bg-[#142620]/90 px-3 py-1 text-[11px] font-medium text-[#EFE09D] shadow-inner sm:text-xs">
                <div className="relative flex h-5 w-5 items-end justify-center sm:h-6 sm:w-6">
                  <CoffeeSteam
                    size="sm"
                    className="absolute -top-6 left-1/2 -translate-x-1/2"
                  />
                  <Coffee className="h-3.5 w-3.5 text-[#E89B93] sm:h-4 sm:w-4" />
                </div>
                <span>Hot Chai &amp; Espresso</span>
              </div>
            </div>

            <h1
              className="animate-hero-up mt-4 font-[family-name:var(--font-fraunces)] text-[34px] font-semibold leading-[1.08] tracking-tight text-[#F5EFE6] sm:mt-6 sm:text-5xl lg:text-[54px]"
              style={{ animationDelay: "120ms" }}
            >
              Small pours,{" "}
              <span className="animate-gradient-pan bg-gradient-to-r from-[#E89B93] via-[#EFE09D] to-[#E89B93] bg-clip-text text-transparent">
                honest prices
              </span>
              , and warm plates.
            </h1>

            <div
              className="animate-hero-up mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5"
              style={{ animationDelay: "200ms" }}
            >
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#EFE09D] to-[#f4d78d] px-4 py-3 text-sm font-semibold text-[#0D1B17] shadow-lg shadow-[#EFE09D]/15 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-6px_rgba(239,224,157,0.35)] active:scale-95 sm:px-5"
              >
                <UtensilsCrossed className="h-4 w-4 shrink-0" />
                <span>Explore Menu</span>
              </a>
              <a
                href="#combos"
                className="group inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-[#142620]/75 px-4 py-3 text-sm font-semibold text-[#F5EFE6] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E89B93]/45 hover:bg-[#193028] active:scale-95 sm:px-5"
              >
                <Coffee className="h-4 w-4 shrink-0 text-[#E89B93] transition-transform duration-300 group-hover:-rotate-12" />
                <span>Pocket Combos</span>
              </a>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <ChalkboardHero onSelectDish={handleSelectFromBoard} />
          </div>
        </section>

        {/* Interactive Menu Section */}
        <section id="menu" className="mt-16 scroll-mt-24 sm:mt-24">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 md:flex-row md:items-end md:pb-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E89B93]">
                The 30 ml Menu
              </span>
              <h2 className="mt-1.5 font-[family-name:var(--font-fraunces)] text-2xl font-semibold tracking-tight text-[#F5EFE6] sm:text-4xl">
                Pick your brew &amp; bowl
              </h2>
            </div>

            {/* Search & Budget Filter */}
            <div className="flex items-center gap-2.5">
              <div className="relative flex-1 sm:w-60 sm:flex-initial">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#F5EFE6]/45" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search chai, cheese, pasta..."
                  aria-label="Search menu items"
                  className="w-full rounded-2xl border border-white/12 bg-[#142620]/80 py-2.5 pl-10 pr-8 text-sm text-[#F5EFE6] backdrop-blur-md placeholder:text-[#F5EFE6]/35 focus:border-[#EFE09D]/60 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#F5EFE6]/45 hover:text-[#F5EFE6]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setUnderFiftyOnly((prev) => !prev)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-2xl border px-3.5 py-2.5 text-xs font-semibold transition-all active:scale-95 ${
                  underFiftyOnly
                    ? "border-[#6B8F71] bg-[#6B8F71]/25 text-[#A9C9AE]"
                    : "border-white/12 bg-[#142620]/80 text-[#F5EFE6]/75 hover:border-white/25"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Under ₹50
              </button>
            </div>
          </div>

          {/* Category Filter Tabs & Sort */}
          <div className="mt-4 flex flex-col gap-3 sm:mt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
              {CATEGORY_TABS.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveCategory(tab.id)}
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all active:scale-95 sm:text-sm ${
                      isActive
                        ? "bg-gradient-to-r from-[#EFE09D] to-[#E8B86D] text-[#0D1B17] shadow-md shadow-[#EFE09D]/15"
                        : "border border-white/12 bg-[#142620]/75 text-[#F5EFE6]/75 hover:border-white/25 hover:text-[#F5EFE6]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <span className="text-xs text-[#F5EFE6]/50">
                Showing {filteredMenu.length} of {CAFE_MENU.length}
              </span>
              <label className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-[#142620]/80 px-3 py-1.5 text-xs text-[#F5EFE6]/80">
                <ArrowUpDown className="h-3.5 w-3.5 text-[#EFE09D]" />
                <span className="sr-only">Sort menu</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as MenuSort)}
                  className="bg-transparent text-xs font-medium text-[#F5EFE6] focus:outline-none"
                >
                  <option value="board" className="bg-[#0D1B17]">
                    Board Order
                  </option>
                  <option value="price-asc" className="bg-[#0D1B17]">
                    Price: Low to High
                  </option>
                  <option value="prep-asc" className="bg-[#0D1B17]">
                    Fastest Prep
                  </option>
                </select>
              </label>
            </div>
          </div>

          {/* Menu Grid */}
          {filteredMenu.length === 0 ? (
            <div className="mt-8 rounded-3xl border border-dashed border-white/15 bg-[#142620]/60 px-6 py-12 text-center backdrop-blur-md">
              <p className="font-[family-name:var(--font-fraunces)] text-xl text-[#F5EFE6]">
                Nothing matched &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="mt-1.5 text-sm text-[#F5EFE6]/55">
                Try clearing your filters to view all 5 chalkboard favorites.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 rounded-2xl bg-[#EFE09D] px-4 py-2 text-sm font-semibold text-[#0D1B17] hover:bg-[#f5eab5]"
              >
                Show Full Menu
              </button>
            </div>
          ) : (
            <div className="mt-6 grid gap-4 sm:mt-7 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredMenu.map((item) => (
                <MenuCard
                  key={item.id}
                  item={item}
                  isHighlighted={highlightedDishId === item.id}
                  getQuantity={getQuantity}
                  onAdd={handleAdd}
                  onIncrement={handleIncrement}
                  onDecrement={handleDecrement}
                />
              ))}
            </div>
          )}
        </section>

        {/* Pocket Combos Section */}
        <section id="combos" className="mt-16 scroll-mt-24 sm:mt-24">
          <div className="rounded-3xl border border-white/12 bg-gradient-to-br from-[#162922]/90 via-[#12211C]/90 to-[#182721]/90 p-5 backdrop-blur-md sm:p-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end sm:gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#EFE09D]">
                  <Flame className="h-3.5 w-3.5 text-[#C86D44]" />
                  Regulars&apos; Favorites
                </span>
                <h2 className="mt-1.5 font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#F5EFE6] sm:text-3xl">
                  Popular 30 ml Pairings
                </h2>
              </div>
              <p className="text-xs text-[#F5EFE6]/55 sm:text-sm">
                Swipe or tap once to add the full pairing to your tray.
              </p>
            </div>

            <div className="no-scrollbar mt-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 sm:mt-6 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:pb-0">
              <div className="flex min-w-[82%] snap-center flex-col justify-between rounded-2xl border border-white/12 bg-[#0B1713]/75 p-5 sm:min-w-[60%] md:min-w-0">
                <div>
                  <span className="text-xs font-semibold text-[#E89B93]">
                    Evening Classic
                  </span>
                  <h3 className="mt-1 font-[family-name:var(--font-fraunces)] text-lg font-semibold text-[#F5EFE6]">
                    Milk Chai + Plain Maggi
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F5EFE6]/60">
                    The timeless rainy-evening duo at an unbeatable campus price.
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="font-[family-name:var(--font-jetbrains)] text-lg font-bold text-[#EFE09D]">
                    ₹45
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleAddCombo([
                        { itemId: "chai", variantId: "chai-milk" },
                        { itemId: "maggi", variantId: "maggi-plain" },
                      ])
                    }
                    className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-[#F5EFE6] transition-colors hover:border-[#EFE09D] hover:bg-[#EFE09D] hover:text-[#0D1B17] active:scale-95"
                  >
                    + Add Pairing
                  </button>
                </div>
              </div>

              <div className="flex min-w-[82%] snap-center flex-col justify-between rounded-2xl border border-white/12 bg-[#0B1713]/75 p-5 sm:min-w-[60%] md:min-w-0">
                <div>
                  <span className="text-xs font-semibold text-[#E89B93]">
                    Crunch &amp; Sip
                  </span>
                  <h3 className="mt-1 font-[family-name:var(--font-fraunces)] text-lg font-semibold text-[#F5EFE6]">
                    Milk Coffee + French Fries
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F5EFE6]/60">
                    Frothy hot milk coffee paired with a crispy salted fry basket.
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="font-[family-name:var(--font-jetbrains)] text-lg font-bold text-[#EFE09D]">
                    ₹80
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleAddCombo([
                        { itemId: "coffee", variantId: "coffee-milk" },
                        { itemId: "french-fries", variantId: "fries-regular" },
                      ])
                    }
                    className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-[#F5EFE6] transition-colors hover:border-[#EFE09D] hover:bg-[#EFE09D] hover:text-[#0D1B17] active:scale-95"
                  >
                    + Add Pairing
                  </button>
                </div>
              </div>

              <div className="flex min-w-[82%] snap-center flex-col justify-between rounded-2xl border border-white/12 bg-[#0B1713]/75 p-5 sm:min-w-[60%] md:min-w-0">
                <div>
                  <span className="text-xs font-semibold text-[#E89B93]">
                    Comfort Feast
                  </span>
                  <h3 className="mt-1 font-[family-name:var(--font-fraunces)] text-lg font-semibold text-[#F5EFE6]">
                    White Sauce Pasta + Cheese Maggi
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F5EFE6]/60">
                    Creamy herbed penne and melty cheese Maggi made to share.
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="font-[family-name:var(--font-jetbrains)] text-lg font-bold text-[#EFE09D]">
                    ₹160
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleAddCombo([
                        {
                          itemId: "white-sauce-pasta",
                          variantId: "pasta-regular",
                        },
                        { itemId: "maggi", variantId: "maggi-cheese" },
                      ])
                    }
                    className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-[#F5EFE6] transition-colors hover:border-[#EFE09D] hover:bg-[#EFE09D] hover:text-[#0D1B17] active:scale-95"
                  >
                    + Add Pairing
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cafe Craft, Hours & Quick FAQ */}
        <VisitCraftSection />
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#09120F] py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 pb-8 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3.5">
              <Image
                src="/images/logo.png"
                alt="30 ml Cafe logo"
                width={640}
                height={640}
                sizes="48px"
                className="h-12 w-12 shrink-0 object-contain"
              />
              <div>
                <span className="block font-[family-name:var(--font-fraunces)] text-lg font-semibold text-[#F5EFE6]">
                  30 ml Cafe
                </span>
                <span className="text-xs text-[#F5EFE6]/55">
                  Fresh Brews, Hot Plates &amp; Good Company • Open Daily 8 AM –
                  10:30 PM
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#F5EFE6]/65">
              <a href="#menu" className="transition-colors hover:text-[#EFE09D]">
                Menu
              </a>
              <a
                href="#combos"
                className="transition-colors hover:text-[#EFE09D]"
              >
                Pocket Combos
              </a>
              <a
                href="#visit"
                className="transition-colors hover:text-[#EFE09D]"
              >
                Hours &amp; Craft
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 text-[#EFE09D] transition-colors hover:border-[#EFE09D]/45"
              >
                Top
                <ArrowUp className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-5 text-center text-[11px] text-[#F5EFE6]/45 sm:flex-row sm:text-left">
            <span>100% Vegetarian Kitchen • Prices shown in INR (₹)</span>
            <span>Freshly prepared on order • UPI &amp; Cash accepted</span>
          </div>

          {/* Developer Credit */}
          <div className="mt-5 flex flex-col items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#0D1B17]/80 px-4 py-3 text-center text-xs text-[#F5EFE6]/70 sm:flex-row sm:text-left">
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
              <span>
                Developed by{" "}
                <strong className="font-semibold text-[#EFE09D]">Honey</strong>
              </span>
              <span className="text-[#F5EFE6]/30">•</span>
              <a
                href="tel:9823919814"
                className="inline-flex items-center gap-1.5 font-[family-name:var(--font-jetbrains)] font-medium text-[#A9C9AE] transition-colors hover:text-[#EFE09D]"
              >
                <Phone className="h-3.5 w-3.5" />
                9823919814
              </a>
            </div>
            <span className="text-[11px] text-[#F5EFE6]/55">
              Contact for any website or software requirement.
            </span>
          </div>
        </div>
      </footer>

      {/* Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#A9C9AE]/40 bg-[#10221C]/95 px-4 py-2 text-xs font-medium text-[#F5EFE6] shadow-xl backdrop-blur-md"
        >
          <CheckCircle2 className="h-3.5 w-3.5 text-[#A9C9AE]" />
          <span className="whitespace-nowrap">{toastMessage}</span>
        </div>
      )}

      {/* Floating Bottom Tray Bar when items are in cart */}
      {totalItems > 0 && !isTrayOpen && (
        <div className="fixed bottom-4 left-1/2 z-30 w-[calc(100%-2rem)] max-w-md -translate-x-1/2">
          <button
            type="button"
            onClick={() => setIsTrayOpen(true)}
            className="flex w-full items-center justify-between rounded-2xl border border-[#EFE09D]/45 bg-[#12241E]/95 px-4 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.75)] backdrop-blur-xl transition-transform hover:scale-[1.01] active:scale-[0.98] sm:px-5 sm:py-3.5"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EFE09D] font-[family-name:var(--font-jetbrains)] text-sm font-bold text-[#0D1B17]">
                {totalItems}
              </span>
              <div className="text-left">
                <span className="block text-sm font-semibold text-[#F5EFE6]">
                  View Your Tray
                </span>
                <span className="block text-[11px] text-[#F5EFE6]/55">
                  Tap to generate counter slip
                </span>
              </div>
            </div>
            <span className="font-[family-name:var(--font-jetbrains)] text-lg font-bold text-[#EFE09D]">
              ₹{totalPrice}
            </span>
          </button>
        </div>
      )}

      {/* Slide-over Tray Drawer */}
      <OrderDrawer
        isOpen={isTrayOpen}
        items={cartEntries}
        onClose={() => setIsTrayOpen(false)}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onQuickAdd={handleAdd}
        onClear={() => updateStoredCart(() => EMPTY_CART)}
      />
    </div>
  );
}
