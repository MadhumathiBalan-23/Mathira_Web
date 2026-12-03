"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, Sprout, ArrowRight } from "lucide-react";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Features", href: "/#features" },
  { name: "How It Works", href: "/#how-it-works" },
  { name: "Categories", href: "/#categories" },
  { name: "Reviews", href: "/#testimonials" },
  { name: "Privacy Policy", href: "/privacy-policy" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-emerald-950/5 bg-[#FAF9F5]/90 backdrop-blur-md">
      <div className="flex items-center justify-between px-6 py-4 mx-auto max-w-7xl">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-emerald-950 font-extrabold text-xl tracking-tight group"
        >
          <div className="w-10 h-10 rounded-xl bg-white border border-emerald-900/10 flex items-center justify-center p-0.5 shadow-md shadow-emerald-900/10 group-hover:scale-105 transition-transform overflow-hidden">
            <Image
              src="/logo.png"
              alt="Mathira Organic"
              width={36}
              height={36}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="leading-tight">
              Mathira<span className="text-emerald-700">Organic</span>
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-700/80 -mt-0.5">
              Farm To Table
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-white/70 border border-emerald-900/5 px-3 py-1.5 rounded-full shadow-xs">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="px-4 py-1.5 text-sm font-medium text-slate-600 hover:text-emerald-800 hover:bg-emerald-50/70 rounded-full transition-all"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="https://play.google.com/store/apps/details?id=com.mathira.organicfarming"
            className="inline-flex items-center gap-2 bg-emerald-800 hover:bg-emerald-900 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-md shadow-emerald-900/15 hover:shadow-lg hover:shadow-emerald-900/20 hover:-translate-y-0.5"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Get The App</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-slate-700 hover:text-emerald-900 p-2 rounded-xl hover:bg-white transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-200/80 bg-white/95 backdrop-blur-lg px-6 py-5 space-y-3 shadow-xl">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block text-base font-semibold text-slate-700 hover:text-emerald-800 py-1.5 transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-2">
            <Link
              href="https://play.google.com/store/apps/details?id=com.mathira.organicfarming"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 w-full bg-emerald-800 text-white px-5 py-3 rounded-xl text-sm font-semibold shadow-md"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Download Mathira App</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
