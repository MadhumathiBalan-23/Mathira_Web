"use client";

import { useRef } from "react";
import { Smartphone, ShoppingBag, Truck } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";

const EASE_ORGANIC = [0.22, 1, 0.36, 1] as const;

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
  const stepsContainerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stepsContainerRef,
    offset: ["start 80%", "end 55%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 22,
    restDelta: 0.001,
  });

  return (
    <section id="how-it-works" className="scroll-mt-20 py-8 lg:py-10 bg-[#FAF9F6] border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 1, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: EASE_ORGANIC }}
          className="text-center max-w-2xl mx-auto mb-6"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#14532D] bg-green-50 border border-green-200/70 px-3 py-1 rounded-full mb-2.5">
            Simple 3-Step Routine
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 mb-2">
            How Mathira Organic Works
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-stone-600">
            Say goodbye to chemically sprayed market vegetables. Getting healthy, genuine organic food has never been simpler.
          </p>
        </motion.div>

        <div ref={stepsContainerRef} className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5 relative">
          {/* Desktop Connecting Progress Line */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-11 left-[16%] right-[16%] h-1 rounded-full bg-stone-200/80 overflow-hidden z-0"
          >
            <motion.div
              style={{ scaleX: smoothProgress, transformOrigin: "left" }}
              className="h-full w-full bg-gradient-to-r from-[#14532D] via-[#16A34A] to-amber-500 rounded-full"
            />
          </div>

          {/* Mobile Vertical Connecting Progress Line */}
          <div
            aria-hidden="true"
            className="md:hidden absolute top-10 bottom-10 left-1/2 -translate-x-1/2 w-1 rounded-full bg-stone-200/80 overflow-hidden z-0"
          >
            <motion.div
              style={{ scaleY: smoothProgress, transformOrigin: "top" }}
              className="h-full w-full bg-gradient-to-b from-[#14532D] via-[#16A34A] to-amber-500 rounded-full"
            />
          </div>

          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 1, y: 20, rotateX: 10, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.12,
                  ease: EASE_ORGANIC,
                }}
                whileHover={{ y: -4 }}
                style={{ transformPerspective: 1000 }}
                className="relative z-10 h-full bg-white rounded-2xl p-5 border border-stone-200/80 shadow-sm hover:border-green-600/35 transition-colors duration-300 flex flex-col items-center text-center group"
              >
                <div className="w-10 h-10 rounded-full bg-green-50 text-green-700 flex items-center justify-center shrink-0 mb-3 group-hover:bg-[#14532D] group-hover:text-white group-hover:scale-110 transition-all duration-300">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#14532D] bg-green-50 border border-green-200/70 px-3 py-1 rounded-full mb-2.5">
                  Step {item.step}
                </div>
                <h3 className="text-lg font-semibold text-stone-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-stone-600">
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
