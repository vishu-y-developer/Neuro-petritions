import Link from "next/link";
import { Phone, CalendarCheck } from "lucide-react";
import { CLINIC } from "@/lib/constants";

export function FinalCTA() {
  return (
    <section
      className="relative py-16 sm:py-20 bg-gradient-to-br from-[#146C6E] to-[#0F595B] overflow-hidden"
      aria-labelledby="final-cta-heading"
    >
      {/* Decorative organic glow circles */}
      <div className="absolute -top-12 -left-12 w-64 h-64 rounded-full bg-[#FFB59F]/10 blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute -bottom-12 -right-12 w-64 h-64 rounded-full bg-[#DDF3F1]/10 blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="container-clinic text-center relative z-10">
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
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-[#146C6E] rounded-xl font-700 text-sm sm:text-base hover:bg-[#DDF3F1] transition-colors shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#146C6E]"
          >
            <CalendarCheck className="w-5 h-5" aria-hidden="true" />
            Request Appointment
          </Link>
          <a
            href={CLINIC.contact.phoneHref}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#F47C6C] text-white rounded-xl font-700 text-sm sm:text-base hover:bg-[#DE6658] transition-all duration-200 shadow-md hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#146C6E]"
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
            Call the Clinic
          </a>
        </div>
      </div>
    </section>
  );
}
