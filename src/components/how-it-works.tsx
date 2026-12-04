"use client";

import { useRef } from "react";
import { Sprout, ShoppingBag, ShieldCheck, PackageCheck, Truck } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";

const EASE_ORGANIC = [0.22, 1, 0.36, 1] as const;

const STAGES = [
  {
    step: "01",
    icon: Sprout,
    title: "Organic Cultivation",
    description:
      "Partnered certified farmers nurture crops naturally without synthetic pesticides or fertilizers.",
    cardStyle: "bg-gradient-to-br from-emerald-50/90 via-white to-white border-emerald-200/80",
    color: "bg-emerald-500 text-white",
  },
  {
    step: "02",
    icon: ShoppingBag,
    title: "Dawn Harvesting",
    description:
      "Vegetables, greens, and A2 milk are harvested fresh at dawn based on your scheduled order.",
    cardStyle: "bg-gradient-to-br from-amber-50/90 via-white to-white border-amber-200/80",
    color: "bg-amber-500 text-white",
  },
  {
    step: "03",
    icon: ShieldCheck,
    title: "Quality Checking",
    description:
      "Every batch is inspected for freshness, natural ripeness, and clean farm standards.",
    cardStyle: "bg-gradient-to-br from-sky-50/90 via-white to-white border-sky-200/80",
    color: "bg-sky-600 text-white",
  },
  {
    step: "04",
    icon: PackageCheck,
    title: "Hygienic Packing",
    description:
      "Packed safely in sanitized glass bottles and eco-friendly insulated totes.",
    cardStyle: "bg-gradient-to-br from-violet-50/90 via-white to-white border-violet-200/80",
    color: "bg-violet-600 text-white",
  },
  {
    step: "05",
    icon: Truck,
    title: "Doorstep Delivery",
    description:
      "Delivered quietly before 7:00 AM with live tracking and flexible pause/skip in the app.",
    cardStyle: "bg-gradient-to-br from-teal-50/90 via-white to-white border-teal-200/80",
    color: "bg-teal-600 text-white",
  },
];

export default function HowItWorks() {
  const stepsContainerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stepsContainerRef,
    offset: ["start 85%", "end 55%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 22,
    restDelta: 0.001,
  });

  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 py-8 lg:py-10 bg-[#FAF9F6]/85 backdrop-blur-xs border-t border-stone-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 1, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: EASE_ORGANIC }}
          className="text-center max-w-2xl mx-auto mb-6"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-teal-600 to-emerald-500 px-3.5 py-1 rounded-full mb-2.5 shadow-xs">
            Farm-to-Home Journey
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 mb-2">
            How Mathira Organic Works
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-stone-600">
            From natural soil cultivation to your morning doorstep—track all 5 stages seamlessly in our app.
          </p>
        </motion.div>

        <div
          ref={stepsContainerRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative"
        >
          {/* Desktop Connecting Progress Line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[10%] right-[10%] h-1 rounded-full bg-stone-200/80 overflow-hidden z-0"
          >
            <motion.div
              style={{ scaleX: smoothProgress, transformOrigin: "left" }}
              className="h-full w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-amber-500 rounded-full"
            />
          </div>

          {STAGES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 1, y: 18, rotateX: 8 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: EASE_ORGANIC,
                }}
                whileHover={{ y: -4 }}
                style={{ transformPerspective: 1000 }}
                className={`relative z-10 h-full rounded-2xl p-5 border shadow-sm transition-colors duration-300 flex flex-col items-center text-center group ${item.cardStyle}`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 mb-3 transition-all duration-300 group-hover:scale-110 ${item.color}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#14532D] bg-green-50 border border-green-200/70 px-2.5 py-0.5 rounded-full mb-2">
                  Stage {item.step}
                </div>
                <h3 className="text-base font-semibold text-stone-900 mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-stone-600">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
