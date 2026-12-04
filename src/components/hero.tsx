"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ShoppingCart,
  Leaf,
  FlaskConical,
  Sprout,
  Truck,
  Clock,
  Star,
  ShieldCheck,
} from "lucide-react";

const HERO_TRUST_BADGES = [
  { icon: Leaf, label: "100% Natural", color: "bg-emerald-100 text-emerald-700" },
  { icon: FlaskConical, label: "Chemical-Free", color: "bg-sky-100 text-sky-700" },
  { icon: Sprout, label: "From Our Farms", color: "bg-amber-100 text-amber-700" },
  { icon: Truck, label: "Morning Delivery", color: "bg-teal-100 text-teal-700" },
];

export default function Hero() {
  return (
    <section className="relative overflow-x-clip">
      {/* Main Sunlit Farm Panorama Hero */}
      <div className="relative isolate pt-8 pb-14 sm:pt-12 sm:pb-18 lg:pt-14 lg:pb-20 min-h-[520px] sm:min-h-[580px] lg:min-h-[640px] flex items-center overflow-hidden">
        {/* Sunlit Farm Panorama Background - Full Image View */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          <Image
            src="/images/hero-farm-panorama.jpg"
            alt="Mathira Organic Farming sunlit farm with cows, farmhouse, milk bottle, fresh vegetables, eggs, and honey"
            fill
            priority
            className="object-cover object-bottom"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          {/* Ultra-Transparent Crystal Liquid Glass Card */}
          <div className="max-w-[480px] rounded-3xl bg-gradient-to-br from-white/25 via-white/15 to-white/5 backdrop-blur-sm border border-white/80 ring-1 ring-inset ring-white/70 p-6 sm:p-7 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.22)] text-left space-y-4">
            <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#174F32]/90 backdrop-blur-sm border border-white/30 text-white text-[11px] font-semibold uppercase tracking-wider shadow-xs">
              <span>Mathira Organic Farming • Farm to Home</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.1] text-stone-950 drop-shadow-[0_1px_8px_rgba(255,255,255,0.75)]">
              Fresh From Farm,{" "}
              <span className="inline-flex items-center gap-2 text-[#14532D] drop-shadow-[0_1px_8px_rgba(255,255,255,0.85)]">
                Naturally Yours
                <Leaf className="h-7 w-7 sm:h-8 sm:w-8 text-[#14532D] shrink-0" />
              </span>
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-stone-950 font-semibold drop-shadow-[0_1px_6px_rgba(255,255,255,0.9)]">
              Bringing pure, fresh and natural farm goodness directly to your home—A2 desi cow milk,
              dawn-picked vegetables, seasonal fruits, and wood-pressed staples before 7:00 AM.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <Link
                href="/categories"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-[#174F32]/95 hover:bg-[#174F32] backdrop-blur-sm border border-white/30 text-white px-6 py-3 rounded-full font-semibold text-sm sm:text-base transition-all shadow-md"
              >
                <span>Explore Products</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>

              <Link
                href="https://play.google.com/store/apps/details?id=com.mathira.organicfarming"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-white/35 hover:bg-white/55 backdrop-blur-md border border-white/80 text-stone-950 px-6 py-3 rounded-full font-semibold text-sm sm:text-base transition-all shadow-sm"
              >
                <ShoppingCart className="h-4 w-4 text-[#174F32]" />
                <span>Order Now</span>
              </Link>
            </div>

            {/* Compact 3-Metric Strip Inside Glass Card */}
            <div className="pt-4 border-t border-white/50 grid grid-cols-3 gap-2 text-xs">
              <div className="flex items-center gap-1.5 font-bold text-stone-950 drop-shadow-[0_1px_4px_rgba(255,255,255,0.8)]">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400 shrink-0" />
                <span>4.9/5 (10k+)</span>
              </div>
              <div className="flex items-center gap-1.5 font-bold text-stone-950 drop-shadow-[0_1px_4px_rgba(255,255,255,0.8)]">
                <Clock className="h-4 w-4 text-[#14532D] shrink-0" />
                <span>Before 7 AM</span>
              </div>
              <div className="flex items-center gap-1.5 font-bold text-stone-950 drop-shadow-[0_1px_4px_rgba(255,255,255,0.8)]">
                <ShieldCheck className="h-4 w-4 text-[#14532D] shrink-0" />
                <span>0% Chemical</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ultra-Glass Trust Pill Bar */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 mt-5 mb-4">
        <div className="bg-white/45 backdrop-blur-xl rounded-2xl border border-white/80 ring-1 ring-inset ring-white/60 shadow-[0_8px_30px_-10px_rgba(23,79,50,0.12)] px-4 py-3.5 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {HERO_TRUST_BADGES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center justify-center sm:justify-start gap-2.5"
                >
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${item.color}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-stone-800 whitespace-nowrap">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
