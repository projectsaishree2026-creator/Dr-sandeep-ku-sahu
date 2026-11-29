import { doctor } from "@/data/doctor";
import { services } from "@/data/services";

/**
 * Canonical origin. Must match the domain the host actually serves
 * (Vercel redirects the apex domain to www), otherwise every canonical,
 * sitemap and OG URL points at a redirect.
 */
export const SITE_URL = "https://www.drsandeepkumarsahu.com";

export const absoluteUrl = (path = "/") =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

const PRACTICE_ID = `${SITE_URL}/#practice`;
const DOCTOR_ID = `${SITE_URL}/#doctor`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: doctor.addressParts.street,
  addressLocality: doctor.addressParts.locality,
  addressRegion: doctor.addressParts.region,
  postalCode: doctor.addressParts.postalCode,
  addressCountry: doctor.addressParts.country,
};

/** Site-wide graph: the practice (local business), the doctor (person) and the website. */
export function siteSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Physician",
        "@id": PRACTICE_ID,
        name: `${doctor.name} – Endocrinologist`,
        alternateName: doctor.clinicName,
        url: SITE_URL,
        image: absoluteUrl("/images/home-hero.webp"),
        logo: absoluteUrl("/logo.svg"),
        description:
          "DM Endocrinologist, diabetes specialist and thyroid specialist in Cuttack, Odisha (trained at S.C.B Medical College). Treats diabetes, thyroid disorders, PCOS/PCOD, obesity, growth and metabolic disorders.",
        telephone: doctor.phone.replace(/\s+/g, ""),
        email: doctor.email,
        address: postalAddress,
        hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          `${doctor.clinicName}, ${doctor.address}`
        )}`,
        areaServed: [
          { "@type": "City", name: "Cuttack" },
          { "@type": "City", name: "Bhubaneswar" },
          { "@type": "State", name: "Odisha" },
        ],
        medicalSpecialty: "https://schema.org/Endocrine",
        isAcceptingNewPatients: true,
        openingHoursSpecification: doctor.openingHours.map((h) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: h.opens,
          closes: h.closes,
        })),
        availableService: services.map((s) => ({
          "@type": "MedicalTherapy",
          name: s.title,
          url: absoluteUrl(`/services/${s.slug}`),
        })),
        employee: { "@id": DOCTOR_ID },
      },
      {
        "@type": "Person",
        "@id": DOCTOR_ID,
        name: doctor.name,
        jobTitle: ["Endocrinologist", "Diabetologist", "Thyroid Specialist"],
        alternateName: doctor.alternateNames,
        honorificPrefix: "Dr.",
        description: doctor.bio,
        honorificSuffix: doctor.qualifications,
        url: absoluteUrl("/about"),
        image: absoluteUrl("/images/about-doctor.webp"),
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: doctor.institution,
        },
        knowsAbout: doctor.expertise,
        worksFor: { "@id": PRACTICE_ID },
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: doctor.name,
        inLanguage: "en-IN",
        publisher: { "@id": PRACTICE_ID },
      },
    ],
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function medicalPageSchema(opts: {
  path: string;
  title: string;
  description: string;
  condition: string;
  symptoms?: string[];
  treatments?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    url: absoluteUrl(opts.path),
    name: opts.title,
    description: opts.description,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    reviewedBy: { "@id": DOCTOR_ID },
    about: {
      "@type": "MedicalCondition",
      name: opts.condition,
      ...(opts.symptoms?.length && {
        signOrSymptom: opts.symptoms.map((name) => ({
          "@type": "MedicalSignOrSymptom",
          name,
        })),
      }),
      ...(opts.treatments?.length && {
        possibleTreatment: opts.treatments.map((name) => ({
          "@type": "MedicalTherapy",
          name,
        })),
      }),
    },
  };
}

export function articleSchema(opts: {
  path: string;
  title: string;
  description: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: absoluteUrl(opts.path),
    headline: opts.title,
    description: opts.description,
    ...(opts.image && { image: absoluteUrl(opts.image) }),
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    inLanguage: "en-IN",
    author: { "@id": DOCTOR_ID },
    publisher: { "@id": PRACTICE_ID },
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}
