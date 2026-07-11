import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { CLINIC, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy | Little Minds Pediatric Neurology Centre",
  description: "Privacy policy for the Little Minds Pediatric Neurology Centre website. This is a fictional portfolio project.",
  alternates: { canonical: `${SITE.url}/privacy-policy` },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        badge="Legal"
        title="Privacy Policy"
        subtitle="How this website handles information."
        breadcrumbs={[{ label: "Privacy Policy" }]}
        variant="default"
      />
      <section className="py-14 bg-[#FFFDF9] border-b border-[#DCE8E7]">
        <div className="container-clinic max-w-3xl">
          <div className="bg-[#FFF2C9] border border-[#146C6E]/20 rounded-xl p-4 mb-8">
            <p className="text-sm text-[#4F6465]">
              <strong className="text-[#146C6E]">Portfolio Project Notice:</strong> This is a fictional website created for demonstration purposes only. No real patient data is collected or processed. The privacy policy below is a sample template and must be reviewed by a legal professional before use in any real-world context.
            </p>
          </div>

          <div className="prose-clinic">
            <p>Last updated: [Demo Date]</p>

            <h2>1. About This Website</h2>
            <p>
              {CLINIC.name} (&quot;the Clinic&quot;, &quot;we&quot;, &quot;our&quot;) is committed to protecting your privacy. This privacy policy explains what information we collect through this website and how it is used. This website is a fictional portfolio project and does not process real patient information.
            </p>

            <h2>2. Information We Collect</h2>
            <p>When you use the contact or appointment form on this website, the information you provide (such as your name, email address, and phone number) may be collected. In the live demo version, this information is not stored or transmitted to any third party.</p>

            <h2>3. Use of Information</h2>
            <p>In a real clinical setting, contact and appointment information would be used solely to respond to your enquiry or to arrange your appointment. Medical information would be treated as confidential and handled in accordance with applicable data protection laws.</p>

            <h2>4. Cookies</h2>
            <p>This website uses essential cookies required for basic functionality. No tracking or advertising cookies are used in the demo version of this website.</p>

            <h2>5. Third-Party Services</h2>
            <p>Before real-world deployment, this website may be connected to third-party services such as email providers, appointment management systems, or analytics platforms. Each service has its own privacy policy.</p>

            <h2>6. Data Security</h2>
            <p>We implement reasonable technical measures to protect any information submitted through this website. However, no internet transmission is 100% secure.</p>

            <h2>7. Your Rights</h2>
            <p>You have the right to request access to, correction of, or deletion of any personal information we hold about you. To make such a request, contact us at {CLINIC.contact.email}.</p>

            <h2>8. Contact</h2>
            <p>For questions about this privacy policy, contact us at {CLINIC.contact.email} or {CLINIC.contact.phone}.</p>

            <h2>9. Changes to This Policy</h2>
            <p>This policy may be updated from time to time. The most recent version will always be available on this page.</p>
          </div>
        </div>
      </section>
    </>
  );
}
