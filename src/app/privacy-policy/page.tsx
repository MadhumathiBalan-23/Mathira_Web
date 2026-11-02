import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Mathira Organic Farming",
  description:
    "Privacy policy for Mathira Organic Farming mobile app. Learn how we collect, use, and protect your personal information.",
};

export default function PrivacyPolicy() {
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
              Privacy Policy
            </h1>
            <p className="text-organic-slate-600">
              Last updated: {new Date().toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </header>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-organic-slate-900 mb-3 flex items-center gap-2">
              <span className="text-organic-green-600">1.</span> Introduction
            </h2>
            <p className="text-organic-slate-600 leading-relaxed">
              Welcome to Mathira Organic Farming ("we," "us," or "our"). This Privacy Policy explains
              how we collect, use, disclose, and safeguard your information when you use our mobile
              application and website. By using our app, you agree to the collection and use of
              information in accordance with this policy.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-organic-slate-900 mb-3 flex items-center gap-2">
              <span className="text-organic-green-600">2.</span> Information We Collect
            </h2>
            <ul className="list-disc list-inside text-organic-slate-600 leading-relaxed space-y-3">
              <li>
                <strong>Personal Information:</strong> Name, phone number, email address, and
                delivery address when you register or place an order.
              </li>
              <li>
                <strong>Device Information:</strong> Device ID, operating system, app version, and
                device metadata for security and trust purposes.
              </li>
              <li>
                <strong>Location Information:</strong> GPS location (with your permission) to find
                nearby vendors and calculate delivery charges.
              </li>
              <li>
                <strong>Order Information:</strong> Products ordered, payment details, delivery
                status, and order history.
              </li>
              <li>
                <strong>Usage Data:</strong> App usage patterns, feature interactions, and crash
                logs to improve our service.
              </li>
            </ul>
          </section>
          <section className="mb-8">
            <h2 className="text-xl font-bold text-organic-slate-900 mb-3 flex items-center gap-2">
              <span className="text-organic-green-600">3.</span> How We Use Your Information
            </h2>
            <ul className="list-disc list-inside text-organic-slate-600 leading-relaxed space-y-3">
              <li>To process and deliver your orders</li>
              <li>To communicate order status and delivery updates</li>
              <li>To authenticate and secure your account</li>
              <li>To provide location-based services (nearby vendors, delivery zones)</li>
              <li>To improve our app and customer experience</li>
              <li>To send promotional offers (with your consent)</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-organic-slate-900 mb-3 flex items-center gap-2">
              <span className="text-organic-green-600">4.</span> Data Sharing &amp; Disclosure
            </h2>
            <p className="text-organic-slate-600 leading-relaxed">
              We do not sell your personal information. We may share information with:
            </p>
            <ul className="list-disc list-inside text-organic-slate-600 leading-relaxed space-y-3 mt-3">
              <li>Delivery partners to fulfill your orders</li>
              <li>Payment processors for secure transactions</li>
              <li>Vendors from whom you purchase products</li>
              <li>Legal authorities when required by law</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-organic-slate-900 mb-3 flex items-center gap-2">
              <span className="text-organic-green-600">5.</span> Data Security
            </h2>
            <p className="text-organic-slate-600 leading-relaxed">
              We use industry-standard encryption and secure storage to protect your data. Access
              tokens and credentials are stored in secure storage. However, no method of
              transmission over the internet is 100% secure.
            </p>
          </section>
          <section className="mb-8">
            <h2 className="text-xl font-bold text-organic-slate-900 mb-3 flex items-center gap-2">
              <span className="text-organic-green-600">6.</span> Your Rights
            </h2>
            <ul className="list-disc list-inside text-organic-slate-600 leading-relaxed space-y-3">
              <li>Access, update, or delete your personal information</li>
              <li>Revoke device trust and log out from all devices</li>
              <li>Opt out of marketing communications</li>
              <li>Request a copy of your data in portable format</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-organic-slate-900 mb-3 flex items-center gap-2">
              <span className="text-organic-green-600">7.</span> Cookies &amp; Tracking
            </h2>
            <p className="text-organic-slate-600 leading-relaxed">
              Our website may use cookies to improve your browsing experience. You can disable
              cookies through your browser settings. Some site features may not function properly
              without cookies.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-organic-slate-900 mb-3 flex items-center gap-2">
              <span className="text-organic-green-600">8.</span> Children's Privacy
            </h2>
            <p className="text-organic-slate-600 leading-relaxed">
              Our services are not directed to children under 13. We do not knowingly collect
              personal information from children. If you believe we have collected such
              information, please contact us immediately.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-organic-slate-900 mb-3 flex items-center gap-2">
              <span className="text-organic-green-600">9.</span> Changes to This Policy
            </h2>
            <p className="text-organic-slate-600 leading-relaxed">
              We may update this Privacy Policy from time to time. We will notify you of any
              changes by posting the new policy in the app and updating the "Last updated" date.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-organic-slate-900 mb-3 flex items-center gap-2">
              <span className="text-organic-green-600">10.</span> Contact Us
            </h2>
            <p className="text-organic-slate-600 leading-relaxed">
              If you have any questions about this Privacy Policy, please contact us at:
            </p>
            <div className="mt-4 p-4 bg-organic-cream rounded-xl border border-slate-100">
              <p className="text-organic-slate-900 font-medium">Email: support@mathiraorganic.com</p>
              <p className="text-organic-slate-900 font-medium">Phone: +91 98765 43210</p>
              <p className="text-organic-slate-900 font-medium">
                Address: Salem, Tamil Nadu, India
              </p>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
