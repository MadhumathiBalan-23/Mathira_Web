"use client";

import { Smartphone, ShoppingBag, Truck } from "lucide-react";

const STEPS = [
  {
    step: "01",
    icon: Smartphone,
    title: "Select Products & Schedule",
    description:
      "Choose your favorite vegetables, fruits, and dairy. Set your preferred morning time (6-8 AM) and delivery days (Daily, Weekly, or Monthly).",
  },
  {
    step: "02",
    icon: ShoppingBag,
    title: "Dawn Farm Harvest",
    description:
      "Partnered certified organic farmers pick your produce at dawn. Every item is washed, quality tested, and packed safely.",
  },
  {
    step: "03",
    icon: Truck,
    title: "Fresh Morning Doorstep Drop",
    description:
      "Delivered fresh before you wake up. Track your order status live, pause whenever you go out of town, and enjoy pure healthy living.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="px-6 py-20 md:py-32 bg-[#FAF9F5] border-t border-slate-200/60">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100/70 px-3.5 py-1 rounded-full">
            Simple 3-Step Routine
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mt-3 mb-4">
            How Mathira Organic Works
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-base md:text-lg">
            Say goodbye to chemically sprayed market vegetables. Getting healthy, genuine organic food has never been simpler.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-emerald-300 transition-all duration-300 flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center mb-6 group-hover:bg-emerald-800 group-hover:text-white transition-colors shadow-xs">
                  <Icon className="h-8 w-8" />
                </div>
                <div className="text-xs font-extrabold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full mb-3">
                  Step {item.step}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
