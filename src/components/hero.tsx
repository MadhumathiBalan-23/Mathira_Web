"use client";

import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Clock,
  Star,
  Milk,
  Leaf,
  Apple,
} from "lucide-react";
import { motion } from "framer-motion";
import Tilt3D from "./tilt-3d";

const FarmHeroScene = dynamic(() => import("./three/FarmHeroScene"), {
  ssr: false,
  loading: () => null,
});

const EASE_ORGANIC = [0.22, 1, 0.36, 1] as const;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 1, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: EASE_ORGANIC },
});

const MORNING_DROP_ITEMS = [
  {
    icon: Milk,
    name: "Farm Pure A2 Desi Cow Milk",
    meta: "1 Litre • Glass Bottle",
    price: "₹65",
    z: "translateZ(24px)",
    iconBg: "bg-sky-100 text-sky-700",
  },
  {
    icon: Leaf,
    name: "Fresh Organic Palak & Methi",
    meta: "500g • Picked 4 AM",
    price: "₹40",
    z: "translateZ(30px)",
    iconBg: "bg-emerald-100 text-emerald-700",
  },
  {
    icon: Apple,
    name: "Heirloom Country Tomatoes",
    meta: "1 Kg • Sweet & Juicy",
    price: "₹48",
    z: "translateZ(24px)",
    iconBg: "bg-rose-100 text-rose-600",
  },
];

export default function Hero() {
  return (
    <section className="relative pt-3 pb-8 lg:pt-4 lg:pb-10 overflow-x-clip">
      {/* Soft Organic Dawn Farm Background Vibe */}
      <div className="absolute inset-0 -z-20 pointer-events-none select-none">
        <Image
          src="/images/farm-dawn-bg.jpg"
          alt=""
          fill
          priority
          className="object-cover object-center opacity-[0.14]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF9F6]/85 via-[#FAF9F6]/70 to-[#FAF9F6]" />
      </div>

      {/* Phase 1: Procedural 3D Farm Hero Scene */}
      <FarmHeroScene />

      {/* Subtle Warm Scrim for Crisp Headline Readability */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#FAF9F6]/92 via-[#FAF9F6]/70 to-[#FAF9F6]/25 pointer-events-none" />

      {/* Background Soft Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[440px] bg-gradient-to-b from-green-100/40 via-green-50/20 to-transparent -z-10 blur-3xl pointer-events-none" />
      <div className="absolute top-24 right-0 w-72 h-72 bg-amber-100/35 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start lg:items-center">
          {/* Left Hero Content */}
          <div className="text-left space-y-3.5">
            {/* Eyebrow Badge */}
            <motion.div
              {...fadeUp(0)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-green-50 border border-stone-200/80 text-[#14532D] text-xs font-semibold uppercase tracking-wider"
            >
              <span className="flex h-2 w-2 rounded-full bg-[#16A34A] animate-pulse" />
              <Sparkles className="h-3.5 w-3.5 text-[#16A34A]" />
              <span>100% Certified Chemical-Free • Direct From Local Farms</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              {...fadeUp(0.08)}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-stone-900"
            >
              Pure Organic Harvest, Delivered to Your Door{" "}
              <span className="bg-gradient-to-r from-[#14532D] via-[#16A34A] to-[#D97706] bg-clip-text text-transparent">
                Every Morning.
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              {...fadeUp(0.16)}
              className="text-sm sm:text-base leading-relaxed text-stone-600 max-w-xl"
            >
              Mathira Organic Farming brings you wholesome vegetables, crisp
              seasonal fruits, pure A2 desi cow milk, and wood-pressed groceries
              harvested at dawn and delivered before 7:00 AM.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              {...fadeUp(0.24)}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
            >
              <motion.div whileTap={{ scale: 0.97 }}>
                <Link
                  href="https://play.google.com/store/apps/details?id=com.mathira.organicfarming"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 bg-gradient-to-r from-[#14532D] via-[#15803D] to-[#16A34A] hover:brightness-110 text-white px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base transition-all shadow-md shadow-emerald-900/20"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Download on Google Play</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              </motion.div>

              <motion.div whileTap={{ scale: 0.97 }}>
                <Link
                  href="/#how-it-works"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-white hover:bg-stone-50 border border-stone-200/80 text-stone-800 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base transition-colors shadow-xs"
                >
                  <span>How Subscriptions Work</span>
                </Link>
              </motion.div>
            </motion.div>

            {/* Social Proof & Metrics */}
            <div className="pt-4 border-t border-stone-200/80 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-stone-600">
              <div className="flex items-center gap-2">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="font-semibold text-stone-900">4.9/5</span>
                <span className="text-stone-500">(10k+ Families)</span>
              </div>

              <div className="flex items-center gap-1.5 font-medium">
                <Clock className="h-4 w-4 text-[#16A34A] shrink-0" />
                <span>Doorstep Drop by 7:00 AM</span>
              </div>

              <div className="flex items-center gap-1.5 font-medium">
                <ShieldCheck className="h-4 w-4 text-[#16A34A] shrink-0" />
                <span>0% Synthetic Chemicals</span>
              </div>
            </div>
          </div>

          {/* Right Hero Visual Card */}
          <motion.div {...fadeUp(0.32)} className="relative w-full">
            <Tilt3D
              maxTilt={8}
              glowColor="rgba(22, 163, 74, 0.22)"
              className="mx-auto w-full max-w-md"
            >
              <div
                style={{ transformStyle: "preserve-3d" }}
                className="relative bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/80 shadow-sm hover:border-green-600/35 transition-colors duration-300"
              >
                {/* Header inside card */}
                <div
                  style={{ transform: "translateZ(18px)" }}
                  className="flex items-center justify-between pb-2.5 border-b border-stone-100"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-green-50 text-green-700 flex items-center justify-center shrink-0 font-bold text-xs">
                      M
                    </div>
                    <div className="text-left">
                      <h3 className="text-sm sm:text-base font-semibold text-stone-900 leading-tight">
                        Morning Drop
                      </h3>
                      <p className="text-[11px] text-[#16A34A] font-medium flex items-center gap-1.5 mt-0.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A] animate-ping inline-block" />
                        Scheduled for 6:30 AM
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#14532D] bg-green-50 px-2.5 py-0.5 rounded-full border border-green-200/70 shrink-0">
                    Daily Plan
                  </span>
                </div>

                {/* Neat Editorial Harvest Image */}
                <div
                  style={{ transform: "translateZ(20px)" }}
                  className="relative mt-2.5 h-28 sm:h-32 w-full rounded-xl overflow-hidden border border-stone-200/70 group"
                >
                  <Image
                    src="/images/hero-harvest.jpg"
                    alt="Fresh organic A2 milk bottle, spinach, and heirloom tomatoes"
                    fill
                    priority
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/45 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-xs text-[11px] font-semibold text-[#14532D] shadow-xs">
                    <Sparkles className="h-3 w-3 text-[#16A34A]" />
                    <span>Harvested at 4:30 AM</span>
                  </span>
                </div>

                {/* Sample Basket Items */}
                <div
                  style={{ transformStyle: "preserve-3d" }}
                  className="py-2.5 space-y-1.5"
                >
                  {MORNING_DROP_ITEMS.map((item) => {
                    const ItemIcon = item.icon;
                    return (
                      <motion.div
                        key={item.name}
                        whileHover={{ x: 3 }}
                        style={{ transform: item.z }}
                        className="flex items-center justify-between gap-2.5 p-2 rounded-xl bg-[#FAF9F6] border border-stone-200/70 transition-colors hover:border-green-600/25"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${item.iconBg}`}>
                            <ItemIcon className="h-4 w-4" />
                          </div>
                          <div className="text-left min-w-0">
                            <h4 className="text-xs sm:text-sm font-semibold text-stone-900 truncate">
                              {item.name}
                            </h4>
                            <p className="text-[11px] text-stone-500">{item.meta}</p>
                          </div>
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-[#14532D] shrink-0">
                          {item.price}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Order Confirmation Footer */}
                <div
                  style={{ transform: "translateZ(20px)" }}
                  className="p-2.5 sm:p-3 rounded-xl bg-gradient-to-r from-[#14532D] via-[#15803D] to-[#0F766E] text-white flex items-center justify-between text-xs sm:text-sm shadow-sm"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-300 shrink-0" />
                    <span className="font-semibold">Subscribed: 30-Day Cycle</span>
                  </div>
                  <span className="font-bold">Total: ₹1,500</span>
                </div>
              </div>
            </Tilt3D>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
