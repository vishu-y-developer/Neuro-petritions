import Link from "next/link";
import type { Metadata } from "next";
import { Brain, Home, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found | Little Minds Clinic",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5FAF9] via-[#FFFDF9] to-[#F2F7FC] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-[#146C6E] to-[#0F595B] rounded-2xl flex items-center justify-center shadow-lg border border-white/20">
            <Brain className="w-8 h-8 text-white" aria-hidden="true" />
          </div>
        </div>

        {/* Error code */}
        <p className="text-7xl font-800 gradient-text mb-3" style={{ fontFamily: "var(--font-jakarta)" }} aria-label="Error 404">
          404
        </p>

        {/* Heading */}
        <h1 className="text-2xl font-700 text-[#163334] mb-3" style={{ fontFamily: "var(--font-jakarta)" }}>
          Page not found
        </h1>
        <p className="text-base text-[#4F6465] leading-relaxed mb-8">
          The page you are looking for doesn&apos;t exist or may have been moved. Let us help you find what you need.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#146C6E] text-white rounded-xl font-600 text-sm hover:bg-[#0F595B] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] focus-visible:ring-offset-2 shadow-md hover:shadow-lg"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            Go to Home
          </Link>
          <Link
            href="/appointment"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#DCE8E7] bg-white text-[#163334] rounded-xl font-600 text-sm hover:border-[#146C6E] hover:text-[#146C6E] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] focus-visible:ring-offset-2 shadow-sm hover:shadow-md"
          >
            Book Appointment
          </Link>
        </div>

        {/* Helpful links */}
        <div className="mt-8 pt-6 border-t border-[#DCE8E7]">
          <p className="text-xs text-[#7A8D8E] mb-3">You may be looking for:</p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              { label: "Services", href: "/services" },
              { label: "Conditions", href: "/conditions" },
              { label: "Resources", href: "/resources" },
              { label: "Contact", href: "/contact" },
            ].map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="text-xs px-3 py-1.5 bg-white border border-[#DCE8E7] rounded-lg text-[#4F6465] hover:text-[#146C6E] hover:border-[#146C6E]/40 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] shadow-sm hover:shadow-md"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
