"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, BookOpen } from "lucide-react";
import type { Resource } from "@/data/resources";
import { formatDate, formatReadingTime } from "@/lib/utils";

interface ResourceCardProps {
  resource: Resource;
  index?: number;
  featured?: boolean;
}

export function ResourceCard({ resource, index = 0, featured = false }: ResourceCardProps) {
  if (featured) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-gradient-to-br from-[#FFF5F0] via-white to-[#EAF3FF] border border-[#DCE8E7] rounded-2xl p-6 sm:p-8 card-hover"
        aria-label={`Featured article: ${resource.title}`}
      >
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <div className="w-12 h-12 bg-[#146C6E] rounded-xl flex items-center justify-center shrink-0">
            <BookOpen className="w-6 h-6 text-white" aria-hidden="true" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap mb-2">
              <span className="text-xs font-600 px-2.5 py-1 bg-[#DDF3F1] text-[#146C6E] rounded-full">
                Featured
              </span>
              <span className="text-xs font-500 text-[#4F6465] px-2.5 py-1 bg-white/70 rounded-full">
                {resource.category}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-700 text-[#163334] mb-2 leading-tight" style={{ fontFamily: "var(--font-jakarta)" }}>
              {resource.title}
            </h3>
            <p className="text-sm sm:text-base text-[#4F6465] leading-relaxed mb-4">{resource.excerpt}</p>
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-4 text-xs text-[#7A8D8E]">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {formatReadingTime(resource.readingTime)}
                </span>
                <span>Reviewed {formatDate(resource.lastReviewed)}</span>
              </div>
              <Link
                href={`/resources/${resource.slug}`}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#146C6E] text-white rounded-xl text-sm font-600 hover:bg-[#0F595B] hover:translate-y-[-1px] active:translate-y-[0px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] focus-visible:ring-offset-2 shadow-md hover:shadow-lg"
                aria-label={`Read article: ${resource.title}`}
              >
                Read Article
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="bg-white border border-[#DCE8E7] rounded-2xl p-5 sm:p-6 card-hover flex flex-col shadow-sm"
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs font-500 px-2.5 py-1 bg-[#DDF3F1] text-[#146C6E] rounded-full">
          {resource.category}
        </span>
        <span className="flex items-center gap-1 text-xs text-[#7A8D8E]">
          <Clock className="w-3 h-3" aria-hidden="true" />
          {formatReadingTime(resource.readingTime)}
        </span>
      </div>
      <h3 className="text-base font-700 text-[#163334] mb-2 leading-snug flex-1" style={{ fontFamily: "var(--font-jakarta)" }}>
        {resource.title}
      </h3>
      <p className="text-sm text-[#4F6465] leading-relaxed mb-4 line-clamp-2">{resource.excerpt}</p>
      <Link
        href={`/resources/${resource.slug}`}
        className="inline-flex items-center gap-1.5 text-sm font-600 text-[#146C6E] hover:text-[#0F595B] transition-colors mt-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] rounded"
        aria-label={`Read article: ${resource.title}`}
      >
        Read Article
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </motion.article>
  );
}
