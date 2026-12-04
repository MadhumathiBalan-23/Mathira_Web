import Image from "next/image";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle: string;
  pillGradient?: string;
}

export default function PageBanner({
  eyebrow,
  title,
  highlight,
  subtitle,
  pillGradient = "from-[#174F32] via-[#27834A] to-teal-500",
}: PageBannerProps) {
  return (
    <section className="relative isolate py-10 lg:py-12 overflow-hidden border-b border-emerald-200/70">
      {/* Soft Organic Dawn Farm Backdrop */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <Image
          src="/images/farm-dawn-bg.jpg"
          alt=""
          fill
          priority
          className="object-cover object-center opacity-[0.22]"
        />
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-emerald-50/88 via-[#FAF9F6]/82 to-amber-50/88" />
      </div>

      {/* Subtle Ambient Color Glows */}
      <div className="absolute -top-16 -left-16 w-72 h-72 bg-emerald-300/20 rounded-full blur-3xl z-[1] pointer-events-none" />
      <div className="absolute -bottom-16 -right-16 w-72 h-72 bg-amber-300/20 rounded-full blur-3xl z-[1] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span
          className={`inline-block px-3.5 py-1 rounded-full bg-gradient-to-r ${pillGradient} text-white text-xs font-semibold uppercase tracking-wider mb-3 shadow-xs`}
        >
          {eyebrow}
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-stone-900 mb-3">
          {title}{" "}
          <span className="bg-gradient-to-r from-[#174F32] via-[#27834A] to-[#D97706] bg-clip-text text-transparent">
            {highlight}
          </span>
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-stone-700 max-w-2xl mx-auto">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
