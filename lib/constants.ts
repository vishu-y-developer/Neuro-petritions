// ============================================================
// lib/constants.ts
// All static clinic configuration and contact information
// ============================================================

export const CLINIC = {
  name: "Little Minds Pediatric Neurology Centre",
  shortName: "Little Minds Clinic",
  tagline: "Compassionate Pediatric Neurology Care",
  doctor: {
    name: "Dr. Aarav Mehta",
    title: "Consultant Neuropediatrician & Pediatric Neurologist",
    qualifications: "MBBS, MD (Pediatrics), Fellowship in Pediatric Neurology",
    experience: "15+",
    languages: ["English", "Hindi"],
  },
  contact: {
    phone: "+91 98765 43210",
    phoneHref: "tel:+919876543210",
    whatsapp: "https://wa.me/919876543210",
    email: "care@littlemindsclinic.example",
    emailHref: "mailto:care@littlemindsclinic.example",
    address: "24 Wellness Avenue, Vasant Vihar, New Delhi – 110057, India",
    city: "New Delhi",
    state: "Delhi",
    country: "India",
    pin: "110057",
  },
  hours: [
    { day: "Monday – Friday", time: "9:00 AM – 6:00 PM" },
    { day: "Saturday", time: "9:00 AM – 2:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
  social: {
    facebook: "#",
    twitter: "#",
    instagram: "#",
    linkedin: "#",
    youtube: "#",
  },
} as const;

export const SITE = {
  url: "https://littlemindsclinic.example",
  name: CLINIC.name,
  description:
    "Compassionate pediatric neurology consultations for seizures, developmental concerns, headaches, movement disorders, and other childhood neurological conditions.",
  keywords: [
    "pediatric neurologist New Delhi",
    "child neurologist Delhi",
    "neuropediatrician",
    "pediatric seizure specialist",
    "developmental neurology consultation",
    "childhood epilepsy specialist",
    "pediatric headache specialist Delhi",
  ],
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Conditions", href: "/conditions" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
] as const;
