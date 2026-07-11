import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { faqs } from "@/data/faqs";

export function FAQSection() {
  return (
    <section className="py-16 sm:py-20 bg-[#F5FAF9] border-b border-[#DCE8E7]" aria-labelledby="faq-heading">
      <div className="container-clinic">
        <div className="mb-10">
          <SectionHeading
            badge="Frequently Asked Questions"
            title="Questions parents ask most often"
            subtitle="Clear answers to help you understand what to expect from a pediatric neurology consultation."
          />
        </div>
        <div className="max-w-3xl mx-auto">
          <FAQAccordion faqs={faqs} />
        </div>
      </div>
    </section>
  );
}
