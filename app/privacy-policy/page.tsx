import type { Metadata } from "next";
import LegalPage from "@/components/layout/LegalPage";
import { doctor } from "@/data/doctor";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${doctor.clinicName} and ${doctor.name} collect, use and protect your personal and health information when you use this website.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy-policy"
      updated="26 November 2026"
      intro={`This Privacy Policy explains how ${doctor.clinicName} ("we", "us"), the practice of ${doctor.name}, collects, uses and protects your information when you visit this website or contact us through it. We treat your personal and health information with the confidentiality expected of a medical practice and in line with applicable Indian law, including the Digital Personal Data Protection Act, 2023.`}
      sections={[
        {
          heading: "Who we are",
          paragraphs: [
            `${doctor.clinicName}, ${doctor.address}. Phone: ${doctor.phone}. Email: ${doctor.email}.`,
          ],
        },
        {
          heading: "Information we collect",
          bullets: [
            "Appointment requests: when you use the contact form, the details you enter (name, phone, email, condition, preferred time and message) are put into a WhatsApp message that you send from your own device. This website does not store the form on its own servers.",
            "Messages and calls: information you share with us by WhatsApp, phone or email.",
            "Usage data: our website uses Google Analytics, which uses cookies to record pages visited, buttons clicked (such as Call or WhatsApp), device and browser type, and approximate location. This data does not identify you by name.",
            "Server logs: our hosting provider (Vercel) automatically records technical data such as IP address and browser type for security and reliability.",
          ],
        },
        {
          heading: "How we use your information",
          bullets: [
            "To respond to your enquiries and schedule appointments.",
            "To provide medical consultation and follow-up care.",
            "To understand how visitors use the website so we can improve it.",
            "To meet legal and regulatory obligations.",
          ],
          paragraphs: ["We do not sell or rent your personal information to anyone."],
        },
        {
          heading: "Health information",
          paragraphs: [
            "Any health information you share with us is kept confidential and used only for your care. Please do not send detailed medical records through the website form; bring them to your consultation or share them directly with the clinic.",
          ],
        },
        {
          heading: "Sharing with third parties",
          paragraphs: [
            "We share information only with service providers needed to run this website and communicate with you — WhatsApp (Meta), Google (Analytics) and Vercel (hosting) — each under their own privacy policies, or where required by law.",
          ],
        },
        {
          heading: "Cookies",
          paragraphs: [
            "Analytics cookies help us measure website usage. You can block or delete cookies in your browser settings; the website will continue to work.",
          ],
        },
        {
          heading: "Data retention",
          paragraphs: [
            "We keep personal information only as long as needed for the purposes above or as required by law, including medical record-keeping requirements.",
          ],
        },
        {
          heading: "Your rights",
          paragraphs: [
            `You may ask to access, correct or delete your personal information, or withdraw your consent, by contacting us at ${doctor.email} or ${doctor.phone}. We will respond within a reasonable time.`,
          ],
        },
        {
          heading: "Children",
          paragraphs: [
            "Information about patients under 18 should be provided by a parent or legal guardian.",
          ],
        },
        {
          heading: "Changes to this policy",
          paragraphs: [
            "We may update this policy from time to time. The \"Last updated\" date above shows when it last changed.",
          ],
        },
        {
          heading: "Contact & grievances",
          paragraphs: [
            `For questions or complaints about your data, contact ${doctor.clinicName}, ${doctor.address}, at ${doctor.email} or ${doctor.phone}.`,
          ],
        },
      ]}
    />
  );
}
