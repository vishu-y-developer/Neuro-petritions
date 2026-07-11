import type { Metadata } from "next";
import Link from "next/link";
import { Brain, TrendingUp, Activity, Zap, PersonStanding, RefreshCw, FileSearch, Video, ArrowRight, CheckCircle } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { MedicalDisclaimer } from "@/components/ui/MedicalDisclaimer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { services } from "@/data/services";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Pediatric Neurology Services | Little Minds Clinic, New Delhi",
  description: "Specialist pediatric neurology services including epilepsy care, developmental assessment, headache evaluation, neuromuscular assessment, and teleconsultation in New Delhi.",
  alternates: { canonical: `${SITE.url}/services` },
  openGraph: {
    title: "Pediatric Neurology Services — Little Minds Clinic",
    description: "Comprehensive pediatric neurological evaluation and management for children across New Delhi.",
    url: `${SITE.url}/services`,
  },
};

const iconMap: Record<string, React.ComponentType<{ className?: string; 'aria-hidden'?: 'true' }>> = {
  Brain, TrendingUp, Activity, Zap, PersonStanding, RefreshCw, FileSearch, Video,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        badge="Our Services"
        title="Specialist Pediatric Neurology Services"
        subtitle="Comprehensive neurological evaluation and ongoing care for infants, children, and adolescents across a wide range of clinical concerns."
        breadcrumbs={[{ label: "Services" }]}
        variant="sky"
      />

      {/* Disclaimer */}
      <div className="bg-[#FFFDF9] border-b border-[#DCE8E7] py-4">
        <div className="container-clinic">
          <MedicalDisclaimer text="Information on this page is for general understanding only. Each child's care plan is individual. Please request a consultation for clinical advice specific to your child." />
        </div>
      </div>

      {/* Services List */}
      <section className="py-14 sm:py-20 bg-[#F5FAF9] border-b border-[#DCE8E7]">
        <div className="container-clinic">
          <div className="space-y-12">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon] ?? Brain;

              const cardBgs = [
                "bg-[#FFFDF9] border-[#DCE8E7]",
                "bg-[#F2F7FC]/80 border-[#DCE8E7]",
                "bg-[#FFF5F0]/80 border-[#DCE8E7]",
                "bg-[#EEE9FF]/50 border-[#DCE8E7]",
              ];
              const cardBg = cardBgs[index % cardBgs.length];

              const iconStyles = [
                { bg: "bg-[#DDF3F1]", text: "text-[#146C6E]" },
                { bg: "bg-[#EAF3FF]", text: "text-[#4A7BD0]" },
                { bg: "bg-[#FFF5F0]", text: "text-[#F47C6C]" },
                { bg: "bg-[#EEE9FF]", text: "text-[#146C6E]" },
              ];
              const iconStyle = iconStyles[index % iconStyles.length];

              return (
                <article
                  key={service.id}
                  id={service.slug}
                  className={`border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow ${cardBg}`}
                  aria-labelledby={`service-title-${service.id}`}
                >
                  <div className="p-6 sm:p-8">
                    {/* Header */}
                    <div className="flex items-start gap-4 mb-6">
                      <div className={`w-12 h-12 ${iconStyle.bg} rounded-xl flex items-center justify-center shrink-0`}>
                        <Icon className={`w-6 h-6 ${iconStyle.text}`} aria-hidden="true" />
                      </div>
                      <div>
                        <div className="text-xs font-600 text-[#146C6E] uppercase tracking-wider mb-1">Service 0{index + 1}</div>
                        <h2
                          id={`service-title-${service.id}`}
                          className="text-xl sm:text-2xl font-800 text-[#163334] leading-tight"
                          style={{ fontFamily: "var(--font-jakarta)" }}
                        >
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-base text-[#4F6465] leading-relaxed mb-6">{service.description}</p>

                    <div className="grid sm:grid-cols-3 gap-6">
                      {/* Who it's for */}
                      <div>
                        <h3 className="text-sm font-700 text-[#163334] mb-3 flex items-center gap-2" style={{ fontFamily: "var(--font-jakarta)" }}>
                          <span className="w-5 h-5 rounded-full bg-[#DDF3F1] flex items-center justify-center text-[#146C6E] text-xs">?</span>
                          Who Is This For?
                        </h3>
                        <p className="text-sm text-[#4F6465] leading-relaxed">{service.forWhom}</p>
                      </div>

                      {/* Concerns */}
                      <div>
                        <h3 className="text-sm font-700 text-[#163334] mb-3" style={{ fontFamily: "var(--font-jakarta)" }}>Common Concerns</h3>
                        <ul className="space-y-1.5" role="list">
                          {service.concerns.map((concern) => (
                            <li key={concern} className="flex items-start gap-2 text-sm text-[#4F6465]">
                              <CheckCircle className="w-3.5 h-3.5 text-[#3C8C68] shrink-0 mt-0.5" aria-hidden="true" />
                              {concern}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* What to bring */}
                      <div>
                        <h3 className="text-sm font-700 text-[#163334] mb-3" style={{ fontFamily: "var(--font-jakarta)" }}>What to Bring</h3>
                        <ul className="space-y-1.5" role="list">
                          {service.whatToBring.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-sm text-[#4F6465]">
                              <div className="w-1.5 h-1.5 rounded-full bg-[#146C6E] mt-1.5 shrink-0" aria-hidden="true" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 pt-5 border-t border-[#DCE8E7] flex flex-wrap gap-3 items-center justify-between">
                      <p className="text-xs text-[#7A8D8E]">
                        Evaluation details may vary based on individual clinical assessment.
                      </p>
                      <Link
                        href="/appointment"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#146C6E] text-white rounded-xl text-sm font-600 hover:bg-[#0F595B] hover:translate-y-[-1px] active:translate-y-[0px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] focus-visible:ring-offset-2 shadow-sm hover:shadow-md"
                      >
                        Request This Service
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
