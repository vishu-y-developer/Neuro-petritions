"use client";

import { motion } from "framer-motion";
import { MessageCircle, Stethoscope, FileText, Users } from "lucide-react";

const items = [
  {
    icon: MessageCircle,
    title: "Clear Explanations",
    description: "Complex neurological findings are explained in plain language families can understand.",
    color: "bg-[#DDF3F1]",
    iconColor: "text-[#146C6E]",
  },
  {
    icon: Stethoscope,
    title: "Compassionate Consultations",
    description: "Every child and family is treated with patience, respect, and individual attention.",
    color: "bg-[#EAF3FF]",
    iconColor: "text-[#4A7BD0]",
  },
  {
    icon: FileText,
    title: "Individual Care Plans",
    description: "Treatment and follow-up is tailored to each child's specific profile and needs.",
    color: "bg-[#FFF5F0]",
    iconColor: "text-[#F47C6C]",
  },
  {
    icon: Users,
    title: "Ongoing Family Support",
    description: "Families receive guidance and resources to support their child at home and at school.",
    color: "bg-[#EEE9FF]",
    iconColor: "text-[#146C6E]",
  },
];

export function ReassuranceStrip() {
  return (
    <section className="bg-[#FFFDF9] border-b border-[#DCE8E7] py-12" aria-label="Our approach to care">
      <div className="container-clinic">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map(({ icon: Icon, title, description, color, iconColor }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="flex items-start gap-4"
            >
              <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center shrink-0`}>
                <Icon className={`w-5 h-5 ${iconColor}`} aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-700 text-[#163334] mb-1" style={{ fontFamily: "var(--font-jakarta)" }}>
                  {title}
                </h3>
                <p className="text-xs text-[#4F6465] leading-relaxed">{description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
