"use client";

import {
  CalendarDays,
  Clock,
  PauseCircle,
  CalendarX2,
  Repeat,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

const EASE_ORGANIC = [0.22, 1, 0.36, 1] as const;

const FREQUENCIES = [
  {
    name: "Daily Plan",
    tag: "Most Popular",
    cardStyle: "bg-gradient-to-br from-emerald-50/90 via-white to-white border-emerald-200/80",
    badgeStyle: "text-emerald-800 bg-emerald-100/80 border-emerald-200",
    sparkleColor: "text-emerald-600",
    description:
      "Fresh A2 cow milk, greens, and daily essentials dropped at your door every single morning.",
    highlights: ["30-Day Billing Cycle", "Recommended 6–7 AM Slot", "Zero Delivery Charges"],
  },
  {
    name: "Alternate Days",
    tag: "Balanced",
    cardStyle: "bg-gradient-to-br from-sky-50/90 via-white to-white border-sky-200/80",
    badgeStyle: "text-sky-800 bg-sky-100/80 border-sky-200",
    sparkleColor: "text-sky-600",
    description:
      "Ideal for smaller households — automatic delivery every other day without overstocking.",
    highlights: ["Auto-Scheduled Calendar", "Skip Any Date in 1 Tap", "Pause Anytime"],
  },
  {
    name: "Weekly & Custom Days",
    tag: "Flexible",
    cardStyle: "bg-gradient-to-br from-violet-50/90 via-white to-white border-violet-200/80",
    badgeStyle: "text-violet-800 bg-violet-100/80 border-violet-200",
    sparkleColor: "text-violet-600",
    description:
      "Pick your exact weekdays (Mon–Sun) and even swap in an alternative organic product for variety.",
    highlights: ["Custom Weekday Picker", "Product Swap Option", "30-Day Cycle Savings"],
  },
  {
    name: "Monthly Staples",
    tag: "Best Value",
    cardStyle: "bg-gradient-to-br from-amber-50/90 via-white to-white border-amber-200/80",
    badgeStyle: "text-amber-800 bg-amber-100/80 border-amber-200",
    sparkleColor: "text-amber-600",
    description:
      "Automate cold-pressed oils, unpolished grains, raw honey, and dry fruits once every month.",
    highlights: ["Save 10% on Subscriptions", "Custom Delivery Time", "Active & History Tracking"],
  },
];

const APP_CONTROLS = [
  {
    icon: PauseCircle,
    title: "1-Tap Pause & Resume",
    description: "Going out of town? Pause your active plan instantly and resume when you return.",
  },
  {
    icon: CalendarX2,
    title: "Skip Specific Dates",
    description: "Skip today's or any upcoming delivery date with a single tap—no calls needed.",
  },
  {
    icon: Clock,
    title: "Recommended or Custom Slots",
    description: "Pick dawn farm slots or choose your preferred morning delivery time.",
  },
  {
    icon: Repeat,
    title: "Alternative Product Swap",
    description: "Switch between seasonal vegetables or dairy items on weekly plans effortlessly.",
  },
];

export default function SubscriptionPlans() {
  return (
    <section
      id="subscriptions"
      className="scroll-mt-20 py-8 lg:py-10 bg-gradient-to-b from-sky-50/40 via-white to-emerald-50/40 border-t border-stone-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 1, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: EASE_ORGANIC }}
          className="text-center max-w-2xl mx-auto mb-6"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-violet-600 via-indigo-600 to-sky-500 text-white text-xs font-semibold uppercase tracking-wider mb-2.5 shadow-xs">
            <CalendarDays className="h-3.5 w-3.5 text-amber-200" />
            <span>Smart App Subscriptions • Save 10%</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 mb-2">
            Flexible 30-Day Subscription Plans Built Around Your Routine
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-stone-600">
            Configure Daily, Alternate, Weekly, or Monthly deliveries directly in the Mathira Organic app with full calendar control.
          </p>
        </motion.div>

        {/* 4 Frequency Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 mb-6">
          {FREQUENCIES.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 1, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_ORGANIC }}
              className={`h-full flex flex-col justify-between text-left rounded-2xl p-5 border shadow-sm transition-colors duration-300 ${plan.cardStyle}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className={`text-xs font-semibold uppercase tracking-wider border px-2.5 py-1 rounded-full ${plan.badgeStyle}`}>
                    {plan.tag}
                  </span>
                  <Sparkles className={`h-4 w-4 shrink-0 ${plan.sparkleColor}`} />
                </div>
                <h3 className="text-lg font-semibold text-stone-900 mb-1.5">
                  {plan.name}
                </h3>
                <p className="text-sm leading-relaxed text-stone-600 mb-4">
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-1.5 pt-3 border-t border-stone-200/70">
                {plan.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-xs font-medium text-stone-700"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* App Control Bar */}
        <div className="rounded-2xl bg-gradient-to-r from-emerald-50/80 via-sky-50/60 to-amber-50/80 border border-emerald-200/70 p-5 lg:p-6 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {APP_CONTROLS.map((ctrl) => {
              const Icon = ctrl.icon;
              return (
                <div key={ctrl.title} className="flex items-start gap-3.5 text-left">
                  <div className="w-10 h-10 rounded-full bg-green-50 text-green-700 flex items-center justify-center shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-stone-900 mb-1">
                      {ctrl.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-stone-600">
                      {ctrl.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
