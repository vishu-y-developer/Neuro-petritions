"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { X, Phone, CalendarCheck, Brain } from "lucide-react";
import { NAV_LINKS, CLINIC } from "@/lib/constants";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  currentPath: string;
}

export function MobileNav({ isOpen: _isOpen, onClose, currentPath }: MobileNavProps) {
  return (
    <>
      {/* Backdrop */}
      <motion.div
        className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm lg:hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <motion.nav
        id="mobile-navigation"
        className="fixed top-0 right-0 bottom-0 z-50 w-[85vw] max-w-xs bg-[#FFFDF9] shadow-2xl flex flex-col lg:hidden"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 28, stiffness: 300 }}
        aria-label="Mobile navigation"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#DCE8E7]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-gradient-to-br from-[#146C6E] to-[#0F595B] rounded-xl flex items-center justify-center">
              <Brain className="w-4 h-4 text-white" aria-hidden="true" />
            </div>
            <div>
              <span className="block text-sm font-700 text-[#163334] leading-tight" style={{ fontFamily: "var(--font-jakarta)" }}>
                Little Minds
              </span>
              <span className="block text-[10px] text-[#4F6465] uppercase tracking-wide leading-tight">
                Pediatric Neurology
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#4F6465] hover:bg-[#DDF3F1] hover:text-[#146C6E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E]"
            aria-label="Close navigation menu"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Nav Links */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          <ul className="space-y-1" role="list">
            {NAV_LINKS.map((link, index) => {
              const isActive =
                link.href === "/"
                  ? currentPath === "/"
                  : currentPath.startsWith(link.href);
              return (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 + 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className={`flex items-center px-4 py-3.5 rounded-xl text-base font-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] ${
                      isActive
                        ? "bg-[#DDF3F1] text-[#146C6E] font-600"
                        : "text-[#163334] hover:bg-[#DDF3F1]/60 hover:text-[#146C6E]"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                </motion.li>
              );
            })}
          </ul>
        </div>

        {/* Bottom Actions */}
        <div className="px-4 pb-6 pt-2 border-t border-[#DCE8E7] space-y-3">
          <a
            href={CLINIC.contact.phoneHref}
            className="flex items-center gap-3 w-full px-4 py-3.5 rounded-xl border border-[#DCE8E7] text-[#4F6465] hover:border-[#146C6E] hover:text-[#146C6E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E]"
          >
            <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
            <div>
              <span className="block text-xs text-[#7A8D8E] uppercase tracking-wide">Call Us</span>
              <span className="block text-sm font-600">{CLINIC.contact.phone}</span>
            </div>
          </a>
          <Link
            href="/appointment"
            onClick={onClose}
            className="flex items-center justify-center gap-2 w-full px-4 py-3.5 bg-[#146C6E] text-white rounded-xl font-600 text-sm hover:bg-[#0F595B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] focus-visible:ring-offset-2"
          >
            <CalendarCheck className="w-4 h-4" aria-hidden="true" />
            Book Appointment
          </Link>
        </div>
      </motion.nav>
    </>
  );
}
