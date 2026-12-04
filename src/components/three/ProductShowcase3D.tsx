"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, Milk, Sprout, Egg, Sun, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Tilt3D from "../tilt-3d";

type ShowcaseKey = "milk" | "vegetables" | "eggs" | "honey";

const SHOWCASE_ITEMS: {
  key: ShowcaseKey;
  title: string;
  price: string;
  unit: string;
  badge: string;
  highlight: string;
  description: string;
  imageUrl: string;
  icon: typeof Milk;
  stageBg: string;
  activeTab: string;
  activeIcon: string;
}[] = [
  {
    key: "milk",
    title: "A2 Desi Cow Milk",
    price: "₹65",
    unit: "1 Litre • Glass Bottle",
    badge: "Dairy & Pure Ghee",
    highlight: "Delivered Chilled Before 7:00 AM",
    description:
      "Unprocessed Gir cow A2 milk chilled naturally and delivered in reusable glass bottles before 7:00 AM.",
    imageUrl: "/images/showcase-milk.jpg",
    icon: Milk,
    stageBg: "from-sky-100/70 via-[#FAF9F6] to-emerald-50",
    activeTab: "bg-sky-50 border-sky-500 text-sky-900 shadow-sm shadow-sky-900/10",
    activeIcon: "bg-sky-600 text-white",
  },
  {
    key: "vegetables",
    title: "Harvested Farm Veggies",
    price: "₹40+",
    unit: "500g / 1 Kg Packs",
    badge: "Fresh Vegetables",
    highlight: "Picked at Dawn • 0% Chemicals",
    description:
      "Vine tomatoes, baby spinach, mountain carrots, cucumbers, and brinjals picked at dawn without chemicals.",
    imageUrl: "/images/hero-harvest.jpg",
    icon: Sprout,
    stageBg: "from-emerald-100/70 via-[#FAF9F6] to-lime-50",
    activeTab: "bg-emerald-50 border-emerald-600 text-emerald-950 shadow-sm shadow-emerald-900/10",
    activeIcon: "bg-emerald-600 text-white",
  },
  {
    key: "eggs",
    title: "Free-Range Country Eggs",
    price: "₹95",
    unit: "Pack of 6 • Farm Direct",
    badge: "High Protein",
    highlight: "Pasture-Raised • Organic Feed",
    description:
      "Nutrient-rich country eggs from pasture-raised hens fed natural greens and organic grains.",
    imageUrl:
      "https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&q=80&w=900",
    icon: Egg,
    stageBg: "from-amber-100/70 via-[#FAF9F6] to-orange-50",
    activeTab: "bg-amber-50 border-amber-500 text-amber-950 shadow-sm shadow-amber-900/10",
    activeIcon: "bg-amber-500 text-white",
  },
  {
    key: "honey",
    title: "Wild Forest Raw Honey",
    price: "₹320",
    unit: "500g • Glass Jar",
    badge: "100% Unrefined",
    highlight: "Unpasteurized • Forest Harvest",
    description:
      "Unpasteurized wild honey harvested ethically from deep forest combs, preserving natural enzymes.",
    imageUrl:
      "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=900",
    icon: Sun,
    stageBg: "from-orange-100/70 via-[#FAF9F6] to-amber-50",
    activeTab: "bg-orange-50 border-orange-500 text-orange-950 shadow-sm shadow-orange-900/10",
    activeIcon: "bg-orange-500 text-white",
  },
];

export default function ProductShowcase3D() {
  const [active, setActive] = useState<ShowcaseKey>("milk");
  const current =
    SHOWCASE_ITEMS.find((i) => i.key === active) || SHOWCASE_ITEMS[0];

  return (
    <section
      id="showcase"
      className="scroll-mt-20 py-8 lg:py-10 bg-[#FAF9F6] border-t border-stone-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#14532D] bg-green-50 border border-green-200/70 px-3 py-1 rounded-full mb-2.5">
            <Sparkles className="h-3.5 w-3.5 text-[#16A34A]" />
            <span>Farm Fresh Showcase</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 mb-2">
            Inspect Our Farm Staples Up Close
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-stone-600">
            Select a product below to preview our A2 milk, dawn-picked vegetables, country eggs, and wild forest honey.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch bg-white rounded-2xl p-4 sm:p-5 lg:p-6 border border-stone-200/80 shadow-sm">
          {/* Left Animated Product Image Stage */}
          <div className="lg:col-span-6 flex">
            <Tilt3D
              maxTilt={6}
              glowColor="rgba(22, 163, 74, 0.18)"
              className="w-full"
            >
              <div
                className={`h-64 sm:h-80 lg:h-full lg:min-h-[320px] w-full rounded-2xl bg-gradient-to-br ${current.stageBg} border border-stone-200/80 overflow-hidden relative shadow-xs`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.key}
                    initial={{ opacity: 0.4, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.4, scale: 0.98 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.06, 1] }}
                      transition={{
                        duration: 9,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="w-full h-full relative"
                    >
                      <Image
                        src={current.imageUrl}
                        alt={current.title}
                        fill
                        className="object-cover object-center"
                      />
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-stone-950/10 to-transparent" />
                  </motion.div>
                </AnimatePresence>

                {/* Top Floating Badge */}
                <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs text-xs font-semibold text-[#14532D] border border-stone-200/80 shadow-xs">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" />
                  <span>{current.highlight}</span>
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between gap-3">
                  <div className="bg-white/95 backdrop-blur-xs px-3.5 py-2 rounded-xl border border-stone-200/80 shadow-xs text-left">
                    <p className="text-xs font-bold text-stone-900">
                      {current.title}
                    </p>
                    <p className="text-[11px] text-stone-500">{current.unit}</p>
                  </div>
                  <span className="bg-[#14532D] text-white px-3.5 py-2 rounded-xl text-sm font-bold shadow-xs shrink-0">
                    {current.price}
                  </span>
                </div>
              </div>
            </Tilt3D>
          </div>

          {/* Right Product Selector & Interactive CTA Buttons */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4 text-left">
            {/* Interactive Selector Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SHOWCASE_ITEMS.map((item) => {
                const Icon = item.icon;
                const isSelected = item.key === active;
                return (
                  <motion.button
                    key={item.key}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActive(item.key)}
                    className={`relative flex items-center gap-3 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? item.activeTab
                        : "bg-[#FAF9F6] border-stone-200/80 text-stone-700 hover:bg-white hover:border-stone-300 hover:shadow-xs"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? item.activeIcon
                          : "bg-white text-green-700 border border-stone-200/80"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-semibold truncate">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-stone-500 font-medium">
                        {item.price} • {item.unit.split("•")[0].trim()}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Active Product Details Card */}
            <div className="p-4 sm:p-5 rounded-xl bg-[#FAF9F6] border border-stone-200/80 space-y-2 flex-1 flex flex-col justify-center">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#14532D] bg-green-50 border border-green-200/70 px-2.5 py-0.5 rounded-full">
                  {current.badge}
                </span>
                <span className="text-base font-bold text-[#14532D]">
                  {current.price}{" "}
                  <span className="text-xs font-normal text-stone-500">
                    ({current.unit})
                  </span>
                </span>
              </div>
              <h3 className="text-lg font-semibold text-stone-900">
                {current.title}
              </h3>
              <p className="text-sm leading-relaxed text-stone-600">
                {current.description}
              </p>
            </div>

            {/* Interactive Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="https://play.google.com/store/apps/details?id=com.mathira.organicfarming"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#14532D] via-[#15803D] to-[#16A34A] hover:brightness-110 text-white px-5 py-3 rounded-xl text-sm font-semibold transition-all shadow-md shadow-emerald-900/15 group"
                >
                  <span>Order &amp; Subscribe in App</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>

              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/#subscriptions"
                  className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-emerald-50/70 border border-stone-200 hover:border-emerald-400 text-stone-800 hover:text-[#14532D] px-5 py-3 rounded-xl text-sm font-semibold transition-all shadow-xs"
                >
                  <span>View 30-Day Plans</span>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
