import Link from "next/link";
import { Brain, Phone, Mail, MapPin, Clock } from "lucide-react";
import { CLINIC, NAV_LINKS } from "@/lib/constants";
import { services } from "@/data/services";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      label: "Facebook",
      href: CLINIC.social.facebook,
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
        </svg>
      ),
    },
    {
      label: "Twitter / X",
      href: CLINIC.social.twitter,
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      label: "Instagram",
      href: CLINIC.social.instagram,
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      href: CLINIC.social.linkedin,
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
    {
      label: "YouTube",
      href: CLINIC.social.youtube,
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.518 3.5 12 3.5 12 3.5s-7.518 0-9.388.553a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.87.553 9.388.553 9.388.553s7.518 0 9.388-.553a3.002 3.002 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="bg-[#203234] text-white" role="contentinfo">
      {/* Portfolio disclaimer banner */}
      <div className="bg-[#246967]/30 border-b border-white/10">
        <div className="container-clinic py-2">
          <p className="text-center text-xs text-white/60">
            ⚠ This website is a fictional portfolio project created for demonstration purposes. It does not represent a real medical provider.
          </p>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-clinic py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4 group w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C8D8B] rounded-lg">
              <div className="w-9 h-9 bg-gradient-to-br from-[#3C8D8B] to-[#246967] rounded-xl flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <div>
                <span className="block text-sm font-700 text-white leading-tight" style={{ fontFamily: "var(--font-jakarta)" }}>Little Minds</span>
                <span className="block text-[10px] text-white/50 uppercase tracking-wide leading-tight">Pediatric Neurology Centre</span>
              </div>
            </Link>
            <p className="text-sm text-white/60 leading-relaxed mb-5">
              Compassionate, evidence-based pediatric neurological care for children and families in New Delhi.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[#3C8D8B] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C8D8B]"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-700 text-white uppercase tracking-wider mb-4">Navigation</h3>
            <ul className="space-y-2.5" role="list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-[#3C8D8B] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#3C8D8B] rounded"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/appointment" className="text-sm text-[#3C8D8B] hover:text-[#4fa8a6] font-600 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#3C8D8B] rounded">
                  Book Appointment →
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-700 text-white uppercase tracking-wider mb-4">Services</h3>
            <ul className="space-y-2.5" role="list">
              {services.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-sm text-white/60 hover:text-[#3C8D8B] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#3C8D8B] rounded"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-700 text-white uppercase tracking-wider mb-4">Contact</h3>
            <ul className="space-y-3.5" role="list">
              <li>
                <a href={CLINIC.contact.phoneHref} className="flex gap-3 text-sm text-white/60 hover:text-[#3C8D8B] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#3C8D8B] rounded">
                  <Phone className="w-4 h-4 mt-0.5 shrink-0 text-[#3C8D8B]" aria-hidden="true" />
                  <span>{CLINIC.contact.phone}</span>
                </a>
              </li>
              <li>
                <a href={CLINIC.contact.emailHref} className="flex gap-3 text-sm text-white/60 hover:text-[#3C8D8B] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#3C8D8B] rounded">
                  <Mail className="w-4 h-4 mt-0.5 shrink-0 text-[#3C8D8B]" aria-hidden="true" />
                  <span className="break-all">{CLINIC.contact.email}</span>
                </a>
              </li>
              <li>
                <div className="flex gap-3 text-sm text-white/60">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#3C8D8B]" aria-hidden="true" />
                  <span>{CLINIC.contact.address}</span>
                </div>
              </li>
              <li>
                <div className="flex gap-3 text-sm text-white/60">
                  <Clock className="w-4 h-4 mt-0.5 shrink-0 text-[#3C8D8B]" aria-hidden="true" />
                  <div className="space-y-1">
                    {CLINIC.hours.map((h) => (
                      <div key={h.day}>
                        <span className="text-white/40">{h.day}:</span>{" "}
                        <span>{h.time}</span>
                      </div>
                    ))}
                    <p className="text-xs text-white/30 mt-1">*Demo clinic timings</p>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-clinic py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-white/40 text-center sm:text-left">
              © {currentYear} {CLINIC.name}. All rights reserved. Portfolio demo project.
            </p>
            <div className="flex items-center gap-4 flex-wrap justify-center">
              <Link href="/privacy-policy" className="text-xs text-white/40 hover:text-white/70 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#3C8D8B] rounded">
                Privacy Policy
              </Link>
              <Link href="/disclaimer" className="text-xs text-white/40 hover:text-white/70 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#3C8D8B] rounded">
                Medical Disclaimer
              </Link>
              <Link href="/appointment" className="text-xs text-white/40 hover:text-white/70 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#3C8D8B] rounded">
                Book Appointment
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
