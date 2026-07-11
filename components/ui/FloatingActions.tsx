"use client";

import Link from "next/link";
import { Phone, MessageCircle, CalendarCheck } from "lucide-react";
import { CLINIC } from "@/lib/constants";

export function FloatingActions() {
  return (
    <div
      className="fixed bottom-6 right-4 z-40 flex flex-col gap-3 sm:bottom-8 sm:right-6"
      aria-label="Quick contact actions"
    >
      {/* WhatsApp */}
      <a
        href={CLINIC.contact.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-0 sm:gap-2 justify-center w-12 h-12 sm:w-auto sm:h-auto sm:px-4 sm:py-2.5 bg-[#25D366] text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline text-sm font-600 whitespace-nowrap">WhatsApp</span>
      </a>

      {/* Call (mobile only) */}
      <a
        href={CLINIC.contact.phoneHref}
        className="flex sm:hidden items-center justify-center w-12 h-12 bg-[#203234] text-white rounded-full shadow-lg hover:shadow-xl hover:bg-[#3C8D8B] transition-all duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C8D8B] focus-visible:ring-offset-2"
        aria-label={`Call clinic: ${CLINIC.contact.phone}`}
      >
        <Phone className="w-5 h-5" aria-hidden="true" />
      </a>

      {/* Book Appointment */}
      <Link
        href="/appointment"
        className="group flex items-center gap-0 sm:gap-2 justify-center w-12 h-12 sm:w-auto sm:h-auto sm:px-4 sm:py-2.5 bg-[#3C8D8B] text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:bg-[#246967] hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C8D8B] focus-visible:ring-offset-2"
        aria-label="Book an appointment"
      >
        <CalendarCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline text-sm font-600 whitespace-nowrap">Book</span>
      </Link>
    </div>
  );
}
