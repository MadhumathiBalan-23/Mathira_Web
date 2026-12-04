import Link from "next/link";
import { ArrowLeft, ShieldCheck, Mail, Phone, MapPin } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | Mathira Organic Farming",
  description:
    "Privacy policy for Mathira Organic Farming mobile app and website. Learn how we collect, use, and protect your personal information.",
};

const POLICY_SECTIONS = [
  {
    num: "01",
    title: "Introduction",
    body: 'Welcome to Mathira Organic Farming ("we," "us," or "our"). This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application and website. By using our services, you agree to the practices described in this policy.',
  },
  {
    num: "02",
    title: "Information We Collect",
    bullets: [
      {
        label: "Personal Information",
        text: "Name, phone number, email address, and delivery address when you register or place an order.",
      },
      {
        label: "Device Information",
        text: "Device ID, operating system, app version, and device metadata for account security and OTP verification.",
      },
      {
        label: "Location Information",
        text: "GPS location (with your permission) to match nearby certified organic farms and calculate accurate delivery routes.",
      },
      {
        label: "Order & Subscription Data",
        text: "Products ordered, 30-day subscription schedules, skipped/paused dates, payment status, and order history.",
      },
      {
        label: "Usage & Diagnostics",
        text: "App usage patterns and crash logs to improve performance and reliability.",
      },
    ],
  },
  {
    num: "03",
    title: "How We Use Your Information",
    bullets: [
      { label: "Fulfillment", text: "To harvest, pack, and deliver your morning orders and recurring subscriptions before 7:00 AM." },
      { label: "Updates", text: "To send real-time order status, dispatch alerts, and delivery notifications." },
      { label: "Security", text: "To authenticate your account via phone OTP and protect against unauthorized access." },
      { label: "Serviceability", text: "To connect you with nearby local organic farmers and delivery partners." },
      { label: "Improvements", text: "To enhance app speed, catalog availability, and customer support." },
    ],
  },
  {
    num: "04",
    title: "Data Sharing & Disclosure",
    body: "We never sell your personal information. We only share necessary details with:",
    bullets: [
      { label: "Delivery Partners", text: "Name, address, and contact number strictly to complete your doorstep delivery." },
      { label: "Payment Processors", text: "Encrypted transaction details for secure payment processing." },
      { label: "Partnered Organic Farms", text: "Order quantities needed for dawn harvest preparation." },
      { label: "Legal Authorities", text: "When required by applicable Indian law or valid legal process." },
    ],
  },
  {
    num: "05",
    title: "Data Security",
    body: "We use industry-standard encryption and secure token storage to protect your account and personal details. While we follow strict safeguards, no method of internet transmission is 100% immune to risk.",
  },
  {
    num: "06",
    title: "Your Rights",
    bullets: [
      { label: "Access & Update", text: "View or update your profile, delivery address, and subscription preferences anytime in the app." },
      { label: "Device Control", text: "Revoke trusted devices or sign out from all sessions." },
      { label: "Communication Opt-Out", text: "Opt out of promotional notifications at any time." },
      { label: "Data Deletion", text: "Request account and personal data deletion by contacting our support team." },
    ],
  },
  {
    num: "07",
    title: "Cookies & Local Storage",
    body: "Our website uses minimal local storage and essential cookies to ensure smooth navigation and performance. You may disable cookies in your browser settings at any time.",
  },
  {
    num: "08",
    title: "Children's Privacy",
    body: "Our services are not directed to children under 13, and we do not knowingly collect personal information from children. If you believe a child has provided personal data, please contact us immediately.",
  },
  {
    num: "09",
    title: "Changes to This Policy",
    body: 'We may update this Privacy Policy periodically. Any updates will be reflected on this page and in the mobile app with a revised "Last updated" date.',
  },
];

export default function PrivacyPolicy() {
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
              <ShieldCheck className="h-3.5 w-3.5 text-[#16A34A]" />
              <span>Legal &amp; Data Protection</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 mb-2">
              Privacy Policy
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
            {POLICY_SECTIONS.map((sec) => (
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
                    {sec.bullets.map((b) => (
                      <li
                        key={b.label}
                        className="text-sm sm:text-base leading-relaxed text-stone-600 flex items-start gap-2.5"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A] mt-2.5 shrink-0" />
                        <span>
                          <strong className="font-semibold text-stone-900">
                            {b.label}:
                          </strong>{" "}
                          {b.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <section className="pt-6 border-t border-stone-200/80">
              <h2 className="text-lg sm:text-xl font-bold text-stone-900 flex items-center gap-2.5 mb-3">
                <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-green-50 text-[#14532D] border border-green-200/70">
                  10
                </span>
                <span>Contact Us</span>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-stone-600 mb-4">
                If you have any questions about this Privacy Policy or your data rights, reach out to us:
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
