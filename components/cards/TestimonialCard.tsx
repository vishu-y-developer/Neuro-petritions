"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import type { Testimonial } from "@/data/testimonials";

interface TestimonialCardProps {
  testimonial: Testimonial;
  index?: number;
}

export function TestimonialCard({ testimonial, index = 0 }: TestimonialCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="bg-white border border-[#DCE8E7] rounded-2xl p-6 flex flex-col gap-4 relative overflow-hidden shadow-sm card-hover"
      aria-label={`Testimonial from ${testimonial.parentLabel} of a ${testimonial.childAgeRange} old`}
    >
      {/* Decorative quote */}
      <div className="absolute top-4 right-4 opacity-5">
        <Quote className="w-16 h-16 text-[#146C6E]" aria-hidden="true" />
      </div>

      {/* Stars */}
      <div className="flex items-center gap-0.5" aria-label={`${testimonial.rating} out of 5 stars`}>
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star
            key={i}
            className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]"
            aria-hidden="true"
          />
        ))}
      </div>

      {/* Quote text */}
      <blockquote className="text-sm sm:text-base text-[#4F6465] leading-relaxed flex-1 relative z-10">
        &ldquo;{testimonial.text}&rdquo;
      </blockquote>

      {/* Author */}
      <div className="flex items-center gap-3 pt-2 border-t border-[#DCE8E7]">
        <div className="w-9 h-9 bg-gradient-to-br from-[#146C6E] to-[#0F595B] rounded-full flex items-center justify-center text-white text-xs font-700 shrink-0" aria-hidden="true">
          {testimonial.initials}
        </div>
        <div>
          <p className="text-sm font-600 text-[#163334]">{testimonial.parentLabel}</p>
          <p className="text-xs text-[#7A8D8E]">
            Child aged {testimonial.childAgeRange} · {testimonial.serviceType}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
