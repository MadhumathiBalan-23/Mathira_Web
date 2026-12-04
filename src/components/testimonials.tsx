"use client";

import { Star, Quote, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

const EASE_ORGANIC = [0.22, 1, 0.36, 1] as const;

const TESTIMONIALS = [
  {
    name: "Priya Sundaram",
    role: "Daily Milk & Greens Subscriber",
    city: "Chennai",
    rating: 5,
    cardStyle: "bg-gradient-to-br from-emerald-50/85 via-white to-white border-emerald-200/75",
    avatarBg: "bg-emerald-600 text-white",
    comment:
      "The morning subscription for organic A2 milk and fresh spinach is an absolute lifesaver. Arrives fresh before 6:30 AM every single day. The quality is outstanding!",
  },
  {
    name: "Rajesh Kumar",
    role: "Organic Plan Member (6 Months)",
    city: "Coimbatore",
    rating: 5,
    cardStyle: "bg-gradient-to-br from-amber-50/85 via-white to-white border-amber-200/75",
    avatarBg: "bg-amber-500 text-white",
    comment:
      "Direct from local farmers means unmatched taste and crispness. Vegetables stay fresh in our refrigerator for over a week without rotting. Highly recommended!",
  },
  {
    name: "Anitha Muralidharan",
    role: "Verified Family Customer",
    city: "Bangalore",
    rating: 5,
    cardStyle: "bg-gradient-to-br from-sky-50/85 via-white to-white border-sky-200/75",
    avatarBg: "bg-sky-600 text-white",
    comment:
      "Knowing my children are eating 100% chemical-free food gives us complete peace of mind. The app is fast, easy to pause, and customer support is wonderful.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-20 py-8 lg:py-10 bg-white border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 1, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: EASE_ORGANIC }}
          className="text-center max-w-2xl mx-auto mb-6"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-semibold uppercase tracking-wider mb-2.5 shadow-xs">
            <Star className="h-3.5 w-3.5 fill-white text-white" />
            <span>Trusted By 10,000+ Happy Families</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 mb-2">
            Loved By Health-Conscious Homes
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-stone-600">
            Real reviews from customers who switched to authentic organic doorstep deliveries.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 1, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_ORGANIC }}
              className={`h-full flex flex-col justify-between text-left rounded-2xl p-5 border shadow-sm transition-colors duration-300 ${t.cardStyle}`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-emerald-600/30 shrink-0" />
                </div>
                <p className="text-sm sm:text-base leading-relaxed text-stone-600 mb-4">
                  &ldquo;{t.comment}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-stone-200/60">
                <div className={`w-10 h-10 rounded-full font-bold flex items-center justify-center text-sm shrink-0 ${t.avatarBg}`}>
                  {t.name[0]}
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-stone-900 flex items-center gap-1.5">
                    <span className="truncate">{t.name}</span>
                    <CheckCircle className="h-4 w-4 text-[#16A34A] shrink-0" />
                  </h3>
                  <p className="text-xs text-stone-500 truncate">
                    {t.role} • {t.city}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
