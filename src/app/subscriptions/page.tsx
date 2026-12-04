import PageBanner from "@/components/page-banner";
import SubscriptionPlans from "@/components/subscription-plans";
import DownloadSection from "@/components/download-section";

export const metadata = {
  title: "30-Day Subscriptions | Mathira Organic Farming",
  description:
    "Flexible Daily, Alternate Days, Weekly, and Monthly organic produce and A2 milk subscriptions with 1-tap pause and skip controls.",
};

export default function SubscriptionsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAF9F6] text-stone-900">
      <PageBanner
        eyebrow="Smart Morning Subscriptions"
        title="Flexible 30-Day Plans"
        highlight="Built Around You."
        subtitle="Choose Daily, Alternate Days, Weekly, or Monthly deliveries with 1-tap pause, date skip, and custom morning delivery slots."
        pillGradient="from-violet-600 via-indigo-600 to-sky-500"
      />
      <SubscriptionPlans />
      <DownloadSection />
    </div>
  );
}
