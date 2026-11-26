import type { Metadata } from "next";
import LegalPage from "@/components/layout/LegalPage";
import { doctor } from "@/data/doctor";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms for using the website of ${doctor.name}, Endocrinologist at ${doctor.clinicName}, Cuttack — including our medical information disclaimer.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      path="/terms"
      updated="26 November 2026"
      intro={`These terms apply to your use of this website, operated by ${doctor.clinicName} for ${doctor.name}. By using the website you agree to them.`}
      sections={[
        {
          heading: "Medical information disclaimer",
          paragraphs: [
            "Content on this website — including articles, patient resources and FAQs — is for general education only. It is not medical advice and does not replace a consultation with a qualified doctor who knows your history. Do not start, stop or change any treatment based on this website alone.",
            "Using this website, sending a message or calling the clinic does not by itself create a doctor–patient relationship. That begins only at a consultation.",
          ],
        },
        {
          heading: "Medical emergencies",
          paragraphs: [
            "This website and our WhatsApp number are not for emergencies. If you have a medical emergency, call 112 or go to the nearest hospital immediately.",
          ],
        },
        {
          heading: "Appointments",
          paragraphs: [
            "Appointment requests made through this website, WhatsApp or phone are subject to availability and are confirmed only when the clinic confirms them. Consultation hours and fees may change; please check with the clinic.",
          ],
        },
        {
          heading: "Treatment outcomes",
          paragraphs: [
            "Every patient is different. Patient experiences described on this website reflect individual cases and are not a promise or guarantee of any particular result.",
          ],
        },
        {
          heading: "Accuracy of information",
          paragraphs: [
            "We try to keep information on this website accurate and up to date, but medical knowledge changes and we make no guarantee that all content is complete or current.",
          ],
        },
        {
          heading: "Intellectual property",
          paragraphs: [
            `The text, images, logo and design of this website belong to ${doctor.clinicName} unless stated otherwise and may not be copied or reused without permission.`,
          ],
        },
        {
          heading: "Third-party services",
          paragraphs: [
            "The website links to third-party services such as WhatsApp and Google Maps. We are not responsible for their content or practices; their own terms apply.",
          ],
        },
        {
          heading: "Limitation of liability",
          paragraphs: [
            "To the extent permitted by law, we are not liable for any loss arising from use of, or reliance on, information on this website.",
          ],
        },
        {
          heading: "Governing law",
          paragraphs: [
            "These terms are governed by the laws of India. Any disputes are subject to the jurisdiction of the courts at Cuttack, Odisha.",
          ],
        },
        {
          heading: "Changes & contact",
          paragraphs: [
            `We may update these terms at any time; the date above shows the latest version. Questions: ${doctor.email} or ${doctor.phone}.`,
          ],
        },
      ]}
    />
  );
}
