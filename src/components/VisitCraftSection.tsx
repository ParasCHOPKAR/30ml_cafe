"use client";

import React, { useState, useSyncExternalStore } from "react";
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  Coffee,
  CreditCard,
  Leaf,
  MapPin,
  ShieldCheck,
} from "lucide-react";

function subscribeToMinuteTick(callback: () => void) {
  const timer = setInterval(callback, 60_000);
  return () => clearInterval(timer);
}

function getIsOpenSnapshot(): boolean {
  const now = new Date();
  const minutes = now.getHours() * 60 + now.getMinutes();
  // Open daily 8:00 AM (480) to 10:30 PM (1350)
  return minutes >= 480 && minutes <= 1350;
}

function getIsOpenServerSnapshot(): null {
  return null;
}

const CAFE_FAQS = [
  {
    q: "How does ordering with the Cafe Tray work?",
    a: "Pick your items and preparation style, open Your Cafe Tray, choose Dine-In or Takeaway, and tap Create Counter Slip. Show the ticket code at the counter or copy/share it directly.",
  },
  {
    q: "Can I customize sugar, spice, or cooking style?",
    a: "Yes — every dish includes preparation style chips (like Less Sugar, Extra Kadak, Extra Spicy, or Extra Crispy), plus you can add custom notes right inside your tray.",
  },
  {
    q: "What payment options are available at the counter?",
    a: "We accept all major UPI apps (GPay, PhonePe, Paytm) as well as cash at the counter, with zero extra platform fees.",
  },
];

/**
 * Cafe craft promises, live opening hours, and interactive FAQ.
 */
export function VisitCraftSection() {
  const isOpenNow = useSyncExternalStore(
    subscribeToMinuteTick,
    getIsOpenSnapshot,
    getIsOpenServerSnapshot
  );
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <section id="visit" className="mt-16 scroll-mt-24 sm:mt-24">
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left: Cafe Craft & Hours */}
        <div className="rounded-3xl border border-white/12 bg-[#142620]/75 p-6 backdrop-blur-md sm:p-8 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A9C9AE]">
                The 30 ml Standard
              </span>
              <h2 className="mt-1.5 font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#F5EFE6] sm:text-3xl">
                Crafted fresh, served warm
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0B1713]/85 px-3.5 py-1.5 text-xs font-medium">
              <Clock className="h-3.5 w-3.5 text-[#EFE09D]" />
              {isOpenNow === null ? (
                <span className="text-[#F5EFE6]/80">8:00 AM – 10:30 PM</span>
              ) : isOpenNow ? (
                <span className="text-[#A9C9AE]">
                  Open Now • Until 10:30 PM
                </span>
              ) : (
                <span className="text-[#E89B93]">Opens Daily at 8:00 AM</span>
              )}
            </div>
          </div>

          <div className="mt-6 grid gap-3.5 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[#0B1713]/65 p-4">
              <Coffee className="h-5 w-5 text-[#E89B93]" />
              <h3 className="mt-3 text-sm font-semibold text-[#F5EFE6]">
                Small-Batch Brews
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#F5EFE6]/60">
                Every cup of chai and coffee is brewed fresh on order—never
                reheated from a flask.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0B1713]/65 p-4">
              <Leaf className="h-5 w-5 text-[#A9C9AE]" />
              <h3 className="mt-3 text-sm font-semibold text-[#F5EFE6]">
                100% Veg Kitchen
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#F5EFE6]/60">
                Dedicated pure-vegetarian prep across Maggi, pasta, fries, and
                sauces.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0B1713]/65 p-4">
              <ShieldCheck className="h-5 w-5 text-[#EFE09D]" />
              <h3 className="mt-3 text-sm font-semibold text-[#F5EFE6]">
                Honest Board Prices
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#F5EFE6]/60">
                Exact chalkboard rates with zero hidden packaging or service
                charges.
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4 text-xs text-[#F5EFE6]/65">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#E89B93]" />
              Open-Air Garden Seating
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CreditCard className="h-3.5 w-3.5 text-[#EFE09D]" />
              UPI &amp; Cash Accepted
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#A9C9AE]" />
              Dine-In &amp; Quick Takeaway
            </span>
          </div>
        </div>

        {/* Right: Quick FAQ Accordion */}
        <div className="rounded-3xl border border-white/12 bg-[#142620]/75 p-6 backdrop-blur-md sm:p-8 lg:col-span-5">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#EFE09D]">
            Good to Know
          </span>
          <h3 className="mt-1.5 font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#F5EFE6]">
            Quick answers
          </h3>

          <div className="mt-5 space-y-2.5">
            {CAFE_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B1713]/70"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-medium text-[#F5EFE6] transition-colors hover:text-[#EFE09D]"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#EFE09D] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="border-t border-white/8 px-4 pb-3.5 pt-2.5 text-xs leading-relaxed text-[#F5EFE6]/65">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
