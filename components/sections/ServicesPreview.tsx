import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { services } from "@/data/services";

export function ServicesPreview() {
  return (
    <section className="py-16 sm:py-20 bg-[#F5FAF9] border-b border-[#DCE8E7]" aria-labelledby="services-preview-heading">
      <div className="container-clinic">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <SectionHeading
            badge="Our Services"
            title="Specialist care for every neurological concern"
            subtitle="We provide comprehensive evaluation and ongoing support for a wide range of childhood neurological conditions."
            align="left"
          />
          <Link
            href="/services"
            className="shrink-0 inline-flex items-center gap-1.5 text-sm font-600 text-[#146C6E] hover:text-[#0F595B] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] rounded"
          >
            All Services
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.slice(0, 6).map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
