import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { ReassuranceStrip } from "@/components/sections/ReassuranceStrip";
import { WhenToConsult } from "@/components/sections/WhenToConsult";
import { DoctorPreview } from "@/components/sections/DoctorPreview";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { CareProcess } from "@/components/sections/CareProcess";
import { ConditionsSection } from "@/components/sections/ConditionsSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ResourcesPreview } from "@/components/sections/ResourcesPreview";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { EmergencyNotice } from "@/components/ui/EmergencyNotice";
import { CLINIC, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Pediatric Neurologist in New Delhi | Little Minds Clinic",
  description:
    "Compassionate pediatric neurology consultations for seizures, developmental concerns, headaches, movement disorders, and other childhood neurological conditions in New Delhi.",
  openGraph: {
    title: "Pediatric Neurologist in New Delhi | Little Minds Clinic",
    description:
      "Compassionate pediatric neurology consultations for seizures, developmental concerns, headaches, movement disorders, and other childhood neurological conditions in New Delhi.",
    url: SITE.url,
  },
  alternates: {
    canonical: SITE.url,
  },
};

// Structured data for homepage
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalClinic",
      "@id": `${SITE.url}/#clinic`,
      name: CLINIC.name,
      description: SITE.description,
      url: SITE.url,
      telephone: CLINIC.contact.phone,
      email: CLINIC.contact.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "24 Wellness Avenue, Vasant Vihar",
        addressLocality: "New Delhi",
        addressRegion: "Delhi",
        postalCode: CLINIC.contact.pin,
        addressCountry: "IN",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "18:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "09:00",
          closes: "14:00",
        },
      ],
      medicalSpecialty: "Pediatric Neurology",
    },
    {
      "@type": "Physician",
      "@id": `${SITE.url}/#doctor`,
      name: CLINIC.doctor.name,
      description:
        "Consultant Neuropediatrician and Pediatric Neurologist specializing in childhood epilepsy, developmental assessment, and neurological care for children.",
      medicalSpecialty: "Pediatric Neurology",
      worksFor: { "@id": `${SITE.url}/#clinic` },
      hasCredential: CLINIC.doctor.qualifications,
      knowsLanguage: CLINIC.doctor.languages,
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What does a neuropediatrician treat?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A neuropediatrician specialises in diagnosing and managing conditions affecting the brain, spinal cord, muscles, and nerves in children, including epilepsy, developmental delay, headaches, movement disorders, and neuromuscular conditions.",
          },
        },
        {
          "@type": "Question",
          name: "When should my child see a pediatric neurologist?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Consider a neurological evaluation if your child has recurrent seizures, significant developmental delay or regression, frequent headaches, persistent weakness, or any neurological symptom that concerns you or your pediatrician.",
          },
        },
      ],
    },
  ],
};

export default function HomePage() {
  return (
    <>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <HeroSection />
      <ReassuranceStrip />
      <WhenToConsult />
      <DoctorPreview />
      <ServicesPreview />
      <CareProcess />
      <ConditionsSection />
      <WhyChooseUs />
      <TestimonialsSection />
      <ResourcesPreview />
      <FAQSection />
      <FinalCTA />

      {/* Emergency Notice */}
      <section className="py-10 bg-[#FCFDFD] border-t border-[#DDEAE8]" aria-label="Emergency information">
        <div className="container-clinic">
          <EmergencyNotice variant="card" />
        </div>
      </section>
    </>
  );
}
