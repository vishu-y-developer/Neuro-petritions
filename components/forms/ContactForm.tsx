"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactFormData } from "@/lib/validation";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";

const inputClass =
  "w-full px-4 py-2.5 border border-[#DCE8E7] rounded-xl text-sm text-[#163334] placeholder:text-[#7A8D8E] focus:outline-none focus:ring-2 focus:ring-[#146C6E] focus:border-transparent bg-white transition-colors shadow-sm";
const inputErrorClass = "border-[#F47C6C] focus:ring-[#F47C6C]";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1.5 text-xs text-[#F47C6C] flex items-center gap-1" role="alert">
      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (_data: ContactFormData) => {
    setStatus("loading");
    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="text-center py-10">
        <div className="w-14 h-14 bg-[#DDF3F1] rounded-2xl flex items-center justify-center mx-auto mb-4 border border-[#BFD7D5]/40 shadow-sm">
          <CheckCircle className="w-7 h-7 text-[#146C6E]" aria-hidden="true" />
        </div>
        <h3 className="text-lg font-700 text-[#163334] mb-2" style={{ fontFamily: "var(--font-jakarta)" }}>Message received</h3>
        <p className="text-sm text-[#4F6465] mb-4">We will respond within 1–2 business days. For urgent matters, please call us directly.</p>
        <p className="text-xs text-[#7A8D8E] italic mb-4">Demo only — no data was sent.</p>
        <button
          onClick={() => setStatus("idle")}
          className="px-4 py-2 bg-[#146C6E] text-white rounded-xl text-sm font-600 hover:bg-[#0F595B] hover:translate-y-[-1px] active:translate-y-[0px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] focus-visible:ring-offset-2 shadow-md hover:shadow-lg"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Contact form"
      className="space-y-4"
    >
      <div>
        <label htmlFor="contact-name" className="block text-sm font-600 text-[#163334] mb-1.5">
          Name <span className="text-[#F47C6C]" aria-label="required">*</span>
        </label>
        <input
          id="contact-name"
          type="text"
          autoComplete="name"
          className={`${inputClass} ${errors.name ? inputErrorClass : ""}`}
          placeholder="Your full name"
          {...register("name")}
          aria-invalid={!!errors.name}
        />
        <FieldError message={errors.name?.message} />
      </div>

      <div>
        <label htmlFor="contact-email" className="block text-sm font-600 text-[#163334] mb-1.5">
          Email <span className="text-[#F47C6C]" aria-label="required">*</span>
        </label>
        <input
          id="contact-email"
          type="email"
          autoComplete="email"
          className={`${inputClass} ${errors.email ? inputErrorClass : ""}`}
          placeholder="your@email.com"
          {...register("email")}
          aria-invalid={!!errors.email}
        />
        <FieldError message={errors.email?.message} />
      </div>

      <div>
        <label htmlFor="contact-phone" className="block text-sm font-600 text-[#163334] mb-1.5">Phone (Optional)</label>
        <input
          id="contact-phone"
          type="tel"
          autoComplete="tel"
          className={`${inputClass} ${errors.phone ? inputErrorClass : ""}`}
          placeholder="10-digit mobile number"
          {...register("phone")}
          aria-invalid={!!errors.phone}
        />
        <FieldError message={errors.phone?.message} />
      </div>

      <div>
        <label htmlFor="contact-subject" className="block text-sm font-600 text-[#163334] mb-1.5">
          Subject <span className="text-[#F47C6C]" aria-label="required">*</span>
        </label>
        <input
          id="contact-subject"
          type="text"
          className={`${inputClass} ${errors.subject ? inputErrorClass : ""}`}
          placeholder="Brief subject of your enquiry"
          {...register("subject")}
          aria-invalid={!!errors.subject}
        />
        <FieldError message={errors.subject?.message} />
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-600 text-[#163334] mb-1.5">
          Message <span className="text-[#F47C6C]" aria-label="required">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          className={`${inputClass} resize-none ${errors.message ? inputErrorClass : ""}`}
          placeholder="Your message or enquiry..."
          {...register("message")}
          aria-invalid={!!errors.message}
        />
        <FieldError message={errors.message?.message} />
      </div>

      {status === "error" && (
        <div className="p-4 bg-[#FFF5F0] border border-[#F47C6C]/30 rounded-xl flex items-start gap-3" role="alert">
          <AlertCircle className="w-5 h-5 text-[#F47C6C] shrink-0" aria-hidden="true" />
          <p className="text-sm text-[#4F6465]">Something went wrong. Please try again or call us directly.</p>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting || status === "loading"}
        className="w-full py-3 bg-[#146C6E] text-white rounded-xl font-600 text-sm hover:bg-[#0F595B] hover:translate-y-[-1px] active:translate-y-[0px] transition-all duration-200 shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] focus-visible:ring-offset-2"
        aria-busy={isSubmitting || status === "loading"}
      >
        {(isSubmitting || status === "loading") ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          "Send Message"
        )}
      </button>
    </form>
  );
}
