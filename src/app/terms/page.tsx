import Link from "next/link";

export const metadata = {
  title: "Terms of Service | Mathira Organic Farming",
  description:
    "Terms of Service for Mathira Organic Farming mobile application and website.",
};

export default function TermsOfService() {
  return (
    <div className="flex flex-col min-h-screen bg-organic-cream">
      <div className="px-6 py-12 mx-auto max-w-3xl">
        <nav className="mb-8">
          <Link
            href="/"
            className="text-organic-green-600 hover:text-organic-green-800 text-sm font-medium flex items-center gap-2 transition-colors"
          >
            <span className="text-xs">&#8592;</span> Back to Home
          </Link>
        </nav>

        <article className="bg-white rounded-2xl border border-slate-100 p-8 md:p-12 shadow-sm">
          <header className="mb-10">
            <h1 className="text-3xl font-bold text-organic-slate-900 mb-4">
              Terms of Service
            </h1>
            <p className="text-organic-slate-600">
              Last updated:{" "}
              {new Date().toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </header>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-organic-slate-900 mb-3 flex items-center gap-2">
              <span className="text-organic-green-600">1.</span> Acceptance of Terms
            </h2>
            <p className="text-organic-slate-600 leading-relaxed">
              By accessing or using the Mathira Organic Farming mobile application or website, you
              agree to be bound by these Terms of Service and our{" "}
              <Link href="/privacy-policy" className="text-emerald-700 underline hover:text-emerald-900">
                Privacy Policy
              </Link>
              .
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-organic-slate-900 mb-3 flex items-center gap-2">
              <span className="text-organic-green-600">2.</span> Orders & Subscriptions
            </h2>
            <ul className="list-disc list-inside text-organic-slate-600 leading-relaxed space-y-2">
              <li>All produce and dairy items are subject to seasonal and farm availability.</li>
              <li>
                Recurring subscriptions can be paused, skipped, or cancelled from the app prior to
                scheduled dispatch.
              </li>
              <li>
                Delivery charges and minimum order values depend on vendor distance and serviceability
                in your area.
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-organic-slate-900 mb-3 flex items-center gap-2">
              <span className="text-organic-green-600">3.</span> Accounts & Security
            </h2>
            <p className="text-organic-slate-600 leading-relaxed">
              You are responsible for maintaining the confidentiality of your account and phone-based
              OTP authentication, as well as all activities that occur under your account.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-organic-slate-900 mb-3 flex items-center gap-2">
              <span className="text-organic-green-600">4.</span> Contact Us
            </h2>
            <p className="text-organic-slate-600 leading-relaxed">
              For questions regarding these Terms of Service, please contact us at{" "}
              <span className="font-semibold text-slate-800">support@mathiraorganic.com</span>.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
