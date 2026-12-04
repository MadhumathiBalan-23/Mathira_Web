"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Milk, Sprout, Sun, CheckCircle2, ArrowRight, Sparkles } from "lucide-react";

const ROUTINE_SLOTS = [
  {
    id: "dairy",
    time: "6:00 AM Slot",
    title: "Chilled A2 Milk & Dairy",
    headline: "Pure Gir Cow A2 Milk in Glass Bottles",
    description:
      "Chilled naturally right after morning milking and delivered in sanitized, reusable glass bottles before your morning tea or coffee.",
    imageUrl: "/images/showcase-milk.jpg",
    icon: Milk,
    badgeText: "Chilled & Glass-Bottled",
    pillColor: "bg-sky-600 text-white",
    accentBg: "bg-sky-500/10 text-sky-700 border-sky-200/80",
    activeTabClass:
      "bg-gradient-to-br from-sky-600 to-emerald-700 text-white border-transparent shadow-lg shadow-sky-900/15",
    glowClass: "from-sky-200/45 via-emerald-100/35 to-amber-100/30",
    points: [
      "Unprocessed A2 Desi Cow Milk",
      "Bilona Cow Ghee & Fresh Malai Paneer",
      "Clay Pot Curd & Country Eggs",
      "Reusable Sanitized Glass Bottles",
    ],
  },
  {
    id: "harvest",
    time: "6:30 AM Slot",
    title: "Dawn-Picked Greens & Veggies",
    headline: "Harvested at 4:30 AM, On Your Table by 7 AM",
    description:
      "Leafy spinach, heirloom tomatoes, mountain carrots, and seasonal fruits picked fresh at peak ripeness without synthetic sprays.",
    imageUrl: "/images/hero-harvest.jpg",
    icon: Sprout,
    badgeText: "Zero Synthetic Sprays",
    pillColor: "bg-emerald-600 text-white",
    accentBg: "bg-emerald-500/10 text-emerald-700 border-emerald-200/80",
    activeTabClass:
      "bg-gradient-to-br from-[#174F32] to-[#27834A] text-white border-transparent shadow-lg shadow-emerald-900/15",
    glowClass: "from-emerald-200/45 via-lime-100/35 to-amber-100/30",
    points: [
      "Baby Spinach (Palak) & Country Greens",
      "Vine Fresh Tomatoes & Mountain Carrots",
      "Carbide-Free Naturally Ripened Fruits",
      "Packed in Eco-Friendly Totes",
    ],
  },
  {
    id: "pantry",
    time: "Weekly / Monthly",
    title: "Wood-Pressed Oils & Staples",
    headline: "Traditional Marachekku Oils, Honey & Grains",
    description:
      "Automate your monthly organic kitchen staples—cold-pressed oils, unpolished rice, millets, and raw forest honey with 10% subscription savings.",
    imageUrl: "/images/farm-dawn-bg.jpg",
    icon: Sun,
    badgeText: "Save 10% on Plans",
    pillColor: "bg-amber-500 text-white",
    accentBg: "bg-amber-500/10 text-amber-800 border-amber-200/80",
    activeTabClass:
      "bg-gradient-to-br from-amber-500 to-orange-600 text-white border-transparent shadow-lg shadow-amber-900/15",
    glowClass: "from-amber-200/45 via-orange-100/35 to-emerald-100/30",
    points: [
      "Cold-Pressed Groundnut & Coconut Oil",
      "Basmati Brown Rice & Organic Millets",
      "Wild Forest Unpasteurized Honey",
      "1-Tap Pause & Custom Weekday Picker",
    ],
  },
];

export default function MorningBasketPreview() {
  const [activeId, setActiveId] = useState("dairy");
  const active = ROUTINE_SLOTS.find((s) => s.id === activeId) || ROUTINE_SLOTS[0];

  return (
    <section className="relative overflow-hidden py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-[#FAF9F6] via-emerald-50/35 to-white border-t border-stone-200/80">
      {/* Ambient background glow for frosted glass depth */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-[min(90vw,56rem)] rounded-full bg-gradient-to-r ${active.glowClass} blur-3xl opacity-80 transition-all duration-700`}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#174F32] to-[#27834A] text-white text-[11px] sm:text-xs font-semibold uppercase tracking-wider mb-3 shadow-sm">
            <Clock className="h-3.5 w-3.5 text-amber-200" />
            <span>Your Morning Routine</span>
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-stone-900 mb-2.5">
            See What Arrives Before 7:00 AM
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-stone-600 px-2 sm:px-0">
            Switch through each morning slot to explore how Mathira Organic fits seamlessly into your daily kitchen routine.
          </p>
        </div>

        {/* Responsive Slot Selector Cards / Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3.5 max-w-4xl mx-auto mb-6 sm:mb-8">
          {ROUTINE_SLOTS.map((slot) => {
            const Icon = slot.icon;
            const isSelected = slot.id === activeId;
            return (
              <button
                key={slot.id}
                type="button"
                onClick={() => setActiveId(slot.id)}
                aria-pressed={isSelected}
                className={`group flex items-center gap-3 p-3 sm:p-3.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? slot.activeTabClass
                    : "bg-white/75 backdrop-blur-md border-stone-200/80 text-stone-700 hover:bg-white hover:border-emerald-300/80 hover:shadow-sm"
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    isSelected
                      ? "bg-white/20 text-white"
                      : "bg-emerald-50 text-[#174F32] group-hover:bg-emerald-100/80"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div
                    className={`text-[11px] font-bold uppercase tracking-wider ${
                      isSelected ? "text-white/85" : "text-[#27834A]"
                    }`}
                  >
                    {slot.time}
                  </div>
                  <div
                    className={`text-xs sm:text-sm font-semibold truncate ${
                      isSelected ? "text-white" : "text-stone-900"
                    }`}
                  >
                    {slot.title}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Glass Spotlight Card */}
        <div className="rounded-3xl bg-white/70 backdrop-blur-xl border border-white/90 ring-1 ring-inset ring-stone-200/60 p-4 sm:p-6 lg:p-8 shadow-[0_20px_50px_-15px_rgba(23,79,50,0.12)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
            >
              {/* Photo */}
              <div className="lg:col-span-5">
                <div className="group relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-[340px] w-full rounded-2xl overflow-hidden border border-white/80 ring-1 ring-stone-900/5 shadow-md">
                  <Image
                    src={active.imageUrl}
                    alt={active.headline}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />

                  <span
                    className={`absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold shadow-sm backdrop-blur-md ${active.pillColor}`}
                  >
                    <Clock className="h-3 w-3" />
                    {active.time}
                  </span>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/85 backdrop-blur-md text-stone-900 text-xs font-semibold shadow-sm border border-white/70">
                      <Sparkles className="h-3.5 w-3.5 text-[#174F32]" />
                      {active.badgeText}
                    </span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="lg:col-span-7 text-left space-y-4 sm:space-y-5">
                <div>
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-md border text-[11px] font-bold uppercase tracking-wider mb-2 ${active.accentBg}`}
                  >
                    {active.title}
                  </span>
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-stone-900 tracking-tight leading-snug mb-2">
                    {active.headline}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-stone-600">
                    {active.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-1">
                  {active.points.map((pt) => (
                    <div
                      key={pt}
                      className="flex items-center gap-2.5 bg-white/85 backdrop-blur-sm px-3.5 py-2.5 rounded-xl border border-stone-200/80 shadow-2xs text-xs sm:text-sm font-medium text-stone-800 hover:border-emerald-300/80 transition-colors"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-[#16A34A]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      </span>
                      <span className="leading-snug">{pt}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <Link
                    href="/subscriptions"
                    className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#174F32] to-[#27834A] hover:from-[#134229] hover:to-[#1f6b3c] text-white px-6 py-3 rounded-full text-sm font-semibold transition-all shadow-md shadow-emerald-900/15"
                  >
                    <span>Explore 30-Day Plans</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/categories"
                    className="inline-flex items-center justify-center gap-2 bg-white/85 hover:bg-white backdrop-blur-md border border-stone-200/90 text-stone-800 px-6 py-3 rounded-full text-sm font-semibold transition-all shadow-xs"
                  >
                    <span>Browse Full Catalog</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
