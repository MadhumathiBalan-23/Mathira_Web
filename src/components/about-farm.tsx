"use client";

import Link from "next/link";
import Image from "next/image";
import { Sprout, Sun, HeartHandshake, ArrowRight } from "lucide-react";

const PILLARS = [
  {
    icon: Sprout,
    title: "Natural Cultivation",
    text: "Our partnered farmers grow seasonal greens, heirloom vegetables, and native grains using compost and traditional soil care—without synthetic chemicals.",
    color: "bg-emerald-500 text-white",
    rowBg: "bg-emerald-50/70 border-emerald-200/70",
  },
  {
    icon: Sun,
    title: "Harvested at Dawn",
    text: "Produce is picked fresh in the early morning hours and A2 desi cow milk is chilled immediately in glass bottles to lock in natural freshness.",
    color: "bg-amber-500 text-white",
    rowBg: "bg-amber-50/70 border-amber-200/70",
  },
  {
    icon: HeartHandshake,
    title: "Direct Farm-to-Family",
    text: "Zero middlemen markups. Fair, transparent earnings for local Tamil Nadu growers and honest, farm-fresh nutrition for your home.",
    color: "bg-sky-600 text-white",
    rowBg: "bg-sky-50/70 border-sky-200/70",
  },
];

export default function AboutFarm() {
  return (
    <section
      id="about"
      className="scroll-mt-20 py-10 lg:py-12 bg-white border-t border-stone-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Editorial Photo Card (5 cols) */}
          <div className="lg:col-span-5">
            <div className="p-[1.5px] rounded-3xl bg-gradient-to-br from-emerald-400 via-teal-400 to-amber-400 shadow-md">
              <div className="relative h-72 sm:h-80 lg:h-[380px] w-full rounded-[22px] overflow-hidden bg-white">
                <Image
                  src="/images/hero-harvest.jpg"
                  alt="Fresh organic harvest from Mathira Organic Farming"
                  fill
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/65 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-xs rounded-xl p-3.5 border border-stone-200/80 flex items-center justify-between gap-3">
                  <div className="text-left">
                    <p className="text-xs font-bold text-[#174F32]">
                      45+ Partnered Organic Farms
                    </p>
                    <p className="text-[11px] text-stone-600">
                      Serving Chennai, Coimbatore, Salem &amp; across Tamil Nadu
                    </p>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-emerald-100 text-[#174F32] flex items-center justify-center shrink-0">
                    <Sprout className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Story & 3 Pillars (7 cols) */}
          <div className="lg:col-span-7 text-left space-y-5">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 text-white text-xs font-semibold uppercase tracking-wider mb-2.5 shadow-xs">
                <span>Our Farm Story</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 mb-2">
                Fresh Milk. Fresh Vegetables.{" "}
                <span className="text-[#27834A]">Naturally Yours.</span>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-stone-600">
                Rooted in Tamil Nadu&apos;s best organic farming communities, Mathira Organic connects your family directly to the soil—bringing dawn-harvested food to your doorstep.
              </p>
            </div>

            <div className="space-y-3">
              {PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className={`flex items-start gap-3.5 p-3.5 rounded-2xl backdrop-blur-md border shadow-2xs ${item.rowBg}`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${item.color}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-stone-900 mb-0.5">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm leading-relaxed text-stone-600">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#174F32] hover:text-[#27834A] transition-colors"
              >
                <span>Read More About Our Farms</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
