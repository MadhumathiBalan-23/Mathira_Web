import Hero from "@/components/hero";
import TrustStrip from "@/components/trust-strip";
import Features from "@/components/features";
import Categories from "@/components/categories";
import ProductShowcase3D from "@/components/three/ProductShowcase3D";
import SubscriptionPlans from "@/components/subscription-plans";
import HowItWorks from "@/components/how-it-works";
import Testimonials from "@/components/testimonials";
import DownloadSection from "@/components/download-section";

export const metadata = {
  title: "Mathira Organic Farming | Organic Vegetables, A2 Milk & Groceries",
  description:
    "Order 100% certified chemical-free organic vegetables, A2 desi cow milk in glass bottles, wood-pressed marachekku oils, and millets. Morning doorstep delivery before 7 AM in Tamil Nadu.",
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAF9F6] text-stone-900">
      <Hero />
      <TrustStrip />
      <Features />
      <Categories />
      <ProductShowcase3D />
      <SubscriptionPlans />
      <HowItWorks />
      <Testimonials />
      <DownloadSection />
    </div>
  );
}
