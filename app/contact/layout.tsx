import type { Metadata } from "next";

// The page itself is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "Book an Appointment in Cuttack – Contact",
  description:
    "Book a consultation with Dr. Sandeep Kumar Sahu, Endocrinologist at SAI SHREE POLYCLINIC, Mangalabag, Cuttack. Call +91 7008512773 or message on WhatsApp. Mon–Sat, 10 AM–2 PM & 5–8 PM.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
