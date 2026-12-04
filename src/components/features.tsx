"use client";

import { Leaf, Store, Truck, ShieldCheck, RefreshCw, Smartphone } from "lucide-react";
import { motion } from "framer-motion";

const EASE_ORGANIC = [0.22, 1, 0.36, 1] as const;

const FEATURES = [
  {
    icon: Leaf,
    title: "100% Certified Chemical-Free",
    description:
      "Grown strictly without synthetic pesticides, toxic fertilizers, or GMOs. Certified by organic standards.",
    badge: "Verified Pure",
    iconColor: "bg-emerald-100 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white",
    badgeColor: "bg-emerald-50 text-emerald-800 border-emerald-200",
    topHover: "hover:border-t-emerald-500",
  },
  {
    icon: Store,
    title: "Direct From Local Farmers",
    description:
      "Buy directly from hardworking local organic farmers. Fair compensation for farmers, zero middlemen markups.",
    badge: "Fair Trade",
    iconColor: "bg-amber-100 text-amber-700 group-hover:bg-amber-500 group-hover:text-white",
    badgeColor: "bg-amber-50 text-amber-800 border-amber-200",
    topHover: "hover:border-t-amber-500",
  },
  {
    icon: Truck,
    title: "Morning Doorstep Drop by 7 AM",
    description:
      "Produce harvested early morning and placed quietly at your doorstep in insulated, eco-friendly totes.",
    badge: "Zero Delays",
    iconColor: "bg-sky-100 text-sky-700 group-hover:bg-sky-600 group-hover:text-white",
    badgeColor: "bg-sky-50 text-sky-800 border-sky-200",
    topHover: "hover:border-t-sky-500",
  },
  {
    icon: RefreshCw,
    title: "Flexible Subscriptions",
    description:
      "Customize quantities in KG, select daily, weekly, or monthly schedules, and pause or resume anytime.",
    badge: "Total Control",
    iconColor: "bg-violet-100 text-violet-700 group-hover:bg-violet-600 group-hover:text-white",
    badgeColor: "bg-violet-50 text-violet-800 border-violet-200",
    topHover: "hover:border-t-violet-500",
  },
  {
    icon: ShieldCheck,
    title: "Rigorous Quality Checks",
    description:
      "Every single batch is inspected for freshness, natural sweetness, and hygienic packaging before dispatch.",
    badge: "Lab Tested",
    iconColor: "bg-rose-100 text-rose-600 group-hover:bg-rose-600 group-hover:text-white",
    badgeColor: "bg-rose-50 text-rose-800 border-rose-200",
    topHover: "hover:border-t-rose-500",
  },
  {
    icon: Smartphone,
    title: "Effortless Mobile Experience",
    description:
      "Track deliveries live, manage your household subscription calendar, and discover new seasonal harvests with 1 tap.",
    badge: "Fast & Light",
    iconColor: "bg-teal-100 text-teal-700 group-hover:bg-teal-600 group-hover:text-white",
    badgeColor: "bg-teal-50 text-teal-800 border-teal-200",
    topHover: "hover:border-t-teal-500",
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-20 py-8 lg:py-10 bg-white border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 1, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: EASE_ORGANIC }}
          className="text-center max-w-2xl mx-auto mb-6"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 border border-green-200/70 text-[#14532D] text-xs font-semibold uppercase tracking-wider mb-2.5">
            <Leaf className="h-3.5 w-3.5 text-[#16A34A]" />
            <span>Why Mathira Organic</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 mb-2">
            Built For Pure Living & Everyday Health
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-stone-600">
            We reimagined the entire supply chain to bring wholesome nutrition directly from local soil to your family.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            const num = String(idx + 1).padStart(2, "0");
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 1, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_ORGANIC }}
                className={`h-full flex flex-col justify-between text-left bg-[#FAF9F6] rounded-2xl p-5 border border-stone-200/80 border-t-2 border-t-transparent ${feature.topHover} hover:border-stone-300 shadow-sm transition-all duration-300 group`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${feature.iconColor}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-bold tracking-widest text-stone-400">
                        {num}
                      </span>
                    </div>
                    <span className={`text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border shrink-0 ${feature.badgeColor}`}>
                      {feature.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-stone-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-stone-600">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
