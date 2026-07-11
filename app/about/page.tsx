import type { Metadata } from "next";
import { Award, Globe, Heart, BookOpen, Stethoscope, Brain, Microscope, Activity } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { CLINIC, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Dr. Aarav Mehta | Pediatric Neurologist New Delhi",
  description:
    "Learn about Dr. Aarav Mehta, Consultant Neuropediatrician at Little Minds Pediatric Neurology Centre in New Delhi. Evidence-based, compassionate care for children.",
  alternates: { canonical: `${SITE.url}/about` },
  openGraph: {
    title: "About Dr. Aarav Mehta — Pediatric Neurologist New Delhi",
    description: "Compassionate, evidence-based pediatric neurological care from a specialist with 15+ years of experience.",
    url: `${SITE.url}/about`,
  },
};

const qualifications = [
  {
    year: "[Demo Year]",
    degree: "MBBS",
    institution: "Demo Medical University — Sample Portfolio Content",
    description: "Foundational medical training with distinction in clinical practice.",
  },
  {
    year: "[Demo Year]",
    degree: "MD, Pediatrics",
    institution: "Demo Children's Institute — Sample Portfolio Content",
    description: "Postgraduate specialisation in general paediatrics and child health.",
  },
  {
    year: "[Demo Year]",
    degree: "Fellowship, Pediatric Neurology",
    institution: "Demo Academic Neurology Centre — Sample Portfolio Content",
    description: "Advanced fellowship training in paediatric epilepsy, developmental neurology, and neuromuscular conditions.",
  },
  {
    year: "Ongoing",
    degree: "Continued Professional Development",
    institution: "Developmental Neurology, Epilepsy Management, Neuromuscular Disorders",
    description: "Active participation in national and international paediatric neurology continuing education.",
  },
];

const pillars = [
  { icon: Heart, title: "Listen Carefully", description: "Every child and parent is heard fully before any assessment begins. Observations from families are treated as valuable clinical information." },
  { icon: BookOpen, title: "Explain Clearly", description: "All findings, diagnoses, and plans are communicated in plain language — no medical jargon that leaves families more confused than when they arrived." },
  { icon: Stethoscope, title: "Plan Together", description: "The care plan is developed collaboratively. Families are informed partners in every decision affecting their child's health journey." },
];

const areasOfInterest = [
  { icon: Activity, label: "Pediatric Epilepsy" },
  { icon: Brain, label: "Neurodevelopment" },
  { icon: Microscope, label: "Childhood Headaches" },
  { icon: Award, label: "Neuromuscular Conditions" },
  { icon: Globe, label: "Movement Disorders" },
  { icon: Heart, label: "Developmental Follow-Up" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        badge="About the Clinic"
        title={`${CLINIC.doctor.name} — Consultant Neuropediatrician`}
        subtitle="Providing thoughtful, evidence-based neurological care for children while ensuring families understand every step of the journey."
        breadcrumbs={[{ label: "About" }]}
        variant="mint"
      />

      {/* Doctor intro */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container-clinic">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Image */}
            <div className="sticky top-24">
              <div className="aspect-[4/5] bg-gradient-to-br from-[#EAF7F4] via-[#EAF4FA] to-[#F2EEFA] rounded-3xl overflow-hidden border border-[#DDEAE8] shadow-xl flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#3C8D8B] to-[#246967] flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <span className="text-4xl font-800 text-white" style={{ fontFamily: "var(--font-jakarta)" }}>AM</span>
                  </div>
                  <p className="font-700 text-[#203234] text-xl" style={{ fontFamily: "var(--font-jakarta)" }}>{CLINIC.doctor.name}</p>
                  <p className="text-sm text-[#5E7072] mt-1">{CLINIC.doctor.title}</p>
                  <p className="text-xs text-[#3C8D8B] font-500 mt-1">{CLINIC.doctor.qualifications}</p>
                  <div className="mt-4 pt-4 border-t border-[#DDEAE8] space-y-2">
                    <div className="flex items-center justify-center gap-2 text-sm text-[#5E7072]">
                      <Globe className="w-4 h-4 text-[#3C8D8B]" />
                      <span>{CLINIC.doctor.languages.join(" · ")}</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 text-sm text-[#5E7072]">
                      <Award className="w-4 h-4 text-[#3C8D8B]" />
                      <span>{CLINIC.doctor.experience} Years Experience</span>
                    </div>
                  </div>
                  <p className="text-xs text-[#8fa5a8] mt-4 italic">[Portrait image placeholder — see README]</p>
                </div>
              </div>
            </div>

            {/* Biography */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-800 text-[#203234] mb-5" style={{ fontFamily: "var(--font-jakarta)" }}>
                A career shaped by a commitment to children
              </h2>
              <div className="space-y-4 text-[#5E7072] leading-relaxed">
                <p>
                  Dr. Aarav Mehta&apos;s path into paediatric neurology was shaped by a genuine fascination with how the developing brain shapes every aspect of a child&apos;s life. During his medical training, he recognised that neurological conditions in children often had far-reaching effects — on learning, behaviour, relationships, and family life — and that families navigating these conditions needed both clinical expertise and clear, compassionate communication.
                </p>
                <p>
                  Throughout his training and clinical practice, Dr. Mehta has developed a particular commitment to family-centred care. He believes that a parent who understands what is happening with their child is better equipped to support them — both during and between appointments. This philosophy shapes every aspect of how consultations are conducted at Little Minds.
                </p>
                <p>
                  His clinical approach is grounded in current evidence and refined through years of practice. He places a strong emphasis on thorough history-taking and careful clinical examination, recognising that in paediatric neurology, the story families tell is often as informative as any investigation.
                </p>
                <p>
                  Dr. Mehta works alongside a network of paediatric physiotherapists, occupational therapists, speech-language therapists, neuropsychologists, and educational specialists to provide coordinated, multidisciplinary support. He is committed to ensuring that his clinical recommendations translate into practical support that makes a real difference in children&apos;s lives.
                </p>
              </div>

              {/* Personal note */}
              <blockquote className="mt-8 p-5 bg-[#EAF7F4] border-l-4 border-[#3C8D8B] rounded-r-xl">
                <p className="text-sm sm:text-base text-[#5E7072] italic leading-relaxed">
                  &ldquo;Every child communicates differently. A successful consultation begins by creating enough comfort for both the child and family to feel heard. The clinical findings matter — but so does the experience of the appointment itself.&rdquo;
                </p>
                <footer className="mt-2 text-sm font-600 text-[#3C8D8B]">{CLINIC.doctor.name}</footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Qualifications Timeline */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-[#EAF7F4] to-[#EAF4FA]">
        <div className="container-clinic">
          <SectionHeading
            badge="Education & Training"
            title="Qualifications and clinical training"
            subtitle="All details below are sample portfolio content and do not represent real credentials."
          />
          <div className="mt-10 max-w-2xl mx-auto relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-[#DDEAE8]" aria-hidden="true" />
            <div className="space-y-8">
              {qualifications.map((q, index) => (
                <div key={index} className="pl-16 relative">
                  <div className="absolute left-3 top-1 w-6 h-6 rounded-full bg-[#3C8D8B] border-2 border-white shadow flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white" aria-hidden="true" />
                  </div>
                  <div className="bg-white rounded-2xl border border-[#DDEAE8] p-5 shadow-sm">
                    <p className="text-xs font-600 text-[#3C8D8B] uppercase tracking-wider mb-1">{q.year}</p>
                    <h3 className="text-base font-700 text-[#203234] mb-0.5" style={{ fontFamily: "var(--font-jakarta)" }}>{q.degree}</h3>
                    <p className="text-sm font-500 text-[#5E7072] mb-1">{q.institution}</p>
                    <p className="text-xs text-[#8fa5a8] leading-relaxed">{q.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Care Philosophy */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container-clinic">
          <SectionHeading
            badge="Our Philosophy"
            title="Three pillars of every consultation"
          />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {pillars.map(({ icon: Icon, title, description }, index) => (
              <div key={title} className="text-center p-6 bg-[#FCFDFD] border border-[#DDEAE8] rounded-2xl">
                <div className="w-14 h-14 bg-[#EAF7F4] rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-7 h-7 text-[#3C8D8B]" aria-hidden="true" />
                </div>
                <div className="w-8 h-px bg-[#3C8D8B] mx-auto mb-3" aria-hidden="true" />
                <h3 className="text-base font-700 text-[#203234] mb-2" style={{ fontFamily: "var(--font-jakarta)" }}>{title}</h3>
                <p className="text-sm text-[#5E7072] leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Areas of Interest */}
      <section className="py-16 sm:py-20 bg-[#FCFDFD]">
        <div className="container-clinic">
          <SectionHeading
            badge="Clinical Focus"
            title="Areas of particular interest"
          />
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {areasOfInterest.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 px-5 py-3 bg-white border border-[#DDEAE8] rounded-xl hover:border-[#3C8D8B]/40 hover:bg-[#EAF7F4]/30 transition-all">
                <Icon className="w-4 h-4 text-[#3C8D8B]" aria-hidden="true" />
                <span className="text-sm font-500 text-[#203234]">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
