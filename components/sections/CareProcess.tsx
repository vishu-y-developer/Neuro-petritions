"use client";

import { motion } from "framer-motion";
import { MessageSquare, ClipboardList, Lightbulb, HeartHandshake } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Share Your Concerns",
    description: "Begin by contacting the clinic to describe your child's situation. You do not need all the answers before reaching out — sharing your observations is enough to get started.",
    color: "bg-[#DDF3F1]",
    iconColor: "text-[#146C6E]",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Detailed Child-Focused Evaluation",
    description: "During the consultation, Dr. Mehta will listen carefully to both you and your child, conduct a thorough neurological examination, and review any available reports.",
    color: "bg-[#EAF3FF]",
    iconColor: "text-[#4A7BD0]",
  },
  {
    number: "03",
    icon: Lightbulb,
    title: "Clear Diagnosis and Care Plan",
    description: "Findings will be explained in plain language. A personalised care plan — including any recommended investigations, therapies, or follow-up — will be discussed with you.",
    color: "bg-[#FFF5F0]",
    iconColor: "text-[#F47C6C]",
  },
  {
    number: "04",
    icon: HeartHandshake,
    title: "Follow-Up and Family Support",
    description: "Ongoing monitoring, therapy coordination, and guidance are provided to support your child's progress and your family's confidence in managing the journey ahead.",
    color: "bg-[#EEE9FF]",
    iconColor: "text-[#146C6E]",
  },
];

export function CareProcess() {
  return (
    <section className="py-16 sm:py-20 bg-[#FFF5F0] border-b border-[#DCE8E7]" aria-labelledby="care-process-heading">
      <div className="container-clinic">
        <div className="mb-12">
          <SectionHeading
            badge="How It Works"
            title="A clear, supportive process from first contact to ongoing care"
            subtitle="We understand that seeking specialist help can feel daunting. Our process is designed to be clear, respectful, and family-centred from the very first step."
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connector line on large screens */}
          <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-px bg-[#BFD7D5]" aria-hidden="true" />

          {steps.map(({ number, icon: Icon, title, description, color, iconColor }, index) => (
            <motion.div
              key={number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.5 }}
              className="relative bg-white border border-[#DCE8E7] rounded-2xl p-6 flex flex-col items-center text-center shadow-sm card-hover"
            >
              <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center mb-4 relative z-10 border border-[#DCE8E7]`}>
                <Icon className={`w-7 h-7 ${iconColor}`} aria-hidden="true" />
              </div>
              <span className="text-xs font-700 text-[#146C6E] uppercase tracking-widest mb-2">
                Step {number}
              </span>
              <h3 className="text-sm font-700 text-[#163334] mb-2" style={{ fontFamily: "var(--font-jakarta)" }}>
                {title}
              </h3>
              <p className="text-xs text-[#4F6465] leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
