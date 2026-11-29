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
    default: "Dr. Sandeep Kumar Sahu – Endocrinologist & Diabetes Doctor in Cuttack",
    template: "%s | Dr. Sandeep Kumar Sahu – Endocrinologist"
  },
  description: "DM Endocrinologist, diabetes doctor and thyroid specialist in Cuttack. SCB-trained Dr. Sandeep Kumar Sahu treats diabetes, thyroid, PCOS & obesity at SAI SHREE POLYCLINIC, Mangalabag.",
  keywords: ["Endocrinologist in Cuttack", "Best diabetes doctor in Cuttack", "Diabetes specialist Cuttack", "Thyroid specialist Cuttack", "Thyroid doctor Cuttack", "Endocrinologist SCB Medical College", "Hormone specialist Odisha", "PCOS treatment Cuttack", "Dr Sandeep Kumar Sahu", "Dr Sandeep Sahu endocrinologist"],
  authors: [{ name: "Dr. Sandeep Kumar Sahu" }],
  creator: "SAI SHREE POLYCLINIC",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Dr. Sandeep Kumar Sahu",
    title: "Dr. Sandeep Kumar Sahu – Endocrinologist & Diabetes Doctor in Cuttack",
    description: "DM Endocrinologist (SCB-trained) for diabetes, thyroid, PCOS & hormonal disorders in Mangalabag, Cuttack, Odisha.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Sandeep Kumar Sahu – Endocrinologist & Diabetes Doctor in Cuttack",
    description: "DM Endocrinologist (SCB-trained) for diabetes, thyroid, PCOS & hormonal disorders in Mangalabag, Cuttack, Odisha.",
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
        <meta name="google-site-verification" content="S1FP5u0Aa7hpdANRyn25tOQmz7hK3HdAP1C_ngl82Mw" />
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
