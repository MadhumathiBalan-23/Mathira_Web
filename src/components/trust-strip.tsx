"use client";

import { ShieldCheck, Clock, Sprout, Users } from "lucide-react";

const METRICS = [
  {
    icon: Users,
    value: "10,000+",
    label: "Families Served Daily",
    iconColor: "bg-amber-400/20 text-amber-300",
  },
  {
    icon: ShieldCheck,
    value: "100%",
    label: "Chemical-Free & Lab Tested",
    iconColor: "bg-emerald-400/20 text-emerald-300",
  },
  {
    icon: Clock,
    value: "Before 7 AM",
    label: "Dawn-to-Doorstep Drop",
    iconColor: "bg-sky-400/20 text-sky-300",
  },
  {
    icon: Sprout,
    value: "45+ Farms",
    label: "Certified Local Growers",
    iconColor: "bg-lime-400/20 text-lime-300",
  },
];

export default function TrustStrip() {
  return (
    <section
      aria-label="Key farm metrics"
      className="bg-gradient-to-r from-[#14532D] via-[#166534] to-[#0F766E] text-white border-y border-emerald-950/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-white/15">
          {METRICS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-3.5 lg:px-6 first:lg:pl-0 last:lg:pr-0"
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${item.iconColor}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="text-left min-w-0">
                  <p className="text-base sm:text-lg font-bold tracking-tight text-white leading-tight">
                    {item.value}
                  </p>
                  <p className="text-xs text-green-100/80 font-medium truncate">
                    {item.label}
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
