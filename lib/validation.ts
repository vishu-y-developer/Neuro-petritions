// ============================================================
// lib/validation.ts
// Zod schemas for forms
// ============================================================

import { z } from "zod";

// Indian mobile number: starts with 6-9, followed by 9 digits
const indianPhoneRegex = /^[6-9]\d{9}$/;

export const appointmentSchema = z.object({
  parentName: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name is too long"),
  childName: z
    .string()
    .min(2, "Child's name must be at least 2 characters")
    .max(100, "Name is too long"),
  childAge: z
    .string()
    .min(1, "Please provide the child's age"),
  phone: z
    .string()
    .regex(indianPhoneRegex, "Please enter a valid 10-digit Indian mobile number"),
  email: z
    .string()
    .email("Please enter a valid email address"),
  consultationType: z.enum(
    ["in-clinic", "follow-up", "teleconsultation", "second-opinion"],
    { message: "Please select a consultation type" }
  ),
  preferredDate: z
    .string()
    .min(1, "Please select a preferred date")
    .refine((date) => {
      const selected = new Date(date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return selected >= today;
    }, "Date cannot be in the past"),
  preferredTime: z
    .string()
    .min(1, "Please select a preferred time slot"),
  concern: z
    .string()
    .min(20, "Please provide at least 20 characters describing the main concern")
    .max(1000, "Please limit to 1000 characters"),
  existingDiagnosis: z.string().max(500).optional(),
  consent: z.literal(true, {
    message: "You must agree to proceed",
  }),
  privacyAck: z.literal(true, {
    message: "You must acknowledge the privacy notice",
  }),
});

export type AppointmentFormData = z.infer<typeof appointmentSchema>;

export const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name is too long"),
  email: z
    .string()
    .email("Please enter a valid email address"),
  phone: z
    .string()
    .regex(indianPhoneRegex, "Please enter a valid 10-digit Indian mobile number")
    .optional()
    .or(z.literal("")),
  subject: z
    .string()
    .min(3, "Subject must be at least 3 characters")
    .max(200, "Subject is too long"),
  message: z
    .string()
    .min(20, "Message must be at least 20 characters")
    .max(2000, "Please limit your message to 2000 characters"),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

export type NewsletterFormData = z.infer<typeof newsletterSchema>;
