"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Sprout,
  Milk,
  Apple,
  Droplets,
  Wheat,
  Sun,
} from "lucide-react";

const CATEGORIES = [
  {
    name: "Dairy & Pure Ghee",
    icon: Milk,
    imageUrl: "/images/showcase-milk.jpg",
    description:
      "Pure A2 cow milk, bilona cow ghee, fresh malai paneer, country eggs, and clay pot curd.",
    tag: "Glass Bottles",
    cardBg: "bg-gradient-to-br from-sky-50/90 via-white to-white border-sky-200/80",
    iconBg: "bg-sky-100 text-sky-700",
    tagBg: "bg-sky-50 text-sky-800 border-sky-200",
  },
  {
    name: "Fresh Vegetables",
    icon: Sprout,
    imageUrl: "/images/hero-harvest.jpg",
    description:
      "Vine fresh tomatoes, baby spinach (palak), mountain carrots, green bell peppers, broccoli & potatoes.",
    tag: "Daily Harvest",
    cardBg: "bg-gradient-to-br from-emerald-50/90 via-white to-white border-emerald-200/80",
    iconBg: "bg-emerald-100 text-emerald-700",
    tagBg: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
  {
    name: "Fresh Fruits",
    icon: Apple,
    imageUrl:
      "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&q=80&w=700",
    description:
      "Robusta bananas, Shimla royal apples, ruby pomegranates, organic strawberries, and sweet farm oranges.",
    tag: "Carbide Free",
    cardBg: "bg-gradient-to-br from-rose-50/90 via-white to-white border-rose-200/80",
    iconBg: "bg-rose-100 text-rose-600",
    tagBg: "bg-rose-50 text-rose-800 border-rose-200",
  },
  {
    name: "Groceries & Grains",
    icon: Wheat,
    imageUrl:
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=700",
    description:
      "Basmati brown rice, organic wheat grain, and unpolished traditional farm staples.",
    tag: "Farm Direct",
    cardBg: "bg-gradient-to-br from-amber-50/90 via-white to-white border-amber-200/80",
    iconBg: "bg-amber-100 text-amber-700",
    tagBg: "bg-amber-50 text-amber-800 border-amber-200",
  },
  {
    name: "Organic Oils",
    icon: Droplets,
    imageUrl:
      "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=700",
    description:
      "Cold-pressed groundnut oil and virgin coconut oil extracted traditionally to lock in natural aroma.",
    tag: "Wood-Pressed",
    cardBg: "bg-gradient-to-br from-teal-50/90 via-white to-white border-teal-200/80",
    iconBg: "bg-teal-100 text-teal-700",
    tagBg: "bg-teal-50 text-teal-800 border-teal-200",
  },
  {
    name: "Dry Fruits & Snacks",
    icon: Sun,
    imageUrl:
      "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=700",
    description:
      "Wild forest raw honey, raw California almonds, and wholesome unrefined natural snacks.",
    tag: "100% Unrefined",
    cardBg: "bg-gradient-to-br from-orange-50/90 via-white to-white border-orange-200/80",
    iconBg: "bg-orange-100 text-orange-600",
    tagBg: "bg-orange-50 text-orange-800 border-orange-200",
  },
];

export default function Categories() {
  return (
    <section
      id="categories"
      className="scroll-mt-20 py-8 lg:py-10 bg-[#FAF9F6] border-t border-stone-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-7">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 px-3.5 py-1 rounded-full mb-2.5 shadow-xs">
            Explore Our Catalog
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 mb-2">
            Farm-Fresh Categories Delivered Daily
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-stone-600">
            Customize your weekly or monthly subscription with any combination of our certified organic staples.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.name}
                href="https://play.google.com/store/apps/details?id=com.mathira.organicfarming"
                target="_blank"
                rel="noopener noreferrer"
                className={`h-full ${cat.cardBg} rounded-2xl p-4 sm:p-5 border shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200 flex flex-col justify-between text-left group`}
              >
                <div>
                  {/* Category Photo */}
                  <div className="relative h-40 w-full rounded-xl overflow-hidden bg-white border border-stone-200/70 mb-4">
                    <Image
                      src={cat.imageUrl}
                      alt={cat.name}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/35 via-transparent to-transparent" />
                    <span
                      className={`absolute top-2.5 right-2.5 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border shadow-xs ${cat.tagBg}`}
                    >
                      {cat.tag}
                    </span>
                  </div>

                  {/* Title & Icon */}
                  <div className="flex items-center gap-2.5 mb-2">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${cat.iconBg}`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="text-lg font-semibold text-stone-900">
                      {cat.name}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-stone-600 mb-4">
                    {cat.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-200/70 flex items-center justify-between text-xs font-semibold text-[#14532D] group-hover:text-[#16A34A] transition-colors">
                  <span>Order on Mathira App</span>
                  <ArrowUpRight className="h-4 w-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
