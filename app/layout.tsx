import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StickyCTA from "@/components/layout/StickyCTA";
import Analytics from "@/components/analytics/Analytics";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL, siteSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    default: "Dr. Sandeep Kumar Sahu – Endocrinologist in Cuttack | SAI SHREE POLYCLINIC",
    template: "%s | Dr. Sandeep Kumar Sahu – Endocrinologist"
  },
  description: "Expert Endocrinologist in Cuttack specializing in Diabetes, Thyroid Disorders, PCOS, Obesity & Hormonal conditions. Book an appointment at SAI SHREE POLYCLINIC.",
  keywords: ["Endocrinologist in Cuttack", "Diabetes specialist Cuttack", "Thyroid doctor Cuttack", "Hormone specialist Odisha", "PCOS treatment Cuttack", "Dr Sadeep Sahu"],
  authors: [{ name: "Dr. Sandeep Kumar Sahu" }],
  creator: "SAI SHREE POLYCLINIC",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Dr. Sandeep Kumar Sahu",
    title: "Dr. Sandeep Kumar Sahu – Endocrinologist in Cuttack",
    description: "Expert care for Diabetes, Thyroid, PCOS & all Hormonal Disorders in Cuttack, Odisha.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Sandeep Kumar Sahu – Endocrinologist in Cuttack",
    description: "Expert care for Diabetes, Thyroid, PCOS & all Hormonal Disorders in Cuttack, Odisha.",
  },
  icons: {
    icon: [
      { url: "/logo.svg", type: "image/svg+xml" },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="h2mpatjYzqpE0JlsU7JJQelPqQgVz7TkMWw17nQSV54" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <JsonLd data={siteSchema()} />
      </head>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <StickyCTA />
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
