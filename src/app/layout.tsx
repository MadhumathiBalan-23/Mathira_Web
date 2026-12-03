import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mathira-web.vercel.app"),
  title: {
    default: "Mathira Organic Farming | Farm-Fresh Organic Produce & A2 Dairy",
    template: "%s | Mathira Organic Farming",
  },
  description:
    "Mathira Organic Farming delivers 100% certified chemical-free vegetables, seasonal fruits, pure A2 desi cow milk, and wood-pressed oils with morning doorstep delivery across Tamil Nadu.",
  keywords: [
    "Mathira farming",
    "Mathira Organic Farming",
    "Mathira Organic",
    "organic vegetables Tamil Nadu",
    "A2 desi cow milk delivery",
    "farm fresh organic produce",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Mathira Organic Farming | Farm-Fresh Organic Produce & A2 Dairy",
    description:
      "Mathira Organic Farming delivers 100% certified chemical-free vegetables, fruits, A2 desi cow milk, and wood-pressed oils every morning in Tamil Nadu.",
    url: "https://mathira-web.vercel.app",
    siteName: "Mathira Organic Farming",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mathira Organic Farming | Farm-Fresh Organic Produce & A2 Dairy",
    description:
      "100% certified chemical-free vegetables, fruits, A2 desi cow milk, and wood-pressed oils delivered every morning in Tamil Nadu.",
  },
  robots: {
    index: true,
    follow: true,
  },
  // Paste your Google Search Console verification code below when ready
  verification: {
    google: "",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  name: "Mathira Organic Farming",
  url: "https://mathira-web.vercel.app",
  email: "support@mathiraorganic.com",
  areaServed: "Tamil Nadu, India",
  description:
    "100% certified chemical-free vegetables, fruits, A2 desi cow milk, and wood-pressed oils delivered every morning in Tamil Nadu.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fontSans.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col bg-[#FAF9F5] text-slate-900 antialiased font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
