import type { Metadata } from "next";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { PageHero } from "@/components/ui/PageHero";
import { EmergencyNotice } from "@/components/ui/EmergencyNotice";
import { CLINIC, SITE } from "@/lib/constants";
import { Phone, MessageCircle, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Book an Appointment | Little Minds Pediatric Neurology Centre, New Delhi",
  description: "Request a pediatric neurology consultation with Dr. Aarav Mehta at Little Minds Clinic in New Delhi. In-clinic, follow-up, teleconsultation, and second opinion appointments available.",
  alternates: { canonical: `${SITE.url}/appointment` },
  openGraph: {
    title: "Book an Appointment — Little Minds Pediatric Neurology Centre",
    description: "Request a paediatric neurology consultation with Dr. Aarav Mehta in New Delhi.",
    url: `${SITE.url}/appointment`,
  },
};

export default function AppointmentPage() {
  return (
    <>
      <PageHero
        badge="Book a Consultation"
        title="Request an Appointment"
        subtitle="Complete the form below to submit an appointment request. Our team will contact you within 1–2 business days to confirm availability."
        breadcrumbs={[{ label: "Appointment" }]}
        variant="mint"
      />

      <section className="py-14 sm:py-20 bg-[#FFFDF9] border-b border-[#DCE8E7]">
        <div className="container-clinic">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Sidebar info */}
            <aside className="lg:col-span-1" aria-label="Appointment information">
              <div className="space-y-5">
                {/* Contact options */}
                <div className="bg-white border border-[#DCE8E7] rounded-2xl p-5 shadow-sm">
                  <h2 className="text-sm font-700 text-[#163334] mb-4" style={{ fontFamily: "var(--font-jakarta)" }}>Alternative Contact</h2>
                  <div className="space-y-3">
                    <a
                      href={CLINIC.contact.phoneHref}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#DDF3F1]/40 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E]"
                    >
                      <div className="w-9 h-9 bg-[#DDF3F1] rounded-lg flex items-center justify-center shrink-0">
                        <Phone className="w-4 h-4 text-[#146C6E]" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs text-[#7A8D8E] uppercase tracking-wide">Call Us</p>
                        <p className="text-sm font-600 text-[#163334] group-hover:text-[#146C6E] transition-colors">{CLINIC.contact.phone}</p>
                      </div>
                    </a>
                    <a
                      href={CLINIC.contact.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#DDF3F1]/40 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E]"
                    >
                      <div className="w-9 h-9 bg-[#ECFDF5] rounded-lg flex items-center justify-center shrink-0">
                        <MessageCircle className="w-4 h-4 text-[#3C8C68]" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs text-[#7A8D8E] uppercase tracking-wide">WhatsApp</p>
                        <p className="text-sm font-600 text-[#163334] group-hover:text-[#146C6E] transition-colors">Message Us</p>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="bg-white border border-[#DCE8E7] rounded-2xl p-5 shadow-sm">
                  <h2 className="text-sm font-700 text-[#163334] mb-4 flex items-center gap-2" style={{ fontFamily: "var(--font-jakarta)" }}>
                    <Clock className="w-4 h-4 text-[#146C6E]" aria-hidden="true" />
                    Clinic Hours
                  </h2>
                  <ul className="space-y-2" role="list">
                    {CLINIC.hours.map((h) => (
                      <li key={h.day} className="flex justify-between text-sm">
                        <span className="text-[#4F6465]">{h.day}</span>
                        <span className={`font-600 ${h.time === 'Closed' ? 'text-[#F47C6C]' : 'text-[#163334]'}`}>{h.time}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-[#7A8D8E] mt-3 italic">*Demo clinic timings</p>
                </div>

                {/* Notes */}
                <div className="bg-[#DDF3F1]/30 border border-[#BFD7D5]/40 rounded-2xl p-5 shadow-sm">
                  <h2 className="text-sm font-700 text-[#163334] mb-3" style={{ fontFamily: "var(--font-jakarta)" }}>Before You Submit</h2>
                  <ul className="space-y-2" role="list">
                    {[
                      "Bring all previous medical reports to your appointment",
                      "Video recordings of episodes are very helpful",
                      "A referral letter is helpful but not mandatory",
                      "Confirm slot availability with the clinic after form submission",
                    ].map((note) => (
                      <li key={note} className="flex items-start gap-2 text-xs text-[#4F6465]">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#146C6E] mt-1 shrink-0" aria-hidden="true" />
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>

                <EmergencyNotice variant="card" />
              </div>
            </aside>

            {/* Form */}
            <div className="lg:col-span-2 bg-white border border-[#DCE8E7] rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-700 text-[#163334] mb-6" style={{ fontFamily: "var(--font-jakarta)" }}>Appointment Request Form</h2>
              <AppointmentForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
