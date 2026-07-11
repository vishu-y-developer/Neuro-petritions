"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Brain } from "lucide-react";
import { NAV_LINKS, CLINIC } from "@/lib/constants";
import { MobileNav } from "./MobileNav";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when mobile nav is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md border-b border-[#DDEAE8] shadow-sm"
            : "bg-white/90 backdrop-blur-sm"
        }`}
        role="banner"
      >
        <div className="container-clinic">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C8D8B] rounded-lg"
              aria-label={`${CLINIC.name} — Home`}
            >
              <div className="w-9 h-9 bg-gradient-to-br from-[#3C8D8B] to-[#246967] rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
                <Brain className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <div className="hidden sm:block">
                <span className="block text-[15px] font-800 text-[#203234] leading-tight" style={{ fontFamily: "var(--font-jakarta)" }}>
                  Little Minds
                </span>
                <span className="block text-[10px] font-500 text-[#5E7072] tracking-wide uppercase leading-tight">
                  Pediatric Neurology Centre
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav
              className="hidden lg:flex items-center gap-1"
              aria-label="Main navigation"
            >
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-3.5 py-2 text-sm font-500 rounded-lg transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C8D8B] ${
                      isActive
                        ? "text-[#3C8D8B] bg-[#EAF7F4]"
                        : "text-[#5E7072] hover:text-[#3C8D8B] hover:bg-[#EAF7F4]/60"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-[#3C8D8B] rounded-full"
                        layoutId="nav-indicator"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Right Actions */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={CLINIC.contact.phoneHref}
                className="flex items-center gap-2 text-sm text-[#5E7072] hover:text-[#3C8D8B] transition-colors font-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C8D8B] rounded-lg px-2 py-1"
                aria-label={`Call clinic: ${CLINIC.contact.phone}`}
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{CLINIC.contact.phone}</span>
              </a>
              <Link
                href="/appointment"
                className="px-5 py-2.5 bg-[#3C8D8B] text-white text-sm font-600 rounded-xl hover:bg-[#246967] transition-all duration-200 shadow-sm hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C8D8B] focus-visible:ring-offset-2"
              >
                Book Appointment
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-xl text-[#203234] hover:bg-[#EAF7F4] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C8D8B]"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              <Menu className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <MobileNav
            isOpen={mobileOpen}
            onClose={() => setMobileOpen(false)}
            currentPath={pathname}
          />
        )}
      </AnimatePresence>

      {/* Spacer to prevent content from being hidden under fixed header */}
      <div className="h-16 lg:h-18" aria-hidden="true" />
    </>
  );
}
