"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const CATEGORIES = [
  {
    name: "Farm Fresh Vegetables",
    emoji: "🥦",
    description: "Spinach, Gourds, Tomatoes, Country Greens & root vegetables harvested daily.",
    tag: "Daily Harvest",
    bg: "bg-emerald-50/70",
    border: "border-emerald-100",
  },
  {
    name: "A2 Desi Cow Milk & Dairy",
    emoji: "🥛",
    description: "Pure unprocessed Gir cow A2 milk, cultured butter, paneer, and bilona ghee.",
    tag: "Glass Bottles",
    bg: "bg-blue-50/60",
    border: "border-blue-100",
  },
  {
    name: "Naturally Ripened Fruits",
    emoji: "🍎",
    description: "Chemical-free bananas, papayas, seasonal mangoes, guavas, and pomegranate.",
    tag: "Carbide Free",
    bg: "bg-amber-50/70",
    border: "border-amber-100",
  },
  {
    name: "Wood-Pressed Oils",
    emoji: "🥥",
    description: "Cold-pressed sesame, groundnut, and virgin coconut oil with natural aroma.",
    tag: "Traditional Marachekku",
    bg: "bg-yellow-50/60",
    border: "border-yellow-100",
  },
  {
    name: "Country Eggs & Millets",
    emoji: "🥚",
    description: "Free-range country eggs, foxtail millets, unpolished traditional rice varieties.",
    tag: "High Protein",
    bg: "bg-orange-50/60",
    border: "border-orange-100",
  },
  {
    name: "Raw Forest Honey & Jaggery",
    emoji: "🍯",
    description: "Wild unpasteurized honey, organic cane jaggery, and country palm sugar crystals.",
    tag: "100% Unrefined",
    bg: "bg-amber-50/60",
    border: "border-amber-100",
  },
];

export default function Categories() {
  return (
    <section id="categories" className="px-6 py-20 md:py-28 bg-[#FAF9F5] border-t border-slate-200/60">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100/70 px-3 py-1 rounded-full">
              Explore Our Catalog
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
              Farm-Fresh Categories Delivered Daily
            </h2>
          </div>
          <p className="text-sm md:text-base text-slate-600 max-w-md mt-2 md:mt-0">
            Customize your weekly or monthly subscription with any combination of our certified organic staples.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, idx) => (
            <Link
              key={idx}
              href="https://play.google.com/store/apps/details?id=com.mathira.organicfarming"
              target="_blank"
              rel="noopener noreferrer"
              className={`rounded-2xl p-6 border ${cat.border} ${cat.bg} hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl p-3 bg-white rounded-2xl shadow-xs inline-block">
                    {cat.emoji}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-white/90 text-slate-700 px-2.5 py-1 rounded-full border border-slate-200/60">
                    {cat.tag}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {cat.name}
                </h3>
                <p className="text-slate-600 text-xs md:text-sm leading-relaxed mb-6">
                  {cat.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/50 flex items-center justify-between text-xs font-bold text-emerald-800 group-hover:text-emerald-950">
                <span>Available on App</span>
                <ArrowUpRight className="h-4 w-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

