import Link from "next/link";
import { Phone, CalendarCheck } from "lucide-react";
import { CLINIC } from "@/lib/constants";

export function FinalCTA() {
  return (
    <section
      className="py-16 sm:py-20 bg-gradient-to-br from-[#3C8D8B] to-[#246967]"
      aria-labelledby="final-cta-heading"
    >
      <div className="container-clinic text-center">
        <p className="text-sm font-600 text-white/70 uppercase tracking-widest mb-4">
          We&apos;re here to help
        </p>
        <h2
          className="text-3xl sm:text-4xl font-800 text-white mb-4 leading-tight max-w-2xl mx-auto"
          id="final-cta-heading"
          style={{ fontFamily: "var(--font-jakarta)" }}
        >
          Have concerns about your child&apos;s development or neurological health?
        </h2>
        <p className="text-base sm:text-lg text-white/75 max-w-xl mx-auto mb-8 leading-relaxed">
          You do not need to have all the answers before requesting a consultation. Share your concerns with our team, and we will guide you through the next steps.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/appointment"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-[#3C8D8B] rounded-xl font-700 text-sm sm:text-base hover:bg-[#EAF7F4] transition-colors shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#3C8D8B]"
          >
            <CalendarCheck className="w-5 h-5" aria-hidden="true" />
            Request Appointment
          </Link>
          <a
            href={CLINIC.contact.phoneHref}
            className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-white/40 text-white rounded-xl font-700 text-sm sm:text-base hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#3C8D8B]"
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
            Call the Clinic
          </a>
        </div>
      </div>
    </section>
  );
}
