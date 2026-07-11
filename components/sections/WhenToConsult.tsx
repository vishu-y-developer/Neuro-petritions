import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MedicalDisclaimer } from "@/components/ui/MedicalDisclaimer";

const signs = [
  "Delayed developmental milestones (speech, walking, social skills)",
  "Recurrent seizures or unusual movement episodes",
  "Frequent or severe headaches affecting daily activities",
  "Difficulty walking, poor balance, or coordination problems",
  "Sudden changes in behaviour, awareness, or personality",
  "Learning or attention difficulties affecting school performance",
  "Muscle weakness or unexplained fatigue",
  "Unexplained episodes of staring or loss of awareness",
];

export function WhenToConsult() {
  return (
    <section className="py-16 sm:py-20 bg-[#F2F7FC] border-b border-[#DCE8E7]" aria-labelledby="when-consult-heading">
      <div className="container-clinic">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeading
              badge="Warning Signs"
              title="Not sure whether your child needs a neurological evaluation?"
              subtitle="These are some of the signs that may indicate it is worth speaking with a specialist. They do not necessarily mean a serious condition is present."
              align="left"
            />
            <div className="mt-8">
              <MedicalDisclaimer
                text="These signs do not always indicate a neurological disorder. A qualified medical professional should evaluate persistent or concerning symptoms. This list is for educational guidance only."
              />
            </div>
            <div className="mt-6">
              <Link
                href="/conditions"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#146C6E] text-white rounded-xl text-sm font-600 hover:bg-[#0F595B] hover:translate-y-[-1px] active:translate-y-[0px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] focus-visible:ring-offset-2 shadow-md hover:shadow-lg"
              >
                View Conditions We Evaluate
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {signs.map((sign, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 bg-white border border-[#DCE8E7] rounded-xl hover:border-[#146C6E]/40 hover:bg-[#DDF3F1]/40 transition-all duration-200 shadow-sm"
              >
                <AlertCircle className="w-4 h-4 text-[#146C6E] mt-0.5 shrink-0" aria-hidden="true" />
                <p className="text-sm text-[#4F6465] leading-relaxed">{sign}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
