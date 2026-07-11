import { SectionHeading } from "@/components/ui/SectionHeading";
import { TestimonialCard } from "@/components/cards/TestimonialCard";
import { testimonials, testimonialsDisclaimer } from "@/data/testimonials";
import { Info } from "lucide-react";

export function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-20 bg-[#F2F7FC] border-b border-[#DCE8E7]" aria-labelledby="testimonials-heading">
      <div className="container-clinic">
        <div className="mb-10">
          <SectionHeading
            badge="Parent Experiences"
            title="What families say about their care"
          />
          {/* Sample disclaimer */}
          <div className="flex items-start gap-2 mt-4 max-w-xl mx-auto">
            <Info className="w-4 h-4 text-[#7A8D8E] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs text-[#7A8D8E] text-center italic">
              Sample testimonials for portfolio demonstration. These must be replaced with verified patient feedback before real-world use.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>

        <p className="mt-6 text-xs text-center text-[#7A8D8E] italic">
          {testimonialsDisclaimer}
        </p>
      </div>
    </section>
  );
}
