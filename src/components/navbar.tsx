"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Categories", href: "/categories" },
  { name: "Subscriptions", href: "/subscriptions" },
  { name: "How It Works", href: "/how-it-works" },
  { name: "Reviews", href: "/reviews" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActivePath = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full h-16 bg-white/95 backdrop-blur-md border-b border-stone-200/80 shadow-2xs">
      {/* Top Colorful Organic Accent Line */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#14532D] via-[#16A34A] via-[#0EA5E9] to-[#F59E0B]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-3">
        {/* Left: Brand Logo */}
        <Link
          href="/"
          className="shrink-0 flex items-center gap-2.5 group whitespace-nowrap"
        >
          <div className="w-9 h-9 shrink-0 rounded-xl bg-gradient-to-br from-emerald-500 via-teal-500 to-amber-400 p-[1.5px] shadow-xs">
            <div className="w-full h-full rounded-[10px] bg-white flex items-center justify-center p-0.5 overflow-hidden">
              <Image
                src="/logo.png"
                alt="Mathira Organic"
                width={32}
                height={32}
                className="w-full h-full object-contain"
              />
            </div>
          </div>
          <div className="flex flex-col text-left">
            <span className="leading-tight whitespace-nowrap font-bold text-base sm:text-lg tracking-tight text-stone-900">
              Mathira
              <span className="bg-gradient-to-r from-[#16A34A] to-[#0D9488] bg-clip-text text-transparent">
                Organic
              </span>
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-700/80 -mt-0.5 whitespace-nowrap">
              Farm To Table
            </span>
          </div>
        </Link>

        {/* Center: Single-Line Page Links */}
        <nav className="hidden lg:flex items-center justify-center gap-1 bg-gradient-to-r from-emerald-50/60 via-[#FAF9F6] to-amber-50/60 border border-stone-200/80 px-1.5 py-1 rounded-full">
          {NAV_LINKS.map((link) => {
            const active = isActivePath(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`whitespace-nowrap shrink-0 px-3.5 py-1.5 text-sm font-medium rounded-full transition-all ${
                  active
                    ? "bg-[#174F32] text-white font-semibold shadow-xs"
                    : "text-stone-600 hover:text-[#174F32] hover:bg-white/80"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Right: CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            href="https://play.google.com/store/apps/details?id=com.mathira.organicfarming"
            className="whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-[#14532D] via-[#15803D] to-[#16A34A] hover:brightness-110 text-white px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-xs"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Get App</span>
            <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
          </Link>

          <button
            onClick={() => setIsOpen((prev) => !prev)}
            className="lg:hidden text-stone-700 hover:text-[#14532D] p-2 rounded-xl bg-stone-100/80 hover:bg-emerald-50 border border-stone-200/70 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Dropdown */}
      {isOpen && (
        <div className="lg:hidden border-b border-stone-200 bg-white/98 backdrop-blur-md px-4 sm:px-6 py-4 space-y-2 shadow-lg">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {NAV_LINKS.map((link) => {
              const active = isActivePath(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`whitespace-nowrap block text-sm font-semibold px-3.5 py-2.5 rounded-xl transition-colors ${
                    active
                      ? "bg-emerald-50 text-[#14532D] border border-emerald-200/70"
                      : "text-stone-700 hover:text-[#14532D] hover:bg-emerald-50/70"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
          <div className="pt-1">
            <Link
              href="https://play.google.com/store/apps/details?id=com.mathira.organicfarming"
              onClick={() => setIsOpen(false)}
              className="whitespace-nowrap flex items-center justify-center gap-2 w-full bg-gradient-to-r from-[#14532D] via-[#15803D] to-[#16A34A] text-white px-5 py-3 rounded-xl text-sm font-semibold shadow-xs"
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
