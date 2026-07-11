import Link from "next/link";
import { ArrowRight, Award, Heart, BookOpen } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CLINIC } from "@/lib/constants";

const values = [
  { icon: Heart, title: "Child-First Approach", description: "Every consultation is designed to make the child feel safe and comfortable." },
  { icon: BookOpen, title: "Evidence-Based Care", description: "Treatment recommendations are grounded in current clinical evidence and research." },
  { icon: Award, title: "Clear Communication", description: "Families receive clear, jargon-free explanations of every finding and recommendation." },
];

export function DoctorPreview() {
  return (
    <section className="py-16 sm:py-20 bg-[#FFFDF9] border-b border-[#DCE8E7]" aria-labelledby="doctor-preview-heading">
      <div className="container-clinic">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image side */}
          <div className="relative">
            {/* Soft backdrop glow behind card */}
            <div className="absolute inset-0 m-auto w-64 h-64 rounded-full hero-glow-teal opacity-40 blur-3xl pointer-events-none" aria-hidden="true" />
            
            <div className="aspect-square max-w-sm mx-auto lg:mx-0 glass-premium rounded-3xl border border-[#DCE8E7] overflow-hidden flex items-center justify-center relative z-10">
              <div className="text-center p-8 bg-gradient-to-br from-white/40 via-transparent to-white/10 w-full h-full flex flex-col justify-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#146C6E] to-[#0F595B] flex items-center justify-center mx-auto mb-4 shadow-lg border border-white/20">
                  <span className="text-3xl font-800 text-white" style={{ fontFamily: "var(--font-jakarta)" }}>AM</span>
                </div>
                <p className="font-700 text-[#163334] text-lg" style={{ fontFamily: "var(--font-jakarta)" }}>{CLINIC.doctor.name}</p>
                <p className="text-sm text-[#4F6465] mt-1">{CLINIC.doctor.title}</p>
                <p className="text-xs text-[#146C6E] font-600 mt-1">{CLINIC.doctor.qualifications}</p>
                <p className="text-xs text-[#7A8D8E] mt-3 italic">[Portrait image placeholder — see README]</p>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#EEE9FF] rounded-full opacity-50 blur-2xl pointer-events-none" aria-hidden="true" />
          </div>

          {/* Content side */}
          <div>
            <SectionHeading
              badge="Meet the Doctor"
              title={`About ${CLINIC.doctor.name}`}
              align="left"
            />
            <p className="mt-5 text-base text-[#4F6465] leading-relaxed">
              Dr. Aarav Mehta provides thoughtful, evidence-based neurological care for children while ensuring that parents fully understand every step of the evaluation and treatment process. With over 15 years of clinical experience, he brings both expertise and compassion to every consultation.
            </p>
            <p className="mt-4 text-base text-[#4F6465] leading-relaxed">
              His approach combines careful clinical assessment with clear, parent-friendly communication — creating a partnership between the medical team and the family that supports the child&apos;s best possible outcomes.
            </p>

            <div className="mt-8 space-y-4">
              {values.map(({ icon: Icon, title, description }, index) => {
                const colors = [
                  { bg: "bg-[#FFF5F0]", text: "text-[#F47C6C]" }, // Heart
                  { bg: "bg-[#DDF3F1]", text: "text-[#146C6E]" }, // BookOpen
                  { bg: "bg-[#EAF3FF]", text: "text-[#4A7BD0]" }, // Award
                ][index] || { bg: "bg-[#DDF3F1]", text: "text-[#146C6E]" };

                return (
                  <div key={title} className="flex items-start gap-4 p-4 bg-white rounded-xl border border-[#DCE8E7] hover:border-[#146C6E]/30 transition-all duration-200 shadow-sm">
                    <div className={`w-9 h-9 ${colors.bg} rounded-lg flex items-center justify-center shrink-0`}>
                      <Icon className={`w-4 h-4 ${colors.text}`} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-700 text-[#163334]" style={{ fontFamily: "var(--font-jakarta)" }}>{title}</p>
                      <p className="text-xs text-[#4F6465] mt-0.5 leading-relaxed">{description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#146C6E] text-white rounded-xl text-sm font-600 hover:bg-[#0F595B] hover:translate-y-[-1px] active:translate-y-[0px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] focus-visible:ring-offset-2 shadow-md hover:shadow-lg"
              >
                Meet Dr. Mehta
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
