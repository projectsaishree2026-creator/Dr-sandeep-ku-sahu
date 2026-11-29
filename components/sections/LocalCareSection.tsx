import Link from "next/link";
import { ArrowRight, Activity, Zap, GraduationCap, MapPin, ChevronDown } from "lucide-react";
import { doctor } from "@/data/doctor";
import { homeFaqs } from "@/data/index";
import JsonLd from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/seo";

const highlights = [
  {
    icon: Activity,
    title: "Diabetes Doctor in Cuttack",
    text: "Type 1, Type 2 and gestational diabetes — HbA1c control, insulin start and adjustment, diet planning, CGM and complication screening.",
    href: "/services/diabetes-management",
    cta: "Diabetes treatment",
  },
  {
    icon: Zap,
    title: "Thyroid Specialist in Cuttack",
    text: "Hypothyroidism, hyperthyroidism, goitre, thyroid nodules and thyroid care in pregnancy, with thyroid function tests and ultrasound.",
    href: "/services/thyroid-disorders",
    cta: "Thyroid treatment",
  },
  {
    icon: GraduationCap,
    title: "SCB-Trained DM Endocrinologist",
    text: "MBBS, MD and DM (Endocrinology) from S.C.B Medical College, Cuttack — super-specialist care for every hormonal and metabolic disorder.",
    href: "/about",
    cta: "About Dr. Sahu",
  },
];

export default function LocalCareSection() {
  return (
    <section className="py-20 lg:py-28 bg-white" aria-labelledby="local-care-heading">
      <JsonLd data={faqSchema(homeFaqs)} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="section-tag mx-auto w-fit">
            <MapPin size={13} />
            Mangalabag, Cuttack
          </div>
          <h2 id="local-care-heading" className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4 font-heading">
            Diabetes, Thyroid &amp; <span className="gradient-text">Hormone Specialist</span> in Cuttack
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            Looking for an endocrinologist in Cuttack? {doctor.name} ({doctor.qualifications}) sees patients from
            Cuttack, Bhubaneswar, Kendrapara, Jagatsinghpur, Jajpur and across Odisha at {doctor.clinicName},{" "}
            {doctor.addressParts.street}.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {highlights.map(({ icon: Icon, title, text, href, cta }) => (
            <Link
              key={title}
              href={href}
              className="card p-7 group hover:-translate-y-1 transition-transform duration-300 flex flex-col"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-primary-50 text-primary-600">
                <Icon size={22} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 font-heading">{title}</h3>
              <p className="text-slate-600 text-[15px] leading-relaxed mb-5 flex-1">{text}</p>
              <span className="inline-flex items-center gap-2 text-primary-600 text-sm font-semibold">
                {cta}
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>

        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-8 font-heading text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {homeFaqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200 bg-slate-50/60 open:bg-white open:shadow-sm transition-colors"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 font-semibold text-slate-800 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-base font-semibold">{faq.question}</h3>
                  <ChevronDown size={18} className="shrink-0 text-slate-400 transition-transform group-open:rotate-180" />
                </summary>
                <p className="px-5 pb-5 -mt-1 text-slate-600 leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
