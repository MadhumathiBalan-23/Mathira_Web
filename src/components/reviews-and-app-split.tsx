"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Star, ArrowLeft, ArrowRight, Download } from "lucide-react";

const REVIEWS = [
  {
    name: "Priya Sundaram",
    city: "Chennai",
    role: "Daily Milk & Greens Subscriber",
    comment:
      "The milk is so fresh and the vegetables are always high quality. Mathira has become our go-to for healthy food.",
  },
  {
    name: "Rajesh Kumar",
    city: "Coimbatore",
    role: "Organic Plan Member",
    comment:
      "Direct from local farmers means unmatched taste and crispness. Vegetables stay fresh for over a week without rotting.",
  },
  {
    name: "Anitha Muralidharan",
    city: "Bangalore",
    role: "Verified Family Customer",
    comment:
      "Knowing my children are eating 100% chemical-free food gives us complete peace of mind. The app is fast and easy to pause.",
  },
];

export default function ReviewsAndAppSplit() {
  const [idx, setIdx] = useState(0);
  const current = REVIEWS[idx];

  const prev = () => setIdx((i) => (i === 0 ? REVIEWS.length - 1 : i - 1));
  const next = () => setIdx((i) => (i === REVIEWS.length - 1 ? 0 : i + 1));

  return (
    <section className="py-10 lg:py-12 bg-[#FAF9F6] border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Glass Customer Reviews Card (6 cols) */}
          <div className="lg:col-span-6 bg-white/75 backdrop-blur-xl rounded-2xl p-6 border border-white/85 ring-1 ring-emerald-900/5 shadow-[0_8px_30px_-10px_rgba(23,79,50,0.1)] flex flex-col justify-between">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center h-full">
              <div className="sm:col-span-5 text-left space-y-2.5">
                <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#174F32] bg-emerald-50 border border-emerald-200/80 px-3 py-1 rounded-full">
                  Customer Reviews
                </span>
                <h2 className="text-2xl font-bold tracking-tight text-stone-900 leading-snug">
                  Loved by Our Customers
                </h2>
                <div className="flex items-center gap-1.5 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs font-semibold text-stone-700">
                  4.9/5 <span className="font-normal text-stone-500">(10k+ Families)</span>
                </p>
              </div>

              <div className="sm:col-span-7 bg-[#FAF9F6] rounded-xl p-4 border border-stone-200/70 flex flex-col justify-between h-full text-left">
                <p className="text-sm leading-relaxed text-stone-700 italic mb-4">
                  &ldquo;{current.comment}&rdquo;
                </p>

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-stone-200/70">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-[#174F32] text-white font-bold text-xs flex items-center justify-center shrink-0">
                      {current.name[0]}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-stone-900 truncate">
                        {current.name}
                      </p>
                      <p className="text-[11px] text-stone-500 truncate">
                        {current.city}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={prev}
                      aria-label="Previous review"
                      className="w-7 h-7 rounded-full bg-white border border-stone-200 text-stone-600 hover:text-[#174F32] flex items-center justify-center cursor-pointer"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      aria-label="Next review"
                      className="w-7 h-7 rounded-full bg-white border border-stone-200 text-stone-600 hover:text-[#174F32] flex items-center justify-center cursor-pointer"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Get the Mathira App Card (6 cols) */}
          <div className="lg:col-span-6 rounded-2xl bg-gradient-to-br from-[#174F32] via-[#27834A] to-[#0F766E] text-white p-6 shadow-md overflow-hidden relative flex items-center">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center w-full relative z-10">
              <div className="sm:col-span-7 text-left space-y-3">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Get the Mathira App
                </h2>
                <p className="text-sm text-emerald-50/90 leading-relaxed">
                  Order fresh farm products anytime, anywhere with 30-day morning subscriptions.
                </p>
                <div className="pt-1">
                  <Link
                    href="https://play.google.com/store/apps/details?id=com.mathira.organicfarming"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-stone-950 hover:bg-stone-900 text-white px-5 py-3 rounded-xl font-semibold text-sm transition-colors shadow-md"
                  >
                    <Download className="h-4 w-4 text-emerald-400 shrink-0" />
                    <div className="text-left">
                      <span className="block text-[10px] uppercase tracking-wider text-stone-400 leading-none">
                        Get it on
                      </span>
                      <span className="block text-sm font-bold leading-tight">
                        Google Play
                      </span>
                    </div>
                  </Link>
                </div>
              </div>

              {/* Clean Phone Mockup Frame */}
              <div className="sm:col-span-5 flex justify-center sm:justify-end">
                <div className="w-40 rounded-2xl bg-stone-950 p-1.5 shadow-xl border border-white/15">
                  <div className="bg-white rounded-xl overflow-hidden text-center p-2.5 space-y-2">
                    <div className="flex items-center justify-center gap-1.5">
                      <Image
                        src="/logo.png"
                        alt="Mathira Organic"
                        width={20}
                        height={20}
                        className="object-contain"
                      />
                      <span className="text-[11px] font-bold text-stone-900">
                        Mathira<span className="text-[#27834A]">Organic</span>
                      </span>
                    </div>
                    <div className="relative h-24 w-full rounded-lg overflow-hidden">
                      <Image
                        src="/images/hero-harvest.jpg"
                        alt="Fresh harvest basket in app"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="bg-[#174F32] text-white text-[10px] font-semibold py-1 rounded-md">
                      Morning Drop • 6:30 AM
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
