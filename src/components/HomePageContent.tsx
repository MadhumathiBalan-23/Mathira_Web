import Hero from "@/components/hero";
import MorningBasketPreview from "@/components/morning-basket-preview";
import AboutFarm from "@/components/about-farm";
import FreshProductsStrip from "@/components/fresh-products-strip";
import HowItWorks from "@/components/how-it-works";
import ReviewsAndAppSplit from "@/components/reviews-and-app-split";

export default function HomePageContent() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAF9F6] text-stone-900">
      <Hero />
      <MorningBasketPreview />
      <AboutFarm />
      <FreshProductsStrip />
      <HowItWorks />
      <ReviewsAndAppSplit />
    </div>
  );
}
