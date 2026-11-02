"use client";

import Link from "next/link";
import { Download, Smartphone, ShieldCheck, Sparkles } from "lucide-react";

export default function DownloadSection() {
  return (
    <section id="download" className="px-6 py-20 md:py-28 bg-[#FAF9F5] border-t border-slate-200/60">
      <div className="mx-auto max-w-7xl">
        <div className="relative rounded-3xl md:rounded-[40px] bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 text-white p-8 sm:p-12 md:p-16 overflow-hidden shadow-2xl">
          
          {/* Subtle Ambient Background Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-emerald-200 text-xs font-semibold backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
              <span>Available for Android Phones</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-white">
              Start Eating Pure & Healthy Today.
            </h2>

            <p className="text-emerald-100 text-base md:text-lg leading-relaxed">
              Download the Mathira Organic Farming app now to subscribe to daily fresh vegetables,
              farm-fresh A2 milk, and organic staples with zero hassle.
            </p>

            {/* Download CTA Button */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                href="https://play.google.com/store/apps/details?id=com.mathira.organicfarming"
                className="inline-flex items-center justify-center gap-3 bg-white hover:bg-emerald-50 text-emerald-950 px-8 py-4 rounded-2xl font-bold text-base shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download className="h-5 w-5 text-emerald-800" />
                <div className="text-left">
                  <span className="block text-[10px] uppercase font-bold text-slate-500 leading-none">
                    Get it on
                  </span>
                  <span className="block text-base font-extrabold leading-tight">
                    Google Play Store
                  </span>
                </div>
              </Link>

              <div className="flex items-center gap-2 text-xs text-emerald-200/90 py-2 sm:py-0">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>Verified Clean & Secure APK / AAB</span>
              </div>
            </div>

            {/* Quick Stats in Banner */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 text-center sm:text-left">
              <div>
                <p className="text-xl sm:text-2xl font-black text-white">100%</p>
                <p className="text-[11px] text-emerald-200 uppercase tracking-wider font-medium">Organic</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-black text-white">&lt; 7:00 AM</p>
                <p className="text-[11px] text-emerald-200 uppercase tracking-wider font-medium">Daily Drop</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-black text-white">4.9 ★</p>
                <p className="text-[11px] text-emerald-200 uppercase tracking-wider font-medium">Customer Rating</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
