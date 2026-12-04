import type { Metadata } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

const fontDmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const fontOutfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mathira-web.vercel.app"),
  title: {
    default:
      "Mathira Organic Farming | Best Organic Farming & Fresh A2 Milk in Tamil Nadu",
    template: "%s | Mathira Organic Farming",
  },
  description:
    "Mathira Organic Farming is one of the best organic farming platforms in Tamil Nadu, delivering 100% certified chemical-free vegetables, seasonal fruits, pure A2 desi cow milk in glass bottles, wood-pressed oils, and millets before 7:00 AM.",
  keywords: [
    "best organic farming",
    "best organic farming in Tamil Nadu",
    "best organic farming in India",
    "best organic farming app",
    "best organic farm fresh vegetables",
    "Mathira Organic Farming",
    "Mathira Organic",
    "Mathira farming",
    "organic farming Tamil Nadu",
    "organic vegetables delivery Tamil Nadu",
    "chemical free vegetables online",
    "fresh organic vegetables Chennai",
    "organic vegetables Coimbatore",
    "organic farming Salem",
    "A2 desi cow milk delivery",
    "Gir cow A2 milk glass bottle",
    "morning milk subscription app",
    "wood pressed oil Tamil Nadu",
    "marachekku oil online",
    "farm fresh organic produce",
    "country eggs and millets online",
    "raw forest honey",
    "farm to table organic delivery",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Mathira Organic Farming | Best Organic Farming & Fresh A2 Dairy in Tamil Nadu",
    description:
      "Discover the best organic farming produce—100% chemical-free vegetables, fruits, A2 desi cow milk, and wood-pressed oils delivered every morning before 7:00 AM.",
    url: "https://mathira-web.vercel.app",
    siteName: "Mathira Organic Farming",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Mathira Organic Farming | Best Organic Farming & Fresh A2 Dairy",
    description:
      "100% certified chemical-free vegetables, fruits, A2 desi cow milk, and wood-pressed oils from the best organic farms in Tamil Nadu.",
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
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness"],
      name: "Mathira Organic Farming",
      alternateName: ["Mathira Organic", "Best Organic Farming Tamil Nadu"],
      url: "https://mathira-web.vercel.app",
      logo: "https://mathira-web.vercel.app/logo.png",
      email: "support@mathiraorganic.com",
      telephone: "+91-98765-43210",
      areaServed: ["Chennai", "Coimbatore", "Salem", "Madurai", "Tamil Nadu", "India"],
      priceRange: "₹₹",
      knowsAbout: [
        "Best Organic Farming",
        "Chemical-Free Vegetables",
        "A2 Desi Cow Milk",
        "Wood-Pressed Marachekku Oils",
        "Natural Farm-to-Home Delivery",
      ],
      description:
        "Best organic farming platform in Tamil Nadu delivering 100% certified chemical-free vegetables, fruits, A2 desi cow milk, wood-pressed oils, and millets every morning before 7:00 AM.",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "10000",
      },
    },
    {
      "@type": "WebSite",
      name: "Mathira Organic Farming",
      url: "https://mathira-web.vercel.app",
    },
    {
      "@type": "MobileApplication",
      name: "Mathira Organic Farming",
      operatingSystem: "ANDROID",
      applicationCategory: "ShoppingApplication",
      installUrl:
        "https://play.google.com/store/apps/details?id=com.mathira.organicfarming",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fontDmSans.variable} ${fontOutfit.variable} scroll-smooth overflow-x-clip`}>
      <body className="min-h-screen flex flex-col bg-[#FAF9F6] text-stone-900 antialiased font-sans overflow-x-clip">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScrollProvider>
          <Navbar />
          <main className="flex-1 pt-16 overflow-x-clip">{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
