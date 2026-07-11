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

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="group bg-white border border-[#DDEAE8] rounded-2xl p-6 card-hover flex flex-col"
    >
      <div className={`w-12 h-12 ${service.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
        <Icon className="w-6 h-6 text-[#3C8D8B]" aria-hidden="true" />
      </div>
      <h3 className="text-base sm:text-lg font-700 text-[#203234] mb-2 leading-snug" style={{ fontFamily: "var(--font-jakarta)" }}>
        {service.title}
      </h3>
      <p className="text-sm text-[#5E7072] leading-relaxed flex-1 mb-4">
        {service.shortDescription}
      </p>
      <Link
        href={`/services#${service.slug}`}
        className="inline-flex items-center gap-1.5 text-sm font-600 text-[#3C8D8B] hover:text-[#246967] transition-colors group/link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C8D8B] rounded"
        aria-label={`Learn more about ${service.title}`}
      >
        Learn More
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" aria-hidden="true" />
      </Link>
    </motion.div>
  );
}
