"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";

const NAV_LINKS = [
  { name: "Home", href: "/", sectionId: "" },
  { name: "Features", href: "/#features", sectionId: "features" },
  { name: "Categories", href: "/#categories", sectionId: "categories" },
  { name: "Subscriptions", href: "/#subscriptions", sectionId: "subscriptions" },
  { name: "How It Works", href: "/#how-it-works", sectionId: "how-it-works" },
  { name: "Reviews", href: "/#testimonials", sectionId: "testimonials" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState("Home");
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 16);
  });

  useEffect(() => {
    const sectionLinks = NAV_LINKS.filter(
      (l) => l.sectionId && l.sectionId !== "privacy"
    );
    const handleScroll = () => {
      if (window.scrollY < 120) {
        setActiveNav("Home");
        return;
      }
      for (let i = sectionLinks.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionLinks[i].sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            setActiveNav(sectionLinks[i].name);
            return;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const highlighted = hoveredNav ?? activeNav;

  return (
    <motion.header
      initial={{ y: -12 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 w-full h-16 backdrop-blur-md border-b transition-all duration-300 ${
        scrolled
          ? "bg-white/98 border-stone-200 shadow-sm"
          : "bg-white/92 border-stone-200/70"
      }`}
    >
      {/* Top Colorful Organic Accent Line */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#14532D] via-[#16A34A] via-[#0EA5E9] to-[#F59E0B]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-3">
        {/* Left: Brand Logo */}
        <Link
          href="/"
          onClick={() => setActiveNav("Home")}
          className="shrink-0 flex items-center gap-2.5 group whitespace-nowrap"
        >
          <motion.div
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            className="w-9 h-9 shrink-0 rounded-xl bg-gradient-to-br from-emerald-500 via-teal-500 to-amber-400 p-[1.5px] shadow-xs"
          >
            <div className="w-full h-full rounded-[10px] bg-white flex items-center justify-center p-0.5 overflow-hidden">
              <Image
                src="/logo.png"
                alt="Mathira Organic"
                width={32}
                height={32}
                className="w-full h-full object-contain"
              />
            </div>
          </motion.div>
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

        {/* Center: Single-Line Navigation Links (Desktop) */}
        <nav
          onMouseLeave={() => setHoveredNav(null)}
          className="hidden lg:flex items-center justify-center gap-0.5 bg-gradient-to-r from-emerald-50/60 via-[#FAF9F6] to-amber-50/60 border border-stone-200/80 px-1.5 py-1 rounded-full"
        >
          {NAV_LINKS.map((link) => {
            const isActive = highlighted === link.name;
            return (
              <Link
                key={link.name}
                href={link.href}
                onMouseEnter={() => setHoveredNav(link.name)}
                onClick={() => setActiveNav(link.name)}
                className={`relative whitespace-nowrap shrink-0 px-3 xl:px-3.5 py-1.5 text-xs xl:text-sm font-medium rounded-full transition-colors ${
                  isActive
                    ? "text-[#14532D] font-semibold"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-white border border-emerald-200/80 shadow-xs"
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Responsive CTA + Mobile/Tablet Hamburger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}>
            <Link
              href="https://play.google.com/store/apps/details?id=com.mathira.organicfarming"
              className="whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-[#14532D] via-[#15803D] to-[#16A34A] hover:brightness-110 text-white px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-xs shadow-emerald-900/20 group"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Get App</span>
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>

          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => setIsOpen((prev) => !prev)}
            className="lg:hidden text-stone-700 hover:text-[#14532D] p-2 rounded-xl bg-stone-100/80 hover:bg-emerald-50 border border-stone-200/70 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </motion.button>
        </div>
      </div>

      {/* Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: "left" }}
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#14532D] via-[#16A34A] to-[#F59E0B]"
      />

      {/* Animated Mobile / Tablet Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="lg:hidden border-b border-stone-200 bg-white/98 backdrop-blur-md px-4 sm:px-6 py-4 space-y-1.5 shadow-lg"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.03 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => {
                      setActiveNav(link.name);
                      setIsOpen(false);
                    }}
                    className={`whitespace-nowrap block text-sm font-semibold px-3.5 py-2.5 rounded-xl transition-colors ${
                      activeNav === link.name
                        ? "bg-emerald-50 text-[#14532D] border border-emerald-200/70"
                        : "text-stone-700 hover:text-[#14532D] hover:bg-emerald-50/70"
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="pt-2">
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
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
