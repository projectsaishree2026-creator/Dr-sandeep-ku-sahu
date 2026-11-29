import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import AboutPreview from "@/components/sections/AboutPreview";
import ServicesSection from "@/components/sections/ServicesSection";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import StatsSection from "@/components/sections/StatsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import BlogPreview from "@/components/sections/BlogPreview";
import CTASection from "@/components/sections/CTASection";
import LocalCareSection from "@/components/sections/LocalCareSection";

export const metadata: Metadata = {
  title: { absolute: "Best Endocrinologist & Diabetes Doctor in Cuttack | Dr. Sandeep Kumar Sahu" },
  description: "Dr. Sandeep Kumar Sahu – SCB-trained DM Endocrinologist, diabetes doctor & thyroid specialist in Mangalabag, Cuttack. Mon–Sat. Call +91 7008512773 to book.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <AboutPreview />
      <ServicesSection />
      <LocalCareSection />
      <WhyChooseUs />
      <TestimonialsSection />
      <BlogPreview />
      <CTASection />
    </>
  );
}
