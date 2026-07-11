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
        className="group flex items-center gap-3 p-3 rounded-xl hover:bg-[#DDF3F1]/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E]"
        aria-label={`View information about ${condition.title}`}
      >
        <div className="w-2 h-2 rounded-full bg-[#146C6E] shrink-0 group-hover:scale-125 transition-transform" aria-hidden="true" />
        <span className="text-sm font-500 text-[#163334] group-hover:text-[#146C6E] transition-colors">
          {condition.title}
        </span>
        <ArrowRight className="w-3.5 h-3.5 text-[#146C6E] opacity-0 group-hover:opacity-100 ml-auto transition-opacity" aria-hidden="true" />
      </Link>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.5 }}
      className="bg-white border border-[#DCE8E7] rounded-2xl p-6 shadow-sm card-hover"
    >
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 bg-[#DDF3F1] rounded-xl flex items-center justify-center shrink-0">
          <div className="w-3 h-3 rounded-full bg-[#146C6E]" aria-hidden="true" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <h3 className="text-base font-700 text-[#163334]" style={{ fontFamily: "var(--font-jakarta)" }}>
              {condition.title}
            </h3>
            <span className="text-xs px-2 py-0.5 bg-[#DDF3F1] text-[#146C6E] rounded-full font-500 shrink-0">
              {condition.category}
            </span>
          </div>
          <p className="text-sm text-[#4F6465] leading-relaxed mb-3">
            {condition.shortDescription}
          </p>
          <Link
            href={`/conditions#${condition.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-600 text-[#146C6E] hover:text-[#0F595B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] rounded"
          >
            Learn more
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
