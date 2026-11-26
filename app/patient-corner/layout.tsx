import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/seo";
import { faqs } from "@/data/index";

// The page itself is a client component, so its metadata and FAQ schema live here.
export const metadata: Metadata = {
  title: "Patient Corner: FAQs & Health Guides",
  description:
    "Answers to common questions about diabetes, thyroid, PCOS and hormonal disorders, plus patient guides on HbA1c, blood sugar monitoring, diet and exercise.",
  alternates: { canonical: "/patient-corner" },
};

export default function PatientCornerLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      {children}
    </>
  );
}
