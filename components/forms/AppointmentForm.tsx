"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { appointmentSchema, type AppointmentFormData } from "@/lib/validation";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";

const consultationTypes = [
  { value: "in-clinic", label: "In-Clinic Consultation" },
  { value: "follow-up", label: "Follow-Up Consultation" },
  { value: "teleconsultation", label: "Teleconsultation Enquiry" },
  { value: "second-opinion", label: "Second Opinion" },
];

const timeSlots = [
  "9:00 AM – 10:00 AM",
  "10:00 AM – 11:00 AM",
  "11:00 AM – 12:00 PM",
  "12:00 PM – 1:00 PM",
  "2:00 PM – 3:00 PM",
  "3:00 PM – 4:00 PM",
  "4:00 PM – 5:00 PM",
  "5:00 PM – 6:00 PM",
];

const childAgeOptions = [
  "Under 1 year",
  "1–2 years",
  "3–5 years",
  "6–8 years",
  "9–12 years",
  "13–15 years",
  "16–18 years",
];

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1.5 text-xs text-[#C85B5B] flex items-center gap-1" role="alert">
      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

function Label({ htmlFor, children, required }: { htmlFor: string; children: React.ReactNode; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-600 text-[#203234] mb-1.5">
      {children}
      {required && <span className="text-[#C85B5B] ml-0.5" aria-label="required">*</span>}
    </label>
  );
}

const inputClass = "w-full px-4 py-2.5 border border-[#DDEAE8] rounded-xl text-sm text-[#203234] placeholder:text-[#8fa5a8] focus:outline-none focus:ring-2 focus:ring-[#3C8D8B] focus:border-transparent bg-white transition-colors";
const inputErrorClass = "border-[#C85B5B] focus:ring-[#C85B5B]";

export function AppointmentForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentFormData>({
    resolver: zodResolver(appointmentSchema),
  });

  const onSubmit = async (data: AppointmentFormData) => {
    setStatus("loading");
    try {
      // Simulate API call — connect to Resend/Formspree/etc. here
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // In production: POST to /api/appointment or a third-party service
      // See README for integration instructions
      console.info("Appointment request submitted (demo mode — no data sent)");
      
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="text-center py-12 px-6">
        <div className="w-16 h-16 bg-[#EAF7F4] rounded-2xl flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-[#3C8C68]" aria-hidden="true" />
        </div>
        <h3 className="text-xl font-700 text-[#203234] mb-2" style={{ fontFamily: "var(--font-jakarta)" }}>
          Request received
        </h3>
        <p className="text-sm text-[#5E7072] mb-6 max-w-sm mx-auto leading-relaxed">
          Thank you for your appointment request. Our team will contact you within 1–2 business days to confirm availability.
        </p>
        <p className="text-xs text-[#8fa5a8] mb-5 italic">
          This is a demo submission. No actual data was sent or stored.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="px-5 py-2.5 bg-[#3C8D8B] text-white rounded-xl text-sm font-600 hover:bg-[#246967] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C8D8B] focus-visible:ring-offset-2"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Appointment request form"
    >
      {/* Privacy notice */}
      <div className="mb-6 p-4 bg-[#EAF4FA] border border-[#3C8D8B]/20 rounded-xl">
        <p className="text-xs text-[#5E7072] leading-relaxed">
          <strong className="text-[#203234]">Please note:</strong> Submitting this form does not confirm an appointment. The clinic team will contact you to verify availability. Please avoid submitting emergency or highly sensitive medical information through this form.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Parent Name */}
        <div>
          <Label htmlFor="parentName" required>Parent / Guardian Name</Label>
          <input
            id="parentName"
            type="text"
            autoComplete="name"
            className={`${inputClass} ${errors.parentName ? inputErrorClass : ""}`}
            placeholder="Your full name"
            {...register("parentName")}
            aria-describedby={errors.parentName ? "parentName-error" : undefined}
            aria-invalid={!!errors.parentName}
          />
          <FieldError message={errors.parentName?.message} />
        </div>

        {/* Child Name */}
        <div>
          <Label htmlFor="childName" required>Child&apos;s Name</Label>
          <input
            id="childName"
            type="text"
            className={`${inputClass} ${errors.childName ? inputErrorClass : ""}`}
            placeholder="Child's first name"
            {...register("childName")}
            aria-invalid={!!errors.childName}
          />
          <FieldError message={errors.childName?.message} />
        </div>

        {/* Child Age */}
        <div>
          <Label htmlFor="childAge" required>Child&apos;s Age</Label>
          <select
            id="childAge"
            className={`${inputClass} ${errors.childAge ? inputErrorClass : ""}`}
            {...register("childAge")}
            aria-invalid={!!errors.childAge}
          >
            <option value="">Select age range</option>
            {childAgeOptions.map((age) => (
              <option key={age} value={age}>{age}</option>
            ))}
          </select>
          <FieldError message={errors.childAge?.message} />
        </div>

        {/* Phone */}
        <div>
          <Label htmlFor="phone" required>Phone Number</Label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            className={`${inputClass} ${errors.phone ? inputErrorClass : ""}`}
            placeholder="10-digit Indian mobile number"
            {...register("phone")}
            aria-invalid={!!errors.phone}
          />
          <FieldError message={errors.phone?.message} />
        </div>

        {/* Email */}
        <div className="sm:col-span-2">
          <Label htmlFor="email" required>Email Address</Label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={`${inputClass} ${errors.email ? inputErrorClass : ""}`}
            placeholder="your@email.com"
            {...register("email")}
            aria-invalid={!!errors.email}
          />
          <FieldError message={errors.email?.message} />
        </div>

        {/* Consultation Type */}
        <div>
          <Label htmlFor="consultationType" required>Consultation Type</Label>
          <select
            id="consultationType"
            className={`${inputClass} ${errors.consultationType ? inputErrorClass : ""}`}
            {...register("consultationType")}
            aria-invalid={!!errors.consultationType}
          >
            <option value="">Select type</option>
            {consultationTypes.map(({ value, label }) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
          <FieldError message={errors.consultationType?.message} />
        </div>

        {/* Preferred Date */}
        <div>
          <Label htmlFor="preferredDate" required>Preferred Date</Label>
          <input
            id="preferredDate"
            type="date"
            min={new Date().toISOString().split("T")[0]}
            className={`${inputClass} ${errors.preferredDate ? inputErrorClass : ""}`}
            {...register("preferredDate")}
            aria-invalid={!!errors.preferredDate}
          />
          <FieldError message={errors.preferredDate?.message} />
        </div>

        {/* Preferred Time */}
        <div>
          <Label htmlFor="preferredTime" required>Preferred Time</Label>
          <select
            id="preferredTime"
            className={`${inputClass} ${errors.preferredTime ? inputErrorClass : ""}`}
            {...register("preferredTime")}
            aria-invalid={!!errors.preferredTime}
          >
            <option value="">Select time slot</option>
            {timeSlots.map((slot) => (
              <option key={slot} value={slot}>{slot}</option>
            ))}
          </select>
          <FieldError message={errors.preferredTime?.message} />
        </div>

        {/* Main Concern */}
        <div className="sm:col-span-2">
          <Label htmlFor="concern" required>Main Concern</Label>
          <textarea
            id="concern"
            rows={4}
            className={`${inputClass} resize-none ${errors.concern ? inputErrorClass : ""}`}
            placeholder="Please describe the main reason for this appointment request (minimum 20 characters)..."
            {...register("concern")}
            aria-invalid={!!errors.concern}
          />
          <FieldError message={errors.concern?.message} />
        </div>

        {/* Existing Diagnosis */}
        <div className="sm:col-span-2">
          <Label htmlFor="existingDiagnosis">Existing Diagnosis (Optional)</Label>
          <input
            id="existingDiagnosis"
            type="text"
            className={inputClass}
            placeholder="If your child already has a diagnosis, please mention it here"
            {...register("existingDiagnosis")}
          />
        </div>

        {/* File Upload Placeholder */}
        <div className="sm:col-span-2">
          <Label htmlFor="medicalReport">Medical Report Upload (Optional)</Label>
          <div className="border-2 border-dashed border-[#DDEAE8] rounded-xl p-6 text-center bg-[#FCFDFD]">
            <p className="text-sm text-[#8fa5a8]">
              File upload will be available after connecting a backend service.
            </p>
            <p className="text-xs text-[#8fa5a8] mt-1 italic">
              Please bring physical copies or digital files on your device to the appointment.
            </p>
          </div>
        </div>

        {/* Consent */}
        <div className="sm:col-span-2">
          <div className="flex items-start gap-3">
            <input
              id="consent"
              type="checkbox"
              className="mt-0.5 w-4 h-4 rounded border-[#DDEAE8] text-[#3C8D8B] focus:ring-[#3C8D8B] cursor-pointer"
              {...register("consent")}
              aria-invalid={!!errors.consent}
            />
            <label htmlFor="consent" className="text-sm text-[#5E7072] cursor-pointer leading-relaxed">
              I understand that submitting this form does not confirm an appointment. The clinic will contact me to verify availability and scheduling. <span className="text-[#C85B5B]">*</span>
            </label>
          </div>
          <FieldError message={errors.consent?.message} />
        </div>

        {/* Privacy Acknowledgement */}
        <div className="sm:col-span-2">
          <div className="flex items-start gap-3">
            <input
              id="privacyAck"
              type="checkbox"
              className="mt-0.5 w-4 h-4 rounded border-[#DDEAE8] text-[#3C8D8B] focus:ring-[#3C8D8B] cursor-pointer"
              {...register("privacyAck")}
              aria-invalid={!!errors.privacyAck}
            />
            <label htmlFor="privacyAck" className="text-sm text-[#5E7072] cursor-pointer leading-relaxed">
              I have read and understood the{" "}
              <a href="/privacy-policy" className="text-[#3C8D8B] underline hover:text-[#246967]" target="_blank" rel="noopener noreferrer">
                Privacy Policy
              </a>{" "}
              and consent to the clinic using the information provided to respond to my enquiry. <span className="text-[#C85B5B]">*</span>
            </label>
          </div>
          <FieldError message={errors.privacyAck?.message} />
        </div>
      </div>

      {/* Error state */}
      {status === "error" && (
        <div className="mt-4 p-4 bg-[#FEF2F2] border border-[#C85B5B]/30 rounded-xl flex items-start gap-3" role="alert">
          <AlertCircle className="w-5 h-5 text-[#C85B5B] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-sm font-600 text-[#7f1d1d]">Submission failed</p>
            <p className="text-xs text-[#991b1b] mt-0.5">
              There was an error submitting your request. Please try again or contact the clinic directly by phone.
            </p>
          </div>
        </div>
      )}

      {/* Submit */}
      <div className="mt-6">
        <button
          type="submit"
          disabled={isSubmitting || status === "loading"}
          className="w-full sm:w-auto px-8 py-3 bg-[#3C8D8B] text-white rounded-xl font-600 text-sm hover:bg-[#246967] transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C8D8B] focus-visible:ring-offset-2"
          aria-busy={isSubmitting || status === "loading"}
        >
          {(isSubmitting || status === "loading") ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              Submitting…
            </>
          ) : (
            "Submit Appointment Request"
          )}
        </button>
      </div>

      <p className="mt-3 text-xs text-[#8fa5a8]">
        Fields marked with <span className="text-[#C85B5B]">*</span> are required.
      </p>
    </form>
  );
}
