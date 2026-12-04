"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Leaf } from "lucide-react";

const FRESH_PRODUCTS = [
  {
    name: "A2 Desi Cow Milk",
    description: "Pure, fresh and chemical-free",
    imageUrl: "/images/showcase-milk.jpg",
    cardBg: "from-sky-50 via-white to-sky-50/60 border-sky-200/80",
  },
  {
    name: "Fresh Vegetables",
    description: "Naturally grown, rich in nutrition",
    imageUrl: "/images/hero-harvest.jpg",
    cardBg: "from-emerald-50 via-white to-emerald-50/60 border-emerald-200/80",
  },
  {
    name: "Seasonal Fruits",
    description: "Farm fresh and naturally ripened",
    imageUrl:
      "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&q=80&w=600",
    cardBg: "from-amber-50 via-white to-amber-50/60 border-amber-200/80",
  },
  {
    name: "Farm Eggs",
    description: "High-quality, nutritious eggs",
    imageUrl:
      "https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&q=80&w=600",
    cardBg: "from-orange-50 via-white to-orange-50/60 border-orange-200/80",
  },
  {
    name: "Pure Honey",
    description: "Naturally harvested and unprocessed",
    imageUrl:
      "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=600",
    cardBg: "from-rose-50 via-white to-amber-50/60 border-rose-200/80",
  },
];

export default function FreshProductsStrip() {
  return (
    <section className="py-10 lg:py-12 bg-gradient-to-b from-[#FAF9F6] via-emerald-50/40 to-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header with Leaf Accent */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-emerald-100 text-[#27834A] mb-2">
            <Leaf className="h-4 w-4" />
          </div>
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="h-px w-10 bg-emerald-300" />
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900">
              Our Fresh Products
            </h2>
            <span className="h-px w-10 bg-emerald-300" />
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-stone-600">
            Farm-fresh, chemical-free and naturally grown for your healthy lifestyle.
          </p>
        </div>

        {/* 5 Product Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {FRESH_PRODUCTS.map((item) => (
            <Link
              key={item.name}
              href="/categories"
              className={`group rounded-2xl p-3.5 bg-gradient-to-b ${item.cardBg} backdrop-blur-md border ring-1 ring-inset ring-white/60 shadow-[0_6px_24px_-8px_rgba(23,79,50,0.1)] hover:-translate-y-1 hover:shadow-md transition-all duration-200 flex flex-col justify-between text-left`}
            >
              <div>
                <div className="relative h-36 w-full rounded-xl overflow-hidden bg-white border border-stone-200/60 mb-3">
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-base font-bold text-stone-900 mb-1">
                  {item.name}
                </h3>
                <p className="text-xs leading-relaxed text-stone-600 mb-3">
                  {item.description}
                </p>
              </div>

              <div className="flex justify-end">
                <span className="w-7 h-7 rounded-full bg-[#174F32] text-white flex items-center justify-center group-hover:bg-[#27834A] transition-colors">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 bg-[#174F32] hover:bg-[#27834A] text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-colors shadow-xs"
          >
            <span>View All Products</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
