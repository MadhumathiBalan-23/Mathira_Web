import PageBanner from "@/components/page-banner";
import AboutFarm from "@/components/about-farm";
import TrustStrip from "@/components/trust-strip";
import Features from "@/components/features";
import DownloadSection from "@/components/download-section";

export const metadata = {
  title: "About Us | Mathira Organic Farming",
  description:
    "Learn about Mathira Organic Farming — our local Tamil Nadu organic farmers, natural cultivation practices, and dawn-to-doorstep harvest philosophy.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAF9F6] text-stone-900">
      <PageBanner
        eyebrow="About Mathira Organic"
        title="Rooted in Nature,"
        highlight="Grown for Your Family."
        subtitle="Discover how our partnered Tamil Nadu organic farms cultivate chemical-free produce and pure A2 dairy harvested fresh at dawn."
        pillGradient="from-emerald-600 to-teal-500"
      />
      <TrustStrip />
      <AboutFarm />
      <Features />
      <DownloadSection />
    </div>
  );
}
