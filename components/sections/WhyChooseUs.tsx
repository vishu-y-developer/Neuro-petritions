"use client";

import { motion } from "framer-motion";
import { Baby, MessageCircle, FileText, Microscope, Network, TrendingUp } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const reasons = [
  {
    icon: Baby,
    title: "Child-Friendly Consultation Style",
    description: "Appointments are conducted at the child's pace, in an environment designed to be calm and non-threatening.",
    color: "bg-[#EAF7F4]",
    iconColor: "text-[#3C8D8B]",
  },
  {
    icon: MessageCircle,
    title: "Clear Communication with Families",
    description: "Medical findings are always explained in plain language, with space for all your questions.",
    color: "bg-[#EAF4FA]",
    iconColor: "text-[#3b82f6]",
  },
  {
    icon: FileText,
    title: "Individualised Treatment Planning",
    description: "No two children are the same. Care plans are specifically designed around each child's individual profile.",
    color: "bg-[#FCEDE5]",
    iconColor: "text-[#e07a5f]",
  },
  {
    icon: Microscope,
    title: "Evidence-Based Decision Making",
    description: "Recommendations are grounded in current clinical evidence and best practices in pediatric neurology.",
    color: "bg-[#F2EEFA]",
    iconColor: "text-[#7c5cbf]",
  },
  {
    icon: Network,
    title: "Coordinated Care with Specialists",
    description: "We work alongside physiotherapists, occupational therapists, speech therapists, and other specialists.",
    color: "bg-[#FEF3C7]",
    iconColor: "text-[#d97706]",
  },
  {
    icon: TrendingUp,
    title: "Long-Term Developmental Support",
    description: "We offer ongoing follow-up and monitoring to support your child's development over time.",
    color: "bg-[#ECFDF5]",
    iconColor: "text-[#3C8C68]",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-20 bg-gradient-to-br from-[#203234] to-[#1a2b2d]" aria-labelledby="why-choose-heading">
      <div className="container-clinic">
        <div className="mb-12">
          <SectionHeading
            badge="Why Families Choose Us"
            title="A clinic built around your child and your family"
            subtitle="We believe that great neurological care goes beyond clinical expertise. It requires trust, time, and genuine partnership with the families we serve."
          />
          {/* Override text colors for dark background */}
          <style>{`
            section[aria-labelledby="why-choose-heading"] .badge-primary { background: rgba(60,141,139,0.2); border-color: rgba(60,141,139,0.4); color: #7dd3d0; }
            section[aria-labelledby="why-choose-heading"] h2 { color: white; }
            section[aria-labelledby="why-choose-heading"] p { color: rgba(255,255,255,0.65); }
          `}</style>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map(({ icon: Icon, title, description, color, iconColor }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/8 hover:border-white/20 transition-all duration-200 group"
            >
              <div className={`w-11 h-11 ${color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                <Icon className={`w-5 h-5 ${iconColor}`} aria-hidden="true" />
              </div>
              <h3 className="text-sm font-700 text-white mb-2" style={{ fontFamily: "var(--font-jakarta)" }}>
                {title}
              </h3>
              <p className="text-xs text-white/60 leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
