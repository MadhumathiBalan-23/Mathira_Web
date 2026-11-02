"use client";

import { Star, Quote, CheckCircle } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Priya Sundaram",
    role: "Daily Milk & Greens Subscriber",
    city: "Chennai",
    rating: 5,
    comment:
      "The morning subscription for organic A2 milk and fresh spinach is an absolute lifesaver. Arrives fresh before 6:30 AM every single day. The quality is outstanding!",
  },
  {
    name: "Rajesh Kumar",
    role: "Organic Plan Member (6 Months)",
    city: "Coimbatore",
    rating: 5,
    comment:
      "Direct from local farmers means unmatched taste and crispness. Vegetables stay fresh in our refrigerator for over a week without rotting. Highly recommended!",
  },
  {
    name: "Anitha Muralidharan",
    role: "Verified Family Customer",
    city: "Bangalore",
    rating: 5,
    comment:
      "Knowing my children are eating 100% chemical-free food gives us complete peace of mind. The app is fast, easy to pause, and customer support is wonderful.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="px-6 py-20 md:py-32 bg-white border-t border-slate-100">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3">
            <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
            <span>Trusted By 10,000+ Happy Families</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Loved By Health-Conscious Homes
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-base md:text-lg">
            Real reviews from customers who switched to authentic organic doorstep deliveries.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="bg-[#FAF9F5] rounded-3xl p-8 border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-emerald-300 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-emerald-800/20" />
                </div>
                <p className="text-slate-700 text-sm md:text-base leading-relaxed mb-6 italic">
                  "{t.comment}"
                </p>
              </div>

              <div className="flex items-center gap-3.5 pt-4 border-t border-slate-200/60">
                <div className="w-11 h-11 rounded-2xl bg-emerald-800 text-white font-extrabold flex items-center justify-center text-sm shadow-xs">
                  {t.name[0]}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    {t.name}
                    <CheckCircle className="h-4 w-4 text-emerald-600 inline" />
                  </h4>
                  <p className="text-xs text-slate-500">{t.role} • {t.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
