"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-stone-800 bg-[#0F172A] text-stone-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white p-0.5 flex items-center justify-center overflow-hidden shrink-0">
                <Image
                  src="/logo.png"
                  alt="Mathira Organic"
                  width={28}
                  height={28}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-lg font-bold text-[#F8FAFC] tracking-tight">
                Mathira<span className="text-[#16A34A]">Organic</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-stone-400 max-w-xs">
              Connecting you with certified organic farmers for fresh, 100%
              chemical-free produce delivered to your doorstep.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#F8FAFC] font-semibold mb-4 text-xs uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-stone-400">
              <li>
                <Link href="/" className="hover:text-[#16A34A] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#features" className="hover:text-[#16A34A] transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-[#16A34A] transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/#testimonials" className="hover:text-[#16A34A] transition-colors">
                  Reviews
                </Link>
              </li>
              <li>
                <Link href="/#download" className="hover:text-[#16A34A] transition-colors">
                  Download App
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-[#F8FAFC] font-semibold mb-4 text-xs uppercase tracking-wider">
              Legal
            </h4>
            <ul className="space-y-2.5 text-sm text-stone-400">
              <li>
                <Link href="/privacy-policy" className="hover:text-[#16A34A] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#16A34A] transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#F8FAFC] font-semibold mb-4 text-xs uppercase tracking-wider">
              Get In Touch
            </h4>
            <ul className="space-y-3 text-sm text-stone-400">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-[#16A34A] shrink-0 mt-0.5" />
                <span className="break-all">support@mathiraorganic.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#16A34A] shrink-0 mt-0.5" />
                <span className="break-words">+91 98765 43210</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#16A34A] shrink-0 mt-0.5" />
                <span className="break-words">Tamil Nadu, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-5 mt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-stone-400">
          <p>© {new Date().getFullYear()} Mathira Organic Farming. All rights reserved.</p>
          <p>100% Certified Organic • Harvested at Dawn</p>
        </div>
      </div>
    </footer>
  );
}
