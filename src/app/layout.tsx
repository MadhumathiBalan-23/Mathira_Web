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
  title: "Mathira Organic Farming | Farm-Fresh Organic Produce & Dairy",
  description:
    "Fresh certified organic vegetables, pure A2 desi milk, fruits, and cold-pressed groceries delivered daily before 7 AM from local certified farmers.",
  keywords: [
    "organic farming", "organic vegetables", "fresh fruits",
    "A2 milk", "Mathira Organic", "farm fresh delivery", "healthy organic grocery"
  ],
  openGraph: {
    title: "Mathira Organic Farming | Fresh Organic Produce & Dairy",
    description: "Farm-fresh certified organic produce delivered straight to your doorstep every morning.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fontSans.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col bg-[#FAF9F5] text-slate-900 antialiased font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
