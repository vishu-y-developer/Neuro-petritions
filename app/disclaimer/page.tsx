import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { CLINIC, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Medical Disclaimer | Little Minds Pediatric Neurology Centre",
  description: "Medical disclaimer for the Little Minds Pediatric Neurology Centre website. Content is for educational purposes only.",
  alternates: { canonical: `${SITE.url}/disclaimer` },
};

export default function DisclaimerPage() {
  return (
    <>
      <PageHero
        badge="Legal"
        title="Medical Disclaimer"
        subtitle="Important information about the nature of content on this website."
        breadcrumbs={[{ label: "Medical Disclaimer" }]}
        variant="peach"
      />
      <section className="py-14 bg-[#FFFDF9] border-b border-[#DCE8E7]">
        <div className="container-clinic max-w-3xl">
          <div className="bg-[#FFF5F0] border border-[#F47C6C]/20 rounded-xl p-4 mb-8">
            <p className="text-sm text-[#4F6465]">
              <strong className="text-[#F47C6C]">Portfolio Project:</strong> This is a fictional website. No real medical services are offered. All content is for demonstration purposes only.
            </p>
          </div>

          <div className="prose-clinic">
            <h2>Not Medical Advice</h2>
            <p>
              The information provided on this website is intended for general educational and informational purposes only. It does not constitute medical advice, diagnosis, treatment, or a substitute for professional medical consultation.
            </p>

            <h2>No Doctor-Patient Relationship</h2>
            <p>
              Viewing this website or submitting information through its contact or appointment forms does not create a doctor-patient relationship. A formal clinical consultation is required before any medical relationship is established.
            </p>

            <h2>Individual Circumstances Vary</h2>
            <p>
              Every child's medical situation is unique. Information that is accurate in general may not apply to your child's specific circumstances. Always consult {CLINIC.doctor.name} or another qualified medical professional before making any health-related decisions.
            </p>

            <h2>No Guarantee of Outcomes</h2>
            <p>
              This website does not make any claims regarding specific treatment outcomes, recovery rates, or clinical results. Neurological conditions in children vary widely, and outcomes depend on many individual factors.
            </p>

            <h2>Emergency Situations</h2>
            <p>
              This website is not intended for medical emergencies. If your child is experiencing a medical emergency, contact emergency services (112) immediately or go to the nearest hospital emergency department. Do not rely on this website in an emergency.
            </p>

            <h2>Accuracy of Information</h2>
            <p>
              While we endeavour to ensure that information on this website is accurate and up to date, medical knowledge evolves rapidly. Information on this website may not reflect the most current clinical evidence. Always confirm important health information with a qualified clinician.
            </p>

            <h2>Portfolio Project Notice</h2>
            <p>
              This website is a fictional portfolio project created for demonstration purposes. {CLINIC.name} and {CLINIC.doctor.name} are fictional entities created for this project. All clinical information, testimonials, statistics, and contact details are sample content.
            </p>

            <h2>Contact</h2>
            <p>
              For questions about this disclaimer, contact us at {CLINIC.contact.email}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
