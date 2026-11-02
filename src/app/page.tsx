import Hero from "@/components/hero";
import Features from "@/components/features";
import Categories from "@/components/categories";
import HowItWorks from "@/components/how-it-works";
import Testimonials from "@/components/testimonials";
import DownloadSection from "@/components/download-section";

export const metadata = {
  title: "Mathira Organic Farming | Farm-Fresh Organic Produce & Dairy",
  description:
    "Fresh organic vegetables, fruits, A2 milk & groceries from local certified farmers. Download our mobile app for morning home delivery.",
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAF9F5] text-slate-900">
      <Hero />
      <Features />
      <Categories />
      <HowItWorks />
      <Testimonials />
      <DownloadSection />
    </div>
  );
}
