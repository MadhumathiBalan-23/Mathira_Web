import Link from "next/link";
import { ArrowLeft, FileText, Mail, Phone, MapPin } from "lucide-react";

export const metadata = {
  title: "Terms of Service | Mathira Organic Farming",
  description:
    "Terms of Service for Mathira Organic Farming mobile application and website.",
};

const TERMS_SECTIONS = [
  {
    num: "01",
    title: "Acceptance of Terms",
    body: "By accessing or using the Mathira Organic Farming mobile application or website, you agree to be bound by these Terms of Service and our Privacy Policy.",
  },
  {
    num: "02",
    title: "Organic Produce & Availability",
    bullets: [
      "All vegetables, fruits, A2 dairy, wood-pressed oils, and grains are harvested fresh from certified organic partner farms and are subject to seasonal availability.",
      "Because our produce is 100% chemical-free and naturally ripened, minor variations in size, shape, and color are natural signs of authenticity.",
    ],
  },
  {
    num: "03",
    title: "30-Day Subscriptions, Pausing & Cancellations",
    bullets: [
      "You can configure Daily, Alternate Days, Weekly, or Monthly recurring deliveries on a 30-day cycle directly in the Android app.",
      "Subscriptions can be paused, resumed, or have specific dates skipped before the daily cutoff prior to dawn dispatch.",
      "Cancelled plans stop future scheduled deliveries; any already-dispatched morning order will be completed as scheduled.",
    ],
  },
  {
    num: "04",
    title: "Morning Delivery & Glass Bottle Care",
    bullets: [
      "Standard morning doorstep deliveries arrive before 7:00 AM within serviceable Tamil Nadu zones.",
      "A2 Desi Cow Milk is delivered in sanitized, reusable glass bottles. Customers are requested to rinse and leave empty bottles outside for collection on the next drop.",
    ],
  },
  {
    num: "05",
    title: "Accounts & OTP Security",
    body: "You are responsible for maintaining the confidentiality of your account and phone-based OTP authentication, as well as all orders or subscription changes made under your account.",
  },
  {
    num: "06",
    title: "Pricing & Payments",
    body: "Product prices, subscription discounts, and applicable delivery fees are displayed clearly inside the Mathira Organic app before checkout.",
  },
];

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] py-8 lg:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#14532D] hover:text-[#16A34A] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
        </nav>

        <article className="bg-white rounded-2xl border border-stone-200/80 p-6 sm:p-10 shadow-sm">
          <header className="pb-6 mb-8 border-b border-stone-200/80">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 border border-green-200/70 text-[#14532D] text-xs font-semibold uppercase tracking-wider mb-3">
              <FileText className="h-3.5 w-3.5 text-[#16A34A]" />
              <span>Service Agreement</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 mb-2">
              Terms of Service
            </h1>
            <p className="text-sm text-stone-500">
              Last updated:{" "}
              {new Date().toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </header>

          <div className="space-y-8">
            {TERMS_SECTIONS.map((sec) => (
              <section key={sec.num} className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-stone-900 flex items-center gap-2.5">
                  <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-green-50 text-[#14532D] border border-green-200/70">
                    {sec.num}
                  </span>
                  <span>{sec.title}</span>
                </h2>
                {sec.body && (
                  <p className="text-sm sm:text-base leading-relaxed text-stone-600">
                    {sec.body}
                  </p>
                )}
                {sec.bullets && (
                  <ul className="space-y-2 pt-1">
                    {sec.bullets.map((line, i) => (
                      <li
                        key={i}
                        className="text-sm sm:text-base leading-relaxed text-stone-600 flex items-start gap-2.5"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A] mt-2.5 shrink-0" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <section className="pt-6 border-t border-stone-200/80">
              <h2 className="text-lg sm:text-xl font-bold text-stone-900 flex items-center gap-2.5 mb-3">
                <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-green-50 text-[#14532D] border border-green-200/70">
                  07
                </span>
                <span>Contact Us</span>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-stone-600 mb-4">
                For any questions regarding these Terms of Service or our{" "}
                <Link
                  href="/privacy-policy"
                  className="text-[#14532D] font-semibold underline hover:text-[#16A34A]"
                >
                  Privacy Policy
                </Link>
                , please reach out to us:
              </p>
              <div className="p-5 bg-[#FAF9F6] rounded-xl border border-stone-200/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-stone-700">
                <div className="flex items-start gap-2.5">
                  <Mail className="h-4 w-4 text-[#16A34A] shrink-0 mt-0.5" />
                  <span className="break-all font-medium">support@mathiraorganic.com</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Phone className="h-4 w-4 text-[#16A34A] shrink-0 mt-0.5" />
                  <span className="font-medium">+91 98765 43210</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#16A34A] shrink-0 mt-0.5" />
                  <span className="font-medium">Salem, Tamil Nadu, India</span>
                </div>
              </div>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
