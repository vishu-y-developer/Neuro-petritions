"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Condition } from "@/data/conditions";

interface ConditionCardProps {
  condition: Condition;
  index?: number;
  compact?: boolean;
}

export function ConditionCard({ condition, index = 0, compact = false }: ConditionCardProps) {
  if (compact) {
    return (
      <Link
        href={`/conditions#${condition.slug}`}
        className="group flex items-center gap-3 p-3 rounded-xl hover:bg-[#EAF7F4] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C8D8B]"
        aria-label={`View information about ${condition.title}`}
      >
        <div className="w-2 h-2 rounded-full bg-[#3C8D8B] shrink-0 group-hover:scale-125 transition-transform" aria-hidden="true" />
        <span className="text-sm font-500 text-[#203234] group-hover:text-[#3C8D8B] transition-colors">
          {condition.title}
        </span>
        <ArrowRight className="w-3.5 h-3.5 text-[#3C8D8B] opacity-0 group-hover:opacity-100 ml-auto transition-opacity" aria-hidden="true" />
      </Link>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.5 }}
      className="bg-white border border-[#DDEAE8] rounded-2xl p-6 card-hover"
    >
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 bg-[#EAF7F4] rounded-xl flex items-center justify-center shrink-0">
          <div className="w-3 h-3 rounded-full bg-[#3C8D8B]" aria-hidden="true" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <h3 className="text-base font-700 text-[#203234]" style={{ fontFamily: "var(--font-jakarta)" }}>
              {condition.title}
            </h3>
            <span className="text-xs px-2 py-0.5 bg-[#EAF7F4] text-[#3C8D8B] rounded-full font-500 shrink-0">
              {condition.category}
            </span>
          </div>
          <p className="text-sm text-[#5E7072] leading-relaxed mb-3">
            {condition.shortDescription}
          </p>
          <Link
            href={`/conditions#${condition.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-600 text-[#3C8D8B] hover:text-[#246967] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C8D8B] rounded"
          >
            Learn more
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
