"use client";

import Link from "next/link";
import Image from "next/image";
import { Download, ShieldCheck, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const EASE_ORGANIC = [0.22, 1, 0.36, 1] as const;

export default function DownloadSection() {
  return (
    <section id="download" className="scroll-mt-20 py-8 lg:py-10 bg-[#FAF9F6] border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 1, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: EASE_ORGANIC }}
          className="relative isolate rounded-2xl bg-gradient-to-br from-[#065F46] via-[#0D9488] to-[#B45309] text-white p-6 sm:p-10 lg:p-12 overflow-hidden shadow-lg border border-emerald-700/30"
        >
          {/* Atmospheric Farm Background Image & Glows */}
          <Image
            src="/images/farm-dawn-bg.jpg"
            alt=""
            fill
            className="z-0 object-cover object-center opacity-20 mix-blend-luminosity pointer-events-none"
          />
          <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-green-100 text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-green-300" />
              <span>Available for Android Phones</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Start Eating Pure &amp; Healthy Today.
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-green-100/90">
              Download the Mathira Organic Farming app now to subscribe to daily fresh vegetables,
              farm-fresh A2 milk, and organic staples with zero hassle.
            </p>

            {/* Download CTA Button */}
            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <motion.div whileTap={{ scale: 0.97 }}>
                <Link
                  href="https://play.google.com/store/apps/details?id=com.mathira.organicfarming"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-3 bg-gradient-to-r from-amber-300 via-yellow-200 to-white hover:brightness-105 text-[#14532D] px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base shadow-md transition-all"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download className="h-5 w-5 text-[#14532D] shrink-0" />
                  <div className="text-left">
                    <span className="block text-[10px] uppercase font-semibold tracking-wider text-stone-500 leading-none">
                      Get it on
                    </span>
                    <span className="block text-sm sm:text-base font-bold leading-tight">
                      Google Play Store
                    </span>
                  </div>
                </Link>
              </motion.div>

              <div className="flex items-center gap-2 text-xs text-green-100/90 py-1 sm:py-0">
                <ShieldCheck className="h-4 w-4 text-green-300 shrink-0" />
                <span>Verified Clean &amp; Secure APK / AAB</span>
              </div>
            </div>

            {/* Quick Stats in Banner */}
            <div className="pt-6 border-t border-white/15 grid grid-cols-3 gap-4 text-left">
              <div>
                <p className="text-xl sm:text-2xl font-bold text-white">100%</p>
                <p className="text-xs text-green-100/80 uppercase tracking-wider font-semibold">
                  Organic
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-white">&lt; 7:00 AM</p>
                <p className="text-xs text-green-100/80 uppercase tracking-wider font-semibold">
                  Daily Drop
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-white">4.9 ★</p>
                <p className="text-xs text-green-100/80 uppercase tracking-wider font-semibold">
                  Customer Rating
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
