"use client";

import { Leaf, Store, Truck, ShieldCheck, RefreshCw, Smartphone } from "lucide-react";

const FEATURES = [
  {
    icon: Leaf,
    title: "100% Certified Chemical-Free",
    description:
      "Grown strictly without synthetic pesticides, toxic fertilizers, or GMOs. Certified by organic standards.",
    badge: "Verified Pure",
  },
  {
    icon: Store,
    title: "Direct From Local Farmers",
    description:
      "Buy directly from hardworking local organic farmers. Fair compensation for farmers, zero middlemen markups.",
    badge: "Fair Trade",
  },
  {
    icon: Truck,
    title: "Morning Doorstep Drop by 7 AM",
    description:
      "Produce harvested early morning and placed quietly at your doorstep in insulated, eco-friendly totes.",
    badge: "Zero Delays",
  },
  {
    icon: RefreshCw,
    title: "Flexible Subscriptions",
    description:
      "Customize quantities in KG, select daily, weekly, or monthly schedules, and pause or resume anytime.",
    badge: "Total Control",
  },
  {
    icon: ShieldCheck,
    title: "Rigorous Quality Checks",
    description:
      "Every single batch is inspected for freshness, natural sweetness, and hygienic packaging before dispatch.",
    badge: "Lab Tested",
  },
  {
    icon: Smartphone,
    title: "Effortless Mobile Experience",
    description:
      "Track deliveries live, manage your household subscription calendar, and discover new seasonal harvests with 1 tap.",
    badge: "Fast & Light",
  },
];

export default function Features() {
  return (
    <section id="features" className="px-6 py-20 md:py-32 bg-white border-t border-slate-100">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Leaf className="h-3.5 w-3.5" />
            <span>Why Mathira Organic</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Built For Pure Living & Everyday Health
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-base md:text-lg">
            We reimagined the entire supply chain to bring wholesome nutrition directly from local soil to your family.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="bg-[#FAF9F5] rounded-3xl p-8 border border-slate-200/70 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-950/5 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-800 text-white flex items-center justify-center shadow-md shadow-emerald-900/15 group-hover:scale-110 transition-transform">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider bg-white text-emerald-800 px-3 py-1 rounded-full border border-emerald-100">
                      {feature.badge}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
