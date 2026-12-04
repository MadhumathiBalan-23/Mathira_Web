import PageBanner from "@/components/page-banner";
import Categories from "@/components/categories";
import ProductShowcase3D from "@/components/three/ProductShowcase3D";
import DownloadSection from "@/components/download-section";

export const metadata = {
  title: "Categories | Mathira Organic Farming",
  description:
    "Explore Dairy & Pure Ghee, Fresh Vegetables, Fresh Fruits, Groceries & Grains, Organic Oils, and Dry Fruits & Snacks.",
};

export default function CategoriesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAF9F6] text-stone-900">
      <PageBanner
        eyebrow="Farm-Fresh Catalog"
        title="Pure Organic Staples,"
        highlight="Delivered Daily."
        subtitle="Explore our 6 farm-fresh categories—from A2 desi cow milk in glass bottles to dawn-picked vegetables, fruits, grains, and wood-pressed oils."
        pillGradient="from-amber-500 via-orange-500 to-rose-500"
      />
      <Categories />
      <ProductShowcase3D />
      <DownloadSection />
    </div>
  );
}
