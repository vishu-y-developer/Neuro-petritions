"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Brain, TrendingUp, Activity, Zap, PersonStanding, RefreshCw, FileSearch, Video } from "lucide-react";
import type { Service } from "@/data/services";

const iconMap: Record<string, React.ComponentType<{ className?: string; "aria-hidden"?: "true" }>> = {
  Brain,
  TrendingUp,
  Activity,
  Zap,
  PersonStanding,
  RefreshCw,
  FileSearch,
  Video,
};

interface ServiceCardProps {
  service: Service;
  index?: number;
}

export function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const Icon = iconMap[service.icon] ?? Brain;

  const bgStyles = [
    "bg-[#F5FAF9]/70 border-[#DCE8E7] hover:border-[#146C6E]/40 hover:bg-[#F5FAF9]",
    "bg-[#F2F7FC]/70 border-[#DCE8E7] hover:border-[#4A7BD0]/40 hover:bg-[#F2F7FC]",
    "bg-[#FFF5F0]/70 border-[#DCE8E7] hover:border-[#F47C6C]/40 hover:bg-[#FFF5F0]",
    "bg-[#EEE9FF]/40 border-[#DCE8E7] hover:border-[#146C6E]/30 hover:bg-[#EEE9FF]/60",
  ];
  const bgStyle = bgStyles[index % bgStyles.length];

  const iconStyles = [
    { bg: "bg-[#DDF3F1]", text: "text-[#146C6E]" },
    { bg: "bg-[#EAF3FF]", text: "text-[#4A7BD0]" },
    { bg: "bg-[#FFF5F0]", text: "text-[#F47C6C]" },
    { bg: "bg-[#EEE9FF]", text: "text-[#146C6E]" },
  ];
  const iconStyle = iconStyles[index % iconStyles.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className={`group border rounded-2xl p-6 card-hover flex flex-col shadow-sm ${bgStyle}`}
    >
      <div className={`w-12 h-12 ${iconStyle.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
        <Icon className={`w-6 h-6 ${iconStyle.text}`} aria-hidden="true" />
      </div>
      <h3 className="text-base sm:text-lg font-700 text-[#163334] mb-2 leading-snug" style={{ fontFamily: "var(--font-jakarta)" }}>
        {service.title}
      </h3>
      <p className="text-sm text-[#4F6465] leading-relaxed flex-1 mb-4">
        {service.shortDescription}
      </p>
      <Link
        href={`/services#${service.slug}`}
        className="inline-flex items-center gap-1.5 text-sm font-600 text-[#146C6E] hover:text-[#0F595B] transition-colors group/link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] rounded"
        aria-label={`Learn more about ${service.title}`}
      >
        Learn More
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" aria-hidden="true" />
      </Link>
    </motion.div>
  );
}
