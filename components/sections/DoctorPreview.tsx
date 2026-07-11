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
    <section className="py-16 sm:py-20 bg-gradient-to-br from-[#EAF7F4] to-[#EAF4FA]" aria-labelledby="doctor-preview-heading">
      <div className="container-clinic">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image side */}
          <div className="relative">
            <div className="aspect-square max-w-sm mx-auto lg:mx-0 bg-white rounded-3xl shadow-xl border border-[#DDEAE8] overflow-hidden flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#3C8D8B] to-[#246967] flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <span className="text-3xl font-800 text-white" style={{ fontFamily: "var(--font-jakarta)" }}>AM</span>
                </div>
                <p className="font-700 text-[#203234] text-lg" style={{ fontFamily: "var(--font-jakarta)" }}>{CLINIC.doctor.name}</p>
                <p className="text-sm text-[#5E7072] mt-1">{CLINIC.doctor.title}</p>
                <p className="text-xs text-[#3C8D8B] font-500 mt-1">{CLINIC.doctor.qualifications}</p>
                <p className="text-xs text-[#8fa5a8] mt-3 italic">[Portrait image placeholder — see README]</p>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#F2EEFA] rounded-full opacity-60 blur-2xl" aria-hidden="true" />
          </div>

          {/* Content side */}
          <div>
            <SectionHeading
              badge="Meet the Doctor"
              title={`About ${CLINIC.doctor.name}`}
              align="left"
            />
            <p className="mt-5 text-base text-[#5E7072] leading-relaxed">
              Dr. Aarav Mehta provides thoughtful, evidence-based neurological care for children while ensuring that parents fully understand every step of the evaluation and treatment process. With over 15 years of clinical experience, he brings both expertise and compassion to every consultation.
            </p>
            <p className="mt-4 text-base text-[#5E7072] leading-relaxed">
              His approach combines careful clinical assessment with clear, parent-friendly communication — creating a partnership between the medical team and the family that supports the child's best possible outcomes.
            </p>

            <div className="mt-8 space-y-4">
              {values.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex items-start gap-4 p-4 bg-white rounded-xl border border-[#DDEAE8]">
                  <div className="w-9 h-9 bg-[#EAF7F4] rounded-lg flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-[#3C8D8B]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-700 text-[#203234]" style={{ fontFamily: "var(--font-jakarta)" }}>{title}</p>
                    <p className="text-xs text-[#5E7072] mt-0.5 leading-relaxed">{description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#3C8D8B] text-white rounded-xl text-sm font-600 hover:bg-[#246967] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C8D8B] focus-visible:ring-offset-2"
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
