import type { Metadata } from "next";
import { Barlow, Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

// TODO(typography sweep): Playfair Display is still referenced inline by
// pages not yet migrated to the Barlow display face. Remove once the full
// sweep across inner pages is complete.
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "10 Day Kitchens | Kitchen & Bath Remodeling in Lacey & Olympia, WA",
  description:
    "Transform your home with 10 Day Kitchens. Expert kitchen and bathroom remodeling in Lacey, Olympia, Tacoma and surrounding areas — completed in just 10 business days. Get your free consultation today.",
  keywords: "kitchen remodeling, bathroom remodeling, Lacey WA, Olympia WA, 10 day kitchens",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${barlow.variable} ${playfair.variable} h-full`}>
      <body className="min-h-full antialiased bg-[#F7FAF5] text-[#111111]">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
