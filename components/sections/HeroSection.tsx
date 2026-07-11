"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Heart, FlaskConical, CheckCircle, Star, Brain } from "lucide-react";
import { CLINIC } from "@/lib/constants";

const trustPoints = [
  { icon: Shield, label: "Child-focused care", color: "text-[#146C6E]" },
  { icon: Heart, label: "Parent-friendly guidance", color: "text-[#F47C6C]" },
  { icon: FlaskConical, label: "Evidence-based treatment", color: "text-[#4A7BD0]" },
];

const clinicHighlights = [
  { label: "15+ Years", sub: "Clinical Experience", bg: "bg-[#DDF3F1]" },
  { label: "Child-Centred", sub: "Consultation Approach", bg: "bg-[#EAF3FF]" },
  { label: "Evidence-Based", sub: "Treatment Planning", bg: "bg-[#FFF5F0]" },
];

export function HeroSection() {
  return (
    <section
      className="relative overflow-hidden bg-[#FFFDF9] bg-neural-pattern hero-layered-bg pt-4 pb-14 sm:pb-20 border-b border-[#DCE8E7]"
      aria-label="Hero section"
    >
      {/* Premium Layered Background Glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full hero-glow-teal opacity-75" />
        <div className="absolute top-1/4 -left-32 w-80 h-80 rounded-full hero-glow-peach opacity-60" />
        <div className="absolute bottom-10 right-1/4 w-72 h-72 rounded-full hero-glow-lavender opacity-65" />
      </div>

      <div className="container-clinic relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Trust badge */}
              <div className="mb-6">
                <span className="badge-primary">
                  <Star className="w-3.5 h-3.5 fill-[#146C6E]" aria-hidden="true" />
                  Compassionate Pediatric Neurology Care
                </span>
              </div>

              {/* Heading */}
              <h1
                className="text-4xl sm:text-5xl lg:text-[3.5rem] font-800 text-[#163334] leading-[1.1] tracking-tight mb-5"
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                Expert neurological care for your child&apos;s{" "}
                <span className="gradient-text">growing mind</span>
              </h1>

              {/* Subtext */}
              <p className="text-base sm:text-lg text-[#4F6465] leading-relaxed mb-8 max-w-xl">
                Personalised evaluation and evidence-based care for infants, children, and adolescents with neurological and developmental concerns.
              </p>

              {/* Trust points */}
              <div className="flex flex-wrap gap-4 mb-8">
                {trustPoints.map(({ icon: Icon, label, color }) => (
                  <div key={label} className="flex items-center gap-2">
                    <CheckCircle className={`w-4 h-4 ${color}`} aria-hidden="true" />
                    <span className="text-sm font-500 text-[#4F6465]">{label}</span>
                  </div>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/appointment"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#146C6E] text-white rounded-xl font-600 text-sm sm:text-base hover:bg-[#0F595B] hover:translate-y-[-1px] active:translate-y-[0px] transition-all duration-200 shadow-md hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] focus-visible:ring-offset-2"
                >
                  Request an Appointment
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-[#BFD7D5] bg-[#FFFDF9] text-[#163334] rounded-xl font-600 text-sm sm:text-base hover:bg-[#DDF3F1]/40 hover:translate-y-[-1px] active:translate-y-[0px] transition-all duration-200 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] focus-visible:ring-offset-2"
                >
                  Explore Services
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Right — Doctor image & floating card */}
          <div className="order-1 lg:order-2 relative">
            {/* Radial glow directly behind the doctor card */}
            <div className="absolute inset-0 m-auto w-72 h-72 rounded-full hero-glow-teal opacity-50 blur-3xl pointer-events-none" aria-hidden="true" />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative"
            >
              {/* Image container */}
              <div className="relative mx-auto max-w-sm lg:max-w-md">
                <div className="aspect-[4/5] glass-premium rounded-3xl overflow-hidden border border-[#DCE8E7] shadow-xl relative z-10">
                  <div className="w-full h-full flex flex-col items-center justify-center gap-4 p-8 bg-gradient-to-br from-white/40 via-transparent to-white/10">
                    <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#146C6E] to-[#0F595B] flex items-center justify-center shadow-lg border border-white/20">
                      <span className="text-4xl text-white font-800" style={{ fontFamily: "var(--font-jakarta)" }} aria-hidden="true">AM</span>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-700 text-[#163334]" style={{ fontFamily: "var(--font-jakarta)" }}>Dr. Aarav Mehta</p>
                      <p className="text-sm text-[#4F6465]">Consultant Neuropediatrician</p>
                      <p className="text-xs text-[#146C6E] font-600 mt-1">New Delhi, India</p>
                    </div>
                    <div className="w-full h-px bg-[#DCE8E7]" aria-hidden="true" />
                    <p className="text-xs text-center text-[#7A8D8E] italic">
                      [Doctor portrait image here — see README for image guidelines]
                    </p>
                  </div>
                </div>

                {/* Floating highlight card */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-[#DCE8E7] p-4 max-w-[200px] z-20"
                  aria-hidden="true"
                >
                  <div className="space-y-3">
                    {clinicHighlights.map((h) => (
                      <div key={h.label} className="flex items-center gap-2.5">
                        <div className={`w-6 h-6 rounded-lg ${h.bg} flex items-center justify-center shrink-0`}>
                          <div className="w-2.5 h-2.5 rounded-full bg-[#146C6E]" />
                        </div>
                        <div>
                          <p className="text-[11px] font-700 text-[#163334] leading-none" style={{ fontFamily: "var(--font-jakarta)" }}>{h.label}</p>
                          <p className="text-[10px] text-[#7A8D8E] leading-none mt-0.5">{h.sub}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Top portfolio badge */}
                <div className="absolute -top-4 right-4 sm:right-6 bg-white rounded-xl shadow-lg border border-[#DCE8E7] px-4 py-2.5 z-20" aria-hidden="true">
                  <p className="text-xs font-600 text-[#146C6E]">★ Portfolio Demo</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
