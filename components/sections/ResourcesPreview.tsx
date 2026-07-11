import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ResourceCard } from "@/components/cards/ResourceCard";
import { resources } from "@/data/resources";

export function ResourcesPreview() {
  const preview = resources.slice(0, 3);

  return (
    <section className="py-16 sm:py-20 bg-[#FFFDF9] border-b border-[#DCE8E7]" aria-labelledby="resources-preview-heading">
      <div className="container-clinic">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <SectionHeading
            badge="Educational Resources"
            title="Information and guidance for families"
            subtitle="Parent-friendly articles to help you understand neurological conditions and navigate the care journey."
            align="left"
          />
          <Link
            href="/resources"
            className="shrink-0 inline-flex items-center gap-1.5 text-sm font-600 text-[#146C6E] hover:text-[#0F595B] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] rounded"
          >
            All Resources
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {preview.map((resource, index) => (
            <ResourceCard
              key={resource.id}
              resource={resource}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
