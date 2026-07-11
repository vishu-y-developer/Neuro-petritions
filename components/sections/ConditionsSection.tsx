import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { conditions } from "@/data/conditions";

export function ConditionsSection() {
  return (
    <section className="py-16 sm:py-20 bg-white" aria-labelledby="conditions-section-heading">
      <div className="container-clinic">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <SectionHeading
            badge="Conditions Treated"
            title="Neurological conditions we evaluate and support"
            subtitle="We work with children across a wide range of neurological and developmental concerns."
            align="left"
          />
          <Link
            href="/conditions"
            className="shrink-0 inline-flex items-center gap-1.5 text-sm font-600 text-[#3C8D8B] hover:text-[#246967] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C8D8B] rounded"
          >
            View All Conditions
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {conditions.map((condition) => (
            <Link
              key={condition.id}
              href={`/conditions#${condition.slug}`}
              className="group flex items-center gap-3 p-4 bg-[#FCFDFD] border border-[#DDEAE8] rounded-xl hover:border-[#3C8D8B]/40 hover:bg-[#EAF7F4]/50 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C8D8B]"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-[#3C8D8B] shrink-0 group-hover:scale-125 transition-transform" aria-hidden="true" />
              <span className="text-sm font-500 text-[#203234] group-hover:text-[#246967] transition-colors flex-1">
                {condition.title}
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[#3C8D8B] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
