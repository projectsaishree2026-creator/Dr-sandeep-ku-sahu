// data/doctor.ts
export const doctor = {
  name: "Dr. Sandeep Kumar Sahu",
  shortName: "Dr. Sandeep Sahu",
  // Other spellings patients search for (used in schema.org alternateName).
  alternateNames: ["Dr. Sandeep Sahu", "Dr. Sandeep K Sahu", "Dr. Sandip Kumar Sahu", "Sandeep Kumar Sahu"],
  title: "Endocrinologist",
  qualifications: "MBBS, MD, DM (Endocrinology)",
  institution: "S.C.B Medical College, Cuttack",
  tagline: "Early diagnosis and preserving quality of life.",
  bio: "Dr. Sandeep Kumar Sahu is a DM-qualified Endocrinologist and diabetes & thyroid specialist in Cuttack, Odisha. Trained at S.C.B Medical College (MBBS, MD, DM Endocrinology), he consults at SAI SHREE POLYCLINIC, Mangalabag, and treats diabetes, thyroid disorders, PCOS/PCOD, obesity and other hormonal and metabolic diseases.",
  fullBio: [
    "Dr. Sandeep Kumar Sahu completed his MBBS and MD from the prestigious S.C.B Medical College, Cuttack — one of Odisha's premier medical institutions. He then pursued his DM (Doctorate of Medicine) in Endocrinology, gaining specialized expertise in the complex field of hormonal and metabolic disorders.",
    "With years of clinical experience, Dr. Sahu has helped thousands of patients in Cuttack and the surrounding regions manage chronic conditions like diabetes, thyroid disorders, PCOS, obesity, and growth abnormalities. His patient-centered approach combines the latest medical advances with compassionate care.",
    "Dr. Sahu believes that early diagnosis is the cornerstone of effective treatment. He is committed to educating his patients about their conditions and empowering them to lead healthier, fuller lives despite chronic illness."
  ],
  philosophy: "My philosophy is simple: every patient deserves early diagnosis, accurate treatment, and a quality life. I believe in treating the person, not just the disease.",
  expertise: [
    "Endocrinology",
    "Diabetology",
    "Metabolism Disorders",
    "Thyroid Disorders",
    "PCOD / PCOS",
    "Obesity Management",
    "Growth Disorders",
    "Adrenal Disorders",
    "Pituitary Disorders",
    "Bone & Calcium Disorders",
  ],
  clinicName: "SAI SHREE POLYCLINIC",
  address: "Kathagola Rd, near Shreema Hospital, Mangalabag, Cuttack, Odisha 753001",
  // Structured copy of `address` for schema.org markup — keep the two in sync.
  addressParts: {
    street: "Kathagola Rd, near Shreema Hospital, Mangalabag",
    locality: "Cuttack",
    region: "Odisha",
    postalCode: "753001",
    country: "IN",
  },
  // Machine-readable copy of `hours` (Mon–Sat) for schema.org markup.
  openingHours: [
    { opens: "10:00", closes: "14:00" },
    { opens: "17:00", closes: "20:00" },
  ],
  phone: "+91 7008512773",
  email: "drsandeepsahu@saishreehealthcare.com",
  hours: "Mon – Sat: 10:00 AM – 2:00 PM & 5:00 PM – 8:00 PM",
  stats: [
    { label: "Years Experience", value: "10+", icon: "award" },
    { label: "Patients Treated", value: "5000+", icon: "users" },
    { label: "Endocrine Conditions Treated", value: "10+", icon: "trending-up" },
    { label: "Hospital Affiliations", value: "4+", icon: "building" },
  ],
  achievements: [
    { year: "2004", title: "MBBS", institution: "S.C.B Medical College, Cuttack", description: "Completed undergraduate medical education with distinction" },
    { year: "2008", title: "MD (Medicine)", institution: "S.C.B Medical College, Cuttack", description: "Post-graduate specialization in Internal Medicine" },
    { year: "2012", title: "DM (Endocrinology)", institution: "S.C.B Medical College, Cuttack", description: "Super-specialization in Endocrinology and Metabolism" },
    { year: "2013", title: "Practice Established", institution: "SAI SHREE POLYCLINIC, Cuttack", description: "Established private clinic serving patients across Odisha" },
  ],
};
