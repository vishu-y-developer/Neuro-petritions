import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle, AlertCircle } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { MedicalDisclaimer } from "@/components/ui/MedicalDisclaimer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { conditions, conditionCategories } from "@/data/conditions";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Neurological Conditions in Children | Little Minds Clinic, New Delhi",
  description: "Educational information about neurological conditions in children including epilepsy, developmental delay, cerebral palsy, migraine, and more. Pediatric neurology clinic, New Delhi.",
  alternates: { canonical: `${SITE.url}/conditions` },
  openGraph: {
    title: "Neurological Conditions We Evaluate — Little Minds Clinic",
    description: "Clear, educational information about childhood neurological conditions for parents and families.",
    url: `${SITE.url}/conditions`,
  },
};

export default function ConditionsPage() {
  return (
    <>
      <PageHero
        badge="Conditions Treated"
        title="Neurological Conditions We Evaluate"
        subtitle="Educational information to help families understand the conditions we work with. Each child's assessment is individual and tailored to their specific presentation."
        breadcrumbs={[{ label: "Conditions" }]}
        variant="lavender"
      />

      {/* Top disclaimer */}
      <div className="bg-white border-b border-[#DDEAE8] py-4">
        <div className="container-clinic">
          <MedicalDisclaimer text="Information on this page is educational and should not be used for self-diagnosis. Signs and symptoms described may have many different causes. Please consult a qualified medical professional for advice specific to your child." />
        </div>
      </div>

      {/* Quick nav by category */}
      <div className="bg-white border-b border-[#DDEAE8] py-4 sticky top-16 z-30">
        <div className="container-clinic">
          <div className="flex flex-wrap gap-2">
            {conditionCategories.map((cat) => (
              <a
                key={cat}
                href={`#cat-${cat.toLowerCase().replace(/\s+/g, '-').replace(/&/g, 'and')}`}
                className="text-xs font-500 px-3 py-1.5 bg-[#EAF7F4] text-[#3C8D8B] rounded-full hover:bg-[#3C8D8B] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C8D8B]"
              >
                {cat}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Conditions by category */}
      <section className="py-12 sm:py-16 bg-[#FCFDFD]">
        <div className="container-clinic">
          {conditionCategories.map((category) => {
            const categoryConditions = conditions.filter((c) => c.category === category);
            if (categoryConditions.length === 0) return null;
            const catSlug = category.toLowerCase().replace(/\s+/g, '-').replace(/&/g, 'and');
            return (
              <div key={category} id={`cat-${catSlug}`} className="mb-14">
                <div className="flex items-center gap-3 mb-6">
                  <h2 className="text-xl sm:text-2xl font-800 text-[#203234]" style={{ fontFamily: "var(--font-jakarta)" }}>
                    {category}
                  </h2>
                  <div className="flex-1 h-px bg-[#DDEAE8]" aria-hidden="true" />
                </div>

                <div className="space-y-6">
                  {categoryConditions.map((condition) => (
                    <article
                      key={condition.id}
                      id={condition.slug}
                      className="bg-white border border-[#DDEAE8] rounded-2xl p-6 sm:p-8 shadow-sm"
                      aria-labelledby={`cond-title-${condition.id}`}
                    >
                      <div className="grid md:grid-cols-3 gap-6">
                        <div className="md:col-span-3">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-3 h-3 rounded-full bg-[#3C8D8B] mt-1.5 shrink-0" aria-hidden="true" />
                            <h3
                              id={`cond-title-${condition.id}`}
                              className="text-lg font-700 text-[#203234]"
                              style={{ fontFamily: "var(--font-jakarta)" }}
                            >
                              {condition.title}
                            </h3>
                          </div>
                          <p className="text-base text-[#5E7072] leading-relaxed pl-6">{condition.description}</p>
                        </div>

                        <div className="pl-6">
                          <h4 className="text-sm font-700 text-[#203234] mb-2" style={{ fontFamily: "var(--font-jakarta)" }}>Possible Signs</h4>
                          <ul className="space-y-1.5" role="list">
                            {condition.signs.map((sign) => (
                              <li key={sign} className="flex items-start gap-2 text-sm text-[#5E7072]">
                                <AlertCircle className="w-3.5 h-3.5 text-[#3C8D8B] shrink-0 mt-0.5" aria-hidden="true" />
                                {sign}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-sm font-700 text-[#203234] mb-2" style={{ fontFamily: "var(--font-jakarta)" }}>Evaluation Information</h4>
                          <p className="text-sm text-[#5E7072] leading-relaxed">{condition.evaluationInfo}</p>
                        </div>

                        <div>
                          <h4 className="text-sm font-700 text-[#203234] mb-2" style={{ fontFamily: "var(--font-jakarta)" }}>When to Seek Help</h4>
                          <div className="p-3 bg-[#EAF7F4] rounded-xl">
                            <p className="text-sm text-[#5E7072] leading-relaxed">{condition.whenToSeekHelp}</p>
                          </div>
                          <div className="mt-3">
                            <Link
                              href={`/services#${condition.relatedServiceSlug}`}
                              className="inline-flex items-center gap-1.5 text-xs font-600 text-[#3C8D8B] hover:text-[#246967] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C8D8B] rounded"
                            >
                              Related service
                              <ArrowRight className="w-3 h-3" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
