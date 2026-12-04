"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Sprout,
  Milk,
  Apple,
  Droplets,
  Wheat,
  Sun,
} from "lucide-react";
import { motion } from "framer-motion";
import Tilt3D from "./tilt-3d";

const EASE_ORGANIC = [0.22, 1, 0.36, 1] as const;

const CATEGORIES = [
  {
    name: "Dairy & Pure Ghee",
    icon: Milk,
    description:
      "Pure A2 cow milk, bilona cow ghee, fresh malai paneer, country eggs, and clay pot curd.",
    tag: "Glass Bottles",
    cardBg: "bg-gradient-to-br from-sky-50/80 via-white to-white",
    iconBg: "bg-sky-100 text-sky-700",
    tagBg: "bg-sky-50 text-sky-800 border-sky-200",
    glow: "rgba(14, 165, 233, 0.2)",
  },
  {
    name: "Fresh Vegetables",
    icon: Sprout,
    description:
      "Vine fresh tomatoes, baby spinach (palak), mountain carrots, green bell peppers, broccoli & potatoes.",
    tag: "Daily Harvest",
    cardBg: "bg-gradient-to-br from-emerald-50/80 via-white to-white",
    iconBg: "bg-emerald-100 text-emerald-700",
    tagBg: "bg-emerald-50 text-emerald-800 border-emerald-200",
    glow: "rgba(16, 185, 129, 0.2)",
  },
  {
    name: "Fresh Fruits",
    icon: Apple,
    description:
      "Robusta bananas, Shimla royal apples, ruby pomegranates, organic strawberries, and sweet farm oranges.",
    tag: "Carbide Free",
    cardBg: "bg-gradient-to-br from-rose-50/80 via-white to-white",
    iconBg: "bg-rose-100 text-rose-600",
    tagBg: "bg-rose-50 text-rose-800 border-rose-200",
    glow: "rgba(244, 63, 94, 0.18)",
  },
  {
    name: "Groceries & Grains",
    icon: Wheat,
    description:
      "Basmati brown rice, organic wheat grain, and unpolished traditional farm staples.",
    tag: "Farm Direct",
    cardBg: "bg-gradient-to-br from-amber-50/80 via-white to-white",
    iconBg: "bg-amber-100 text-amber-700",
    tagBg: "bg-amber-50 text-amber-800 border-amber-200",
    glow: "rgba(245, 158, 11, 0.2)",
  },
  {
    name: "Organic Oils",
    icon: Droplets,
    description:
      "Cold-pressed groundnut oil and virgin coconut oil extracted traditionally to lock in natural aroma.",
    tag: "Wood-Pressed",
    cardBg: "bg-gradient-to-br from-teal-50/80 via-white to-white",
    iconBg: "bg-teal-100 text-teal-700",
    tagBg: "bg-teal-50 text-teal-800 border-teal-200",
    glow: "rgba(20, 184, 166, 0.2)",
  },
  {
    name: "Dry Fruits & Snacks",
    icon: Sun,
    description:
      "Wild forest raw honey, raw California almonds, and wholesome unrefined natural snacks.",
    tag: "100% Unrefined",
    cardBg: "bg-gradient-to-br from-orange-50/80 via-white to-white",
    iconBg: "bg-orange-100 text-orange-600",
    tagBg: "bg-orange-50 text-orange-800 border-orange-200",
    glow: "rgba(249, 115, 22, 0.18)",
  },
];

export default function Categories() {
  return (
    <section id="categories" className="scroll-mt-20 py-8 lg:py-10 bg-[#FAF9F6] border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 1, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: EASE_ORGANIC }}
          className="text-center max-w-2xl mx-auto mb-6"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#14532D] bg-green-50 border border-green-200/70 px-3 py-1 rounded-full mb-2.5">
            Explore Our Catalog
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 mb-2">
            Farm-Fresh Categories Delivered Daily
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-stone-600">
            Customize your weekly or monthly subscription with any combination of our certified organic staples.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {CATEGORIES.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 1, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_ORGANIC }}
                whileHover={{ y: -4 }}
                className="h-full"
              >
                <Tilt3D
                  maxTilt={7}
                  glowColor={cat.glow}
                  className="h-full"
                >
                  <Link
                    href="https://play.google.com/store/apps/details?id=com.mathira.organicfarming"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ transformStyle: "preserve-3d" }}
                    className={`h-full ${cat.cardBg} rounded-2xl p-5 border border-stone-200/80 shadow-sm hover:border-stone-300 transition-colors duration-300 flex flex-col justify-between text-left group`}
                  >
                    <div style={{ transformStyle: "preserve-3d" }}>
                      <div
                        className="flex items-center justify-between gap-3 mb-4"
                        style={{ transformStyle: "preserve-3d" }}
                      >
                        <div
                          style={{ transform: "translateZ(30px)" }}
                          className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 ${cat.iconBg}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <span
                          style={{ transform: "translateZ(16px)" }}
                          className={`text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border shrink-0 ${cat.tagBg}`}
                        >
                          {cat.tag}
                        </span>
                      </div>
                      <h3
                        style={{ transform: "translateZ(18px)" }}
                        className="text-lg font-semibold text-stone-900 mb-2"
                      >
                        {cat.name}
                      </h3>
                      <p
                        style={{ transform: "translateZ(12px)" }}
                        className="text-sm sm:text-base leading-relaxed text-stone-600 mb-6"
                      >
                        {cat.description}
                      </p>
                    </div>

                    <div
                      style={{ transform: "translateZ(14px)" }}
                      className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-[#14532D] group-hover:text-[#16A34A] transition-colors"
                    >
                      <span>Available on App</span>
                      <ArrowUpRight className="h-4 w-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </Link>
                </Tilt3D>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
