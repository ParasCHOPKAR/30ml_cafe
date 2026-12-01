"use client";

import React, { useState } from "react";
import {
  Check,
  Clock,
  Copy,
  Minus,
  Plus,
  ReceiptText,
  Share2,
  ShoppingBag,
  Sparkles,
  Trash2,
  Utensils,
  X,
} from "lucide-react";
import { CAFE_MENU, type MenuItem, type MenuVariant } from "@/data/menu";

export interface CartEntry {
  cartKey: string;
  variantId: string;
  itemId: string;
  itemName: string;
  variantLabel: string;
  prepPreference: string;
  prepMinutes: number;
  unitPrice: number;
  quantity: number;
}

interface OrderDrawerProps {
  isOpen: boolean;
  items: CartEntry[];
  onClose: () => void;
  onIncrement: (cartKey: string) => void;
  onDecrement: (cartKey: string) => void;
  onQuickAdd: (
    item: MenuItem,
    variant: MenuVariant,
    prepPreference: string
  ) => void;
  onClear: () => void;
}

type OrderMode = "dine-in" | "takeaway";

function findSmartSuggestion(items: CartEntry[]) {
  if (items.length === 0) return null;
  const itemIdsInCart = new Set(items.map((i) => i.itemId));
  for (const entry of items) {
    const menuItem = CAFE_MENU.find((m) => m.id === entry.itemId);
    if (!menuItem) continue;
    if (!itemIdsInCart.has(menuItem.pairsWith.itemId)) {
      const suggestedItem = CAFE_MENU.find(
        (m) => m.id === menuItem.pairsWith.itemId
      );
      const suggestedVariant = suggestedItem?.variants.find(
        (v) => v.id === menuItem.pairsWith.variantId
      );
      if (suggestedItem && suggestedVariant) {
        return {
          item: suggestedItem,
          variant: suggestedVariant,
          label: menuItem.pairsWith.label,
        };
      }
    }
  }
  return null;
}

export function OrderDrawer({
  isOpen,
  items,
  onClose,
  onIncrement,
  onDecrement,
  onQuickAdd,
  onClear,
}: OrderDrawerProps) {
  const [orderMode, setOrderMode] = useState<OrderMode>("dine-in");
  const [tableNote, setTableNote] = useState("");
  const [copied, setCopied] = useState(false);
  const [ticketCode, setTicketCode] = useState<string | null>(null);

  const totalCount = items.reduce((sum, entry) => sum + entry.quantity, 0);
  const totalAmount = items.reduce(
    (sum, entry) => sum + entry.unitPrice * entry.quantity,
    0
  );

  const estimatedPrepMins =
    items.length === 0
      ? 0
      : Math.max(...items.map((entry) => entry.prepMinutes));

  const smartSuggestion = findSmartSuggestion(items);

  function buildOrderText(code?: string | null) {
    const modeLabel =
      orderMode === "dine-in"
        ? "Dine-In (Garden Table)"
        : "Takeaway (Packed)";

    const lines = [
      `30 ml Cafe — Counter Order${code ? ` (${code})` : ""}`,
      `Service: ${modeLabel} • Est. ~${estimatedPrepMins} mins`,
      "------------------------",
      ...items.map(
        (entry) =>
          `${entry.quantity}x ${entry.itemName} (${entry.variantLabel}, ${entry.prepPreference}) — ₹${
            entry.unitPrice * entry.quantity
          }`
      ),
      "------------------------",
      `Total: ₹${totalAmount}`,
    ];
    if (tableNote.trim()) {
      lines.push(`Table / Note: ${tableNote.trim()}`);
    }
    return lines.join("\n");
  }

  async function handleCopyOrder() {
    if (items.length === 0) return;
    try {
      await navigator.clipboard.writeText(buildOrderText(ticketCode));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  async function handleShareOrder() {
    if (items.length === 0) return;
    const summary = buildOrderText(ticketCode);
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "30 ml Cafe Order",
          text: summary,
        });
        return;
      } catch {
        // User cancelled or share unsupported; fall back to copy
      }
    }
    await handleCopyOrder();
  }

  function handleGenerateTicket() {
    const num = Math.floor(100 + (Date.now() % 900));
    setTicketCode(`#30ML-${num}`);
  }

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-end sm:items-stretch"
      role="dialog"
      aria-modal="true"
      aria-label="Your 30 ml Cafe Tray"
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close tray"
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
      />

      {/* Bottom Sheet on mobile / Slide-over Panel on desktop */}
      <div className="relative z-10 flex max-h-[90vh] w-full flex-col rounded-t-3xl border-t border-white/15 bg-[#101F1A] shadow-2xl sm:h-full sm:max-h-full sm:max-w-md sm:rounded-none sm:border-l sm:border-t-0">
        {/* Mobile bottom-sheet handle */}
        <div className="flex justify-center pt-3 sm:hidden" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-white/20" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6 sm:py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E89B93]/15 text-[#E89B93]">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-fraunces)] text-xl font-semibold text-[#F5EFE6]">
                Your Cafe Tray
              </h2>
              <div className="flex items-center gap-2 text-xs text-[#F5EFE6]/55">
                <span>
                  {totalCount === 0
                    ? "No items added yet"
                    : `${totalCount} ${totalCount === 1 ? "item" : "items"}`}
                </span>
                {estimatedPrepMins > 0 && (
                  <>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1 text-[#A9C9AE]">
                      <Clock className="h-3 w-3" />
                      ~{estimatedPrepMins} mins
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close tray"
            className="rounded-lg p-2 text-[#F5EFE6]/60 transition-colors hover:bg-white/10 hover:text-[#F5EFE6]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-6 sm:py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-8 text-center">
              <div className="mb-4 rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-6">
                <ShoppingBag className="mx-auto h-10 w-10 text-[#F5EFE6]/30" />
              </div>
              <p className="font-[family-name:var(--font-fraunces)] text-lg text-[#F5EFE6]/85">
                Your tray is empty
              </p>
              <p className="mt-1 max-w-xs text-sm text-[#F5EFE6]/50">
                Tap &ldquo;Add to Tray&rdquo; on chai, coffee, Maggi, pasta, or
                crispy fries to build your table order.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Dine-in / Takeaway Toggle */}
              <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-white/10 bg-[#0B1713] p-1">
                <button
                  type="button"
                  onClick={() => {
                    setOrderMode("dine-in");
                    setTicketCode(null);
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition-all ${
                    orderMode === "dine-in"
                      ? "bg-[#EFE09D] text-[#0D1B17] shadow-sm"
                      : "text-[#F5EFE6]/65 hover:text-[#F5EFE6]"
                  }`}
                >
                  <Utensils className="h-3.5 w-3.5" />
                  Dine-In Table
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOrderMode("takeaway");
                    setTicketCode(null);
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition-all ${
                    orderMode === "takeaway"
                      ? "bg-[#EFE09D] text-[#0D1B17] shadow-sm"
                      : "text-[#F5EFE6]/65 hover:text-[#F5EFE6]"
                  }`}
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  Takeaway
                </button>
              </div>

              {/* Cart Items */}
              {items.map((entry) => (
                <div
                  key={entry.cartKey}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#162922] p-3.5 sm:p-4"
                >
                  <div className="min-w-0">
                    <h3 className="font-semibold text-[#F5EFE6]">
                      {entry.itemName}
                    </h3>
                    <p className="text-xs text-[#F5EFE6]/60">
                      {entry.variantLabel} • {entry.prepPreference}
                    </p>
                    <p className="mt-0.5 font-[family-name:var(--font-jetbrains)] text-[11px] text-[#F5EFE6]/45">
                      ₹{entry.unitPrice} each
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <div className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-[#0B1713] p-1">
                      <button
                        type="button"
                        onClick={() => {
                          setTicketCode(null);
                          onDecrement(entry.cartKey);
                        }}
                        aria-label={`Decrease ${entry.itemName}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-[#F5EFE6]/80 hover:bg-white/10"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-5 text-center font-[family-name:var(--font-jetbrains)] text-xs font-semibold text-[#EFE09D]">
                        {entry.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setTicketCode(null);
                          onIncrement(entry.cartKey);
                        }}
                        aria-label={`Increase ${entry.itemName}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-[#F5EFE6]/80 hover:bg-white/10"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <span className="min-w-11 text-right font-[family-name:var(--font-jetbrains)] text-sm font-semibold text-[#F5EFE6]">
                      ₹{entry.unitPrice * entry.quantity}
                    </span>
                  </div>
                </div>
              ))}

              {/* Smart Pairing Upsell */}
              {smartSuggestion && (
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#EFE09D]/25 bg-[#EFE09D]/[0.07] px-3.5 py-3">
                  <div className="min-w-0">
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#EFE09D]">
                      <Sparkles className="h-3 w-3" />
                      Complete Your Pairing
                    </span>
                    <p className="truncate text-xs font-medium text-[#F5EFE6]/90">
                      {smartSuggestion.label}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setTicketCode(null);
                      onQuickAdd(
                        smartSuggestion.item,
                        smartSuggestion.variant,
                        smartSuggestion.item.prepPreferences[0]
                      );
                    }}
                    className="shrink-0 rounded-xl bg-[#EFE09D] px-3 py-1.5 text-xs font-semibold text-[#0D1B17] transition-transform active:scale-95"
                  >
                    + Add
                  </button>
                </div>
              )}

              {/* Table / Note input */}
              <div className="pt-1">
                <label
                  htmlFor="table-note"
                  className="mb-1.5 block text-xs font-medium text-[#F5EFE6]/65"
                >
                  {orderMode === "dine-in"
                    ? "Table No. or Special Request (optional)"
                    : "Your Name or Pickup Request (optional)"}
                </label>
                <input
                  id="table-note"
                  type="text"
                  value={tableNote}
                  onChange={(e) => {
                    setTableNote(e.target.value);
                    setTicketCode(null);
                  }}
                  placeholder={
                    orderMode === "dine-in"
                      ? "e.g., Garden Table 3 • Extra ginger"
                      : "e.g., Aarav • Pack ketchup separately"
                  }
                  className="w-full rounded-xl border border-white/12 bg-[#0B1713] px-3.5 py-2.5 text-sm text-[#F5EFE6] placeholder:text-[#F5EFE6]/30 focus:border-[#E89B93] focus:outline-none"
                />
              </div>

              {/* Generated Counter Slip Preview */}
              {ticketCode && (
                <div className="rounded-2xl border border-[#6B8F71]/45 bg-[#0B1713] p-4">
                  <div className="flex items-center justify-between border-b border-dashed border-white/15 pb-2.5">
                    <div>
                      <span className="block text-[10px] uppercase tracking-widest text-[#A9C9AE]">
                        Counter Order Slip Ready
                      </span>
                      <span className="font-[family-name:var(--font-jetbrains)] text-base font-bold text-[#EFE09D]">
                        {ticketCode}
                      </span>
                    </div>
                    <span className="rounded-full bg-[#6B8F71]/20 px-2.5 py-0.5 text-[11px] font-medium text-[#A9C9AE]">
                      {orderMode === "dine-in" ? "Dine-In" : "Takeaway"}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#F5EFE6]/70">
                    Show this ticket number or tap Copy/Share below to send your
                    order straight to the 30 ml counter. Ready in ~
                    {estimatedPrepMins} mins.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-white/10 bg-[#0B1713] px-5 py-4 sm:px-6 sm:py-5">
            <div className="mb-3.5 flex items-baseline justify-between">
              <div>
                <span className="block text-xs text-[#F5EFE6]/60">
                  Estimated Total • ~{estimatedPrepMins} mins
                </span>
                <span className="text-[11px] text-[#A9C9AE]">
                  Pay via UPI or Cash at counter
                </span>
              </div>
              <span className="font-[family-name:var(--font-jetbrains)] text-2xl font-bold text-[#EFE09D]">
                ₹{totalAmount}
              </span>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setTicketCode(null);
                  onClear();
                }}
                aria-label="Clear tray"
                title="Clear tray"
                className="inline-flex items-center justify-center rounded-xl border border-white/12 px-3 py-3 text-sm text-[#F5EFE6]/70 transition-colors hover:border-[#E89B93]/40 hover:text-[#E89B93]"
              >
                <Trash2 className="h-4 w-4" />
              </button>

              {!ticketCode ? (
                <button
                  type="button"
                  onClick={handleGenerateTicket}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#EFE09D] px-4 py-3 text-sm font-semibold text-[#0D1B17] transition-all hover:bg-[#f6ebba] active:scale-[0.99]"
                >
                  <ReceiptText className="h-4 w-4" />
                  Create Counter Slip
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleCopyOrder}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#EFE09D] px-4 py-3 text-sm font-semibold text-[#0D1B17] transition-all hover:bg-[#f6ebba] active:scale-[0.99]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
                      Copied Order Slip!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy Order Slip
                    </>
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={handleShareOrder}
                aria-label="Share order summary"
                title="Share order summary"
                className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-[#142620] px-3.5 py-3 text-sm text-[#F5EFE6] transition-colors hover:border-[#EFE09D]/45 hover:text-[#EFE09D]"
              >
                <Share2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
