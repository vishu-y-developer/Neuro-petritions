"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { FAQ } from "@/data/faqs";

interface FAQAccordionProps {
  faqs: FAQ[];
}

export function FAQAccordion({ faqs }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-3" role="list">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div
            key={faq.id}
            className={`border rounded-xl overflow-hidden transition-all duration-200 ${
              isOpen
                ? "border-[#3C8D8B]/40 shadow-md shadow-[#3C8D8B]/5"
                : "border-[#DDEAE8] hover:border-[#3C8D8B]/30"
            }`}
            role="listitem"
          >
            <button
              id={`faq-btn-${faq.id}`}
              className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left bg-white hover:bg-[#EAF7F4]/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3C8D8B]"
              onClick={() => toggle(faq.id)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${faq.id}`}
            >
              <span
                className="text-sm sm:text-base font-600 text-[#203234] leading-snug"
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                {faq.question}
              </span>
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="shrink-0 mt-0.5"
              >
                <ChevronDown
                  className={`w-5 h-5 transition-colors ${isOpen ? "text-[#3C8D8B]" : "text-[#8fa5a8]"}`}
                  aria-hidden="true"
                />
              </motion.div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-panel-${faq.id}`}
                  role="region"
                  aria-labelledby={`faq-btn-${faq.id}`}
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  style={{ overflow: "hidden" }}
                >
                  <div className="px-5 pb-5 pt-1 bg-white">
                    <div className="h-px bg-[#DDEAE8] mb-4" aria-hidden="true" />
                    <p className="text-sm sm:text-base text-[#5E7072] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
