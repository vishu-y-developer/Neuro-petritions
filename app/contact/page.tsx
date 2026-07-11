import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageCircle, AlertTriangle } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { CLINIC, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us | Little Minds Pediatric Neurology Centre, New Delhi",
  description: "Contact Little Minds Pediatric Neurology Centre in New Delhi. Call, WhatsApp, or send a message to the clinic team.",
  alternates: { canonical: `${SITE.url}/contact` },
  openGraph: {
    title: "Contact — Little Minds Pediatric Neurology Centre",
    description: "Get in touch with the Little Minds clinic team in New Delhi.",
    url: `${SITE.url}/contact`,
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        badge="Get in Touch"
        title="Contact the Clinic"
        subtitle="Reach out to our team by phone, WhatsApp, or through the contact form below. We aim to respond within 1–2 business days."
        breadcrumbs={[{ label: "Contact" }]}
        variant="sky"
      />

      <section className="py-14 sm:py-20 bg-[#FFFDF9] border-b border-[#DCE8E7]">
        <div className="container-clinic">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Contact info sidebar */}
            <aside className="lg:col-span-1" aria-label="Clinic contact details">
              <div className="space-y-4">
                <div className="bg-white border border-[#DCE8E7] rounded-2xl p-6 shadow-sm">
                  <h2 className="text-sm font-700 text-[#163334] uppercase tracking-wider mb-4">{CLINIC.shortName}</h2>
                  <ul className="space-y-4" role="list">
                    <li>
                      <a
                        href={CLINIC.contact.phoneHref}
                        className="flex gap-3 hover:text-[#146C6E] transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] rounded"
                        aria-label={`Call: ${CLINIC.contact.phone}`}
                      >
                        <div className="w-9 h-9 bg-[#DDF3F1] rounded-lg flex items-center justify-center shrink-0">
                          <Phone className="w-4 h-4 text-[#146C6E]" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-xs text-[#7A8D8E] uppercase tracking-wide">Phone</p>
                          <p className="text-sm font-600 text-[#163334] group-hover:text-[#146C6E] transition-colors">{CLINIC.contact.phone}</p>
                        </div>
                      </a>
                    </li>
                    <li>
                      <a
                        href={CLINIC.contact.emailHref}
                        className="flex gap-3 hover:text-[#146C6E] transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] rounded"
                      >
                        <div className="w-9 h-9 bg-[#DDF3F1] rounded-lg flex items-center justify-center shrink-0">
                          <Mail className="w-4 h-4 text-[#146C6E]" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-xs text-[#7A8D8E] uppercase tracking-wide">Email</p>
                          <p className="text-sm font-600 text-[#163334] group-hover:text-[#146C6E] transition-colors break-all">{CLINIC.contact.email}</p>
                        </div>
                      </a>
                    </li>
                    <li>
                      <div className="flex gap-3">
                        <div className="w-9 h-9 bg-[#DDF3F1] rounded-lg flex items-center justify-center shrink-0">
                          <MapPin className="w-4 h-4 text-[#146C6E]" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-xs text-[#7A8D8E] uppercase tracking-wide">Address</p>
                          <p className="text-sm text-[#163334] leading-relaxed">{CLINIC.contact.address}</p>
                          <p className="text-xs text-[#7A8D8E] mt-1 italic">*Demo address</p>
                        </div>
                      </div>
                    </li>
                    <li>
                      <a
                        href={CLINIC.contact.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex gap-3 hover:text-[#146C6E] transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] rounded"
                      >
                        <div className="w-9 h-9 bg-[#ECFDF5] rounded-lg flex items-center justify-center shrink-0">
                          <MessageCircle className="w-4 h-4 text-[#3C8C68]" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-xs text-[#7A8D8E] uppercase tracking-wide">WhatsApp</p>
                          <p className="text-sm font-600 text-[#163334] group-hover:text-[#146C6E] transition-colors">Send us a message</p>
                        </div>
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Hours */}
                <div className="bg-white border border-[#DCE8E7] rounded-2xl p-6 shadow-sm">
                  <h2 className="text-sm font-700 text-[#163334] mb-4 flex items-center gap-2">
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

                {/* Emergency */}
                <div className="bg-[#FFF5F0] border border-[#F47C6C]/20 rounded-2xl p-5 shadow-sm">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-[#F47C6C] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="text-sm font-700 text-[#163334] mb-1">Emergency?</h3>
                      <p className="text-xs text-[#4F6465] leading-relaxed">
                        Do not use this form for emergencies. Call <strong className="text-[#F47C6C] font-700">112</strong> or go to the nearest hospital emergency department immediately.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            {/* Contact form + map */}
            <div className="lg:col-span-2 space-y-8">
              {/* Map placeholder */}
              <div className="bg-gradient-to-br from-[#FFF5F0] via-[#FFFDF9] to-[#EAF3FF] border border-[#DCE8E7] rounded-2xl h-48 sm:h-64 flex items-center justify-center shadow-sm">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-[#146C6E] mx-auto mb-2" aria-hidden="true" />
                  <p className="text-sm font-700 text-[#163334]">Google Maps Embed</p>
                  <p className="text-xs text-[#4F6465] mt-1">{CLINIC.contact.address}</p>
                  <p className="text-xs text-[#7A8D8E] mt-1 italic">Connect a real Google Maps embed before deployment</p>
                </div>
              </div>

              {/* Directions */}
              <div className="bg-white border border-[#DCE8E7] rounded-2xl p-5 shadow-sm">
                <h2 className="text-sm font-700 text-[#163334] mb-3" style={{ fontFamily: "var(--font-jakarta)" }}>Getting Here</h2>
                <div className="grid sm:grid-cols-2 gap-4 text-sm text-[#4F6465]">
                  <div>
                    <p className="font-600 text-[#163334] mb-1">By Metro</p>
                    <p className="text-xs leading-relaxed">Take the Yellow Line to [Demo Station] and exit from Gate [X]. The clinic is a 5-minute walk from the exit.</p>
                  </div>
                  <div>
                    <p className="font-600 text-[#163334] mb-1">By Road</p>
                    <p className="text-xs leading-relaxed">Located on Wellness Avenue near [Demo Landmark]. Parking available in the building basement. Accessible entrance on the ground floor.</p>
                  </div>
                </div>
              </div>

              {/* Contact form */}
              <div className="bg-white border border-[#DCE8E7] rounded-2xl p-6 shadow-sm">
                <h2 className="text-lg font-700 text-[#163334] mb-5" style={{ fontFamily: "var(--font-jakarta)" }}>Send a Message</h2>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
