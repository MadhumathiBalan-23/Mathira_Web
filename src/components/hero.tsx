"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck, Truck, Sparkles, CheckCircle2, Clock, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative px-6 pt-12 pb-24 md:pt-20 md:pb-32 overflow-hidden">
      {/* Background Soft Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-emerald-100/40 via-emerald-50/20 to-transparent -z-10 blur-3xl pointer-events-none" />
      <div className="absolute top-28 right-0 w-80 h-80 bg-amber-100/40 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 text-left space-y-6">
            
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-200 text-emerald-900 text-xs md:text-sm font-semibold shadow-xs">
              <span className="flex h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />
              <Sparkles className="h-3.5 w-3.5 text-emerald-700" />
              <span>100% Certified Chemical-Free • Direct From Local Farms</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
              Pure Organic Harvest, Delivered to Your Door{" "}
              <span className="bg-gradient-to-r from-emerald-800 to-emerald-600 bg-clip-text text-transparent">
                Every Morning.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
              Mathira Organic Farming brings you wholesome vegetables, crisp seasonal fruits,
              pure A2 desi cow milk, and wood-pressed groceries harvested at dawn and delivered
              before 7:00 AM.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <Link
                href="https://play.google.com/store/apps/details?id=com.mathira.organicfarming"
                className="inline-flex items-center justify-center gap-2.5 bg-emerald-800 hover:bg-emerald-900 text-white px-7 py-4 rounded-2xl font-bold text-base transition-all shadow-lg shadow-emerald-900/20 hover:shadow-xl hover:shadow-emerald-900/25 hover:-translate-y-0.5"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Download on Google Play</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-emerald-50/60 border border-slate-200 text-slate-800 px-6 py-4 rounded-2xl font-semibold text-base transition-all shadow-xs"
              >
                <span>How Subscriptions Work</span>
              </Link>
            </div>

            {/* Social Proof & Metrics */}
            <div className="pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-6 text-xs sm:text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="font-bold text-slate-800">4.9/5</span>
                <span className="text-slate-500">(10k+ Families)</span>
              </div>

              <div className="flex items-center gap-1.5 font-medium">
                <Clock className="h-4 w-4 text-emerald-700" />
                <span>Doorstep Drop by 7:00 AM</span>
              </div>

              <div className="flex items-center gap-1.5 font-medium">
                <ShieldCheck className="h-4 w-4 text-emerald-700" />
                <span>0% Synthetic Chemicals</span>
              </div>
            </div>

          </div>

          {/* Right Hero Visual Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xl shadow-emerald-950/10">
              
              {/* Header inside card */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-800 font-bold text-sm">
                    M
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 leading-tight">Morning Drop</h3>
                    <p className="text-[11px] text-emerald-700 font-medium flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 animate-ping inline-block" />
                      Scheduled for 6:30 AM
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                  Daily Plan
                </span>
              </div>

              {/* Sample Basket Items */}
              <div className="py-4 space-y-3">
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🥛</span>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">Farm Pure A2 Desi Cow Milk</h4>
                      <p className="text-[11px] text-slate-500">1 Litre • Glass Bottle</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-800">₹65</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🥬</span>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">Fresh Organic Palak & Methi</h4>
                      <p className="text-[11px] text-slate-500">500g • Picked 4 AM</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-800">₹40</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🍅</span>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">Heirloom Country Tomatoes</h4>
                      <p className="text-[11px] text-slate-500">1 Kg • Sweet & Juicy</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-800">₹48</span>
                </div>
              </div>

              {/* Order Confirmation Footer */}
              <div className="p-3.5 rounded-xl bg-gradient-to-r from-emerald-800 to-emerald-700 text-white flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                  <span className="font-semibold">Subscribed: 30-Day Cycle</span>
                </div>
                <span className="font-bold">Total: ₹1,500</span>
              </div>

              {/* Floating verified badge */}
              <div className="absolute -bottom-4 -left-4 bg-white border border-slate-200 px-3.5 py-2 rounded-2xl shadow-lg flex items-center gap-2 text-xs font-bold text-slate-800">
                <Truck className="h-4 w-4 text-emerald-700" />
                <span>Zero Delivery Charges</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
