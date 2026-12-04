import PageBanner from "@/components/page-banner";
import HowItWorks from "@/components/how-it-works";
import DownloadSection from "@/components/download-section";

export const metadata = {
  title: "How It Works | Mathira Organic Farming",
  description:
    "Discover our 5-stage farm-to-home journey: Organic Cultivation, Dawn Harvesting, Quality Checking, Hygienic Packing, and Morning Doorstep Delivery.",
};

export default function HowItWorksPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAF9F6] text-stone-900">
      <PageBanner
        eyebrow="Farm-to-Home Process"
        title="From Dawn Harvest"
        highlight="To Your Doorstep."
        subtitle="See how every order moves from natural organic cultivation to quality checking, hygienic packing, and morning delivery before 7:00 AM."
        pillGradient="from-teal-600 to-emerald-500"
      />
      <HowItWorks />
      <DownloadSection />
    </div>
  );
}
