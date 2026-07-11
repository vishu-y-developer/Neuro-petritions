"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Brain } from "lucide-react";
import { NAV_LINKS, CLINIC } from "@/lib/constants";
import { MobileNav } from "./MobileNav";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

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
            ? "bg-[#FFFDF9]/95 backdrop-blur-md border-b border-[#DCE8E7] shadow-sm"
            : "bg-[#FFFDF9]/90 backdrop-blur-sm"
        }`}
        role="banner"
      >
        <div className="container-clinic">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] rounded-lg"
              aria-label={`${CLINIC.name} — Home`}
            >
              <div className="w-9 h-9 bg-gradient-to-br from-[#146C6E] to-[#0F595B] rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
                <Brain className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <div className="hidden sm:block">
                <span className="block text-[15px] font-800 text-[#163334] leading-tight" style={{ fontFamily: "var(--font-jakarta)" }}>
                  Little Minds
                </span>
                <span className="block text-[10px] font-500 text-[#4F6465] tracking-wide uppercase leading-tight">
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
                    className={`relative px-3.5 py-2 text-sm font-500 rounded-lg transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] ${
                      isActive
                        ? "text-[#146C6E] bg-[#DDF3F1]"
                        : "text-[#4F6465] hover:text-[#146C6E] hover:bg-[#DDF3F1]/60"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-[#146C6E] rounded-full"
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
                className="flex items-center gap-2 text-sm text-[#4F6465] hover:text-[#146C6E] transition-colors font-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] rounded-lg px-2 py-1"
                aria-label={`Call clinic: ${CLINIC.contact.phone}`}
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{CLINIC.contact.phone}</span>
              </a>
              <ThemeToggle />
              <Link
                href="/appointment"
                className="px-5 py-2.5 bg-[#146C6E] text-white text-sm font-600 rounded-xl hover:bg-[#0F595B] hover:translate-y-[-1px] active:translate-y-[0px] transition-all duration-200 shadow-md hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] focus-visible:ring-offset-2"
              >
                Book Appointment
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center gap-2">
              <ThemeToggle />
              <button
                className="p-2 rounded-xl text-[#163334] hover:bg-[#DDF3F1] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E]"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
              >
                <Menu className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>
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
