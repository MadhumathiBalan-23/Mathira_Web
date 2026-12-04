import PageBanner from "@/components/page-banner";
import Testimonials from "@/components/testimonials";
import DownloadSection from "@/components/download-section";

export const metadata = {
  title: "Customer Reviews | Mathira Organic Farming",
  description:
    "Read verified reviews from families across Chennai, Coimbatore, and Bangalore enjoying fresh morning organic deliveries.",
};

export default function ReviewsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAF9F6] text-stone-900">
      <PageBanner
        eyebrow="10,000+ Happy Families"
        title="Trusted by Homes"
        highlight="Across South India."
        subtitle="Real stories from families enjoying daily A2 cow milk, fresh spinach, and chemical-free produce delivered before 7:00 AM."
        pillGradient="from-amber-500 to-orange-500"
      />
      <Testimonials />
      <DownloadSection />
    </div>
  );
}
