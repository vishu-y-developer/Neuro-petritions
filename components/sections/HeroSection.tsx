"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Heart, FlaskConical, CheckCircle, Star } from "lucide-react";

const trustPoints = [
  { icon: Shield, label: "Child-focused care", color: "text-[#3C8D8B]" },
  { icon: Heart, label: "Parent-friendly guidance", color: "text-[#e85d8a]" },
  { icon: FlaskConical, label: "Evidence-based treatment", color: "text-[#7c5cbf]" },
];

const clinicHighlights = [
  { label: "15+ Years", sub: "Clinical Experience" },
  { label: "Child-Centred", sub: "Consultation Approach" },
  { label: "Evidence-Based", sub: "Treatment Planning" },
];

export function HeroSection() {
  return (
    <section
      className="relative overflow-hidden bg-[#FCFDFD] pt-4 pb-14 sm:pb-20"
      aria-label="Hero section"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#EAF7F4] opacity-60 blur-3xl" />
        <div className="absolute top-1/2 -left-32 w-80 h-80 rounded-full bg-[#EAF4FA] opacity-50 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-[#F2EEFA] opacity-40 blur-3xl" />
        {/* Neural dots pattern */}
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-[#3C8D8B]/20"
            style={{
              left: `${(i * 37 + 5) % 100}%`,
              top: `${(i * 53 + 10) % 100}%`,
            }}
          />
        ))}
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
                  <Star className="w-3.5 h-3.5 fill-[#3C8D8B]" aria-hidden="true" />
                  Compassionate Pediatric Neurology Care
                </span>
              </div>

              {/* Heading */}
              <h1
                className="text-4xl sm:text-5xl lg:text-[3.5rem] font-800 text-[#203234] leading-[1.1] tracking-tight mb-5"
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                Expert neurological care for your child&apos;s{" "}
                <span className="gradient-text">growing mind</span>
              </h1>

              {/* Subtext */}
              <p className="text-base sm:text-lg text-[#5E7072] leading-relaxed mb-8 max-w-xl">
                Personalised evaluation and evidence-based care for infants, children, and adolescents with neurological and developmental concerns.
              </p>

              {/* Trust points */}
              <div className="flex flex-wrap gap-4 mb-8">
                {trustPoints.map(({ icon: Icon, label, color }) => (
                  <div key={label} className="flex items-center gap-2">
                    <CheckCircle className={`w-4 h-4 ${color}`} aria-hidden="true" />
                    <span className="text-sm font-500 text-[#5E7072]">{label}</span>
                  </div>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/appointment"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#3C8D8B] text-white rounded-xl font-600 text-sm sm:text-base hover:bg-[#246967] transition-all duration-200 shadow-md hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C8D8B] focus-visible:ring-offset-2"
                >
                  Request an Appointment
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-[#DDEAE8] bg-white text-[#203234] rounded-xl font-600 text-sm sm:text-base hover:border-[#3C8D8B] hover:text-[#3C8D8B] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C8D8B] focus-visible:ring-offset-2"
                >
                  Explore Services
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Right — Doctor image & floating card */}
          <div className="order-1 lg:order-2 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative"
            >
              {/* Image container */}
              <div className="relative mx-auto max-w-sm lg:max-w-md">
                <div className="aspect-[4/5] bg-gradient-to-br from-[#EAF7F4] via-[#EAF4FA] to-[#F2EEFA] rounded-3xl overflow-hidden border border-[#DDEAE8] shadow-xl">
                  {/* Elegant gradient placeholder with doctor silhouette feel */}
                  <div className="w-full h-full flex flex-col items-center justify-center gap-4 p-8">
                    <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#3C8D8B] to-[#246967] flex items-center justify-center shadow-lg">
                      <span className="text-4xl text-white font-800" style={{ fontFamily: "var(--font-jakarta)" }} aria-hidden="true">AM</span>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-700 text-[#203234]" style={{ fontFamily: "var(--font-jakarta)" }}>Dr. Aarav Mehta</p>
                      <p className="text-sm text-[#5E7072]">Consultant Neuropediatrician</p>
                      <p className="text-xs text-[#3C8D8B] font-500 mt-1">New Delhi, India</p>
                    </div>
                    <div className="w-full h-px bg-[#DDEAE8]" aria-hidden="true" />
                    <p className="text-xs text-center text-[#8fa5a8] italic">
                      [Doctor portrait image here — see README for image guidelines]
                    </p>
                  </div>
                </div>

                {/* Floating highlight card */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl border border-[#DDEAE8] p-4 max-w-[200px]"
                  aria-hidden="true"
                >
                  <div className="space-y-3">
                    {clinicHighlights.map((h) => (
                      <div key={h.label} className="flex items-center gap-2.5">
                        <div className="w-6 h-6 rounded-lg bg-[#EAF7F4] flex items-center justify-center shrink-0">
                          <div className="w-2 h-2 rounded-full bg-[#3C8D8B]" />
                        </div>
                        <div>
                          <p className="text-[11px] font-700 text-[#203234] leading-none" style={{ fontFamily: "var(--font-jakarta)" }}>{h.label}</p>
                          <p className="text-[10px] text-[#8fa5a8] leading-none mt-0.5">{h.sub}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Top badge */}
                <div className="absolute -top-4 right-4 sm:right-6 bg-white rounded-xl shadow-lg border border-[#DDEAE8] px-4 py-2.5" aria-hidden="true">
                  <p className="text-xs font-600 text-[#3C8D8B]">★ Portfolio Demo</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
