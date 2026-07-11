# Little Minds Pediatric Neurology Centre — Website

> **Portfolio Project Notice:** This is a fictional website created for portfolio and demonstration purposes. It does not represent a real medical provider, real doctor, or real clinic. All names, qualifications, contact details, statistics, testimonials, and clinical information are sample content.

---

## Overview

A complete, production-ready Next.js website for a fictional pediatric neurology clinic. Built to demonstrate premium medical web design with full SEO, accessibility, responsive design, and form validation.

**Demo Clinic:** Little Minds Pediatric Neurology Centre  
**Demo Doctor:** Dr. Aarav Mehta, Consultant Neuropediatrician  
**Demo Location:** New Delhi, India

---

## Features

- ✅ **Next.js 16** (App Router, TypeScript)
- ✅ **Tailwind CSS v4** design system
- ✅ **Framer Motion** animations (reduced-motion safe)
- ✅ **React Hook Form + Zod** form validation
- ✅ **13-section Home Page**
- ✅ **10 complete pages** (Home, About, Services, Conditions, Resources, Article, Appointment, Contact, Privacy, Disclaimer)
- ✅ **Custom 404 page**
- ✅ **Structured data** (MedicalClinic, Physician, FAQPage, Article schemas)
- ✅ **Sitemap + Robots** configuration
- ✅ **WCAG 2.1 AA** accessibility (semantic HTML, ARIA, keyboard nav, focus states)
- ✅ **Floating action buttons** (WhatsApp, Call, Book)
- ✅ **Emergency notices** throughout
- ✅ **Medical disclaimers** throughout
- ✅ **Responsive design** (320px → 1920px)
- ✅ **SEO metadata** for every page
- ✅ **API route** ready for email integration

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 16 | Framework |
| TypeScript | 5 | Type safety |
| Tailwind CSS | 4 | Styling |
| Framer Motion | 12 | Animations |
| Lucide React | latest | Icons |
| React Hook Form | 7 | Forms |
| Zod | 4 | Validation |
| clsx | latest | Classname utility |

---

## Folder Structure

```
app/
  about/page.tsx            # About the doctor
  services/page.tsx         # All services
  conditions/page.tsx       # All conditions
  resources/
    page.tsx               # Resource library
    [slug]/page.tsx        # Individual article
  contact/page.tsx          # Contact + map
  appointment/page.tsx      # Appointment request
  privacy-policy/page.tsx   # Privacy policy
  disclaimer/page.tsx       # Medical disclaimer
  api/appointment/route.ts  # Appointment API endpoint
  layout.tsx                # Root layout
  page.tsx                  # Home page
  globals.css               # Design system + base styles
  sitemap.ts                # Auto-generated sitemap
  robots.ts                 # Robots.txt
  not-found.tsx             # Custom 404

components/
  layout/
    Header.tsx              # Sticky nav with mobile menu
    MobileNav.tsx           # Full-screen mobile drawer
    Footer.tsx              # Multi-column footer
  sections/
    HeroSection.tsx         # Home hero
    ReassuranceStrip.tsx    # 4-point care strip
    WhenToConsult.tsx       # Warning signs section
    DoctorPreview.tsx       # Doctor intro preview
    ServicesPreview.tsx     # 6 service cards
    CareProcess.tsx         # 4-step process
    ConditionsSection.tsx   # Conditions grid
    WhyChooseUs.tsx         # 6 trust reasons (dark BG)
    TestimonialsSection.tsx # 3 testimonial cards
    ResourcesPreview.tsx    # 3 article previews
    FAQSection.tsx          # FAQ accordion
    FinalCTA.tsx            # Teal gradient CTA
  cards/
    ServiceCard.tsx
    ConditionCard.tsx
    TestimonialCard.tsx
    ResourceCard.tsx
  forms/
    AppointmentForm.tsx     # Full appointment form
    ContactForm.tsx         # Contact form
  ui/
    SectionHeading.tsx
    CTAButton.tsx (inline in components)
    FAQAccordion.tsx
    EmergencyNotice.tsx
    MedicalDisclaimer.tsx
    PageHero.tsx
    Breadcrumbs.tsx
    FloatingActions.tsx

data/
  services.ts               # 8 services
  conditions.ts             # 15 conditions
  testimonials.ts           # 3 sample testimonials
  faqs.ts                   # 10 FAQs
  resources.ts              # 6 articles

lib/
  constants.ts              # Clinic config
  validation.ts             # Zod schemas
  utils.ts                  # Helper functions
```

---

## Installation

```bash
# Clone or download the project
git clone <repo-url>
cd little-minds-clinic

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit http://localhost:3000

---

## Build & Production

```bash
npm run build
npm run start
```

---

## Environment Variables

Create a `.env.local` file for service integrations:

```env
# Email service (choose one)
RESEND_API_KEY=re_xxxxxxxxxxxx

# OR Formspree form ID
FORMSPREE_FORM_ID=xxxxxxxxxxx

# OR EmailJS (client-side — set in component)
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_xxx
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xxx
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=xxx

# Supabase (if using database)
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=xxx
```

No environment variables are required for the demo mode.

---

## Form Integration Guide

The appointment form at `/app/api/appointment/route.ts` is ready to connect to a real email service.

### Option 1: Resend (Recommended)

```bash
npm install resend
```

```typescript
// In app/api/appointment/route.ts
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

await resend.emails.send({
  from: "clinic@yourdomain.com",
  to: "doctor@yourclinic.com",
  subject: `New Appointment Request — ${data.parentName}`,
  html: `<p>Parent: ${data.parentName}</p>...`,
});
```

### Option 2: Formspree

Replace the form `onSubmit` in `AppointmentForm.tsx`:

```typescript
const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(data),
});
```

### Option 3: EmailJS (Client-side)

```bash
npm install @emailjs/browser
```

```typescript
import emailjs from "@emailjs/browser";

await emailjs.send(
  process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
  process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
  { ...data },
  process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
);
```

---

## Customization Guide

### Replace Doctor Information

Edit `lib/constants.ts`:

```typescript
export const CLINIC = {
  name: "Your Clinic Name",
  doctor: {
    name: "Dr. Your Name",
    qualifications: "MBBS, MD, ...",
    // ...
  },
  contact: {
    phone: "+91 XXXXX XXXXX",
    email: "your@email.com",
    address: "Your Address",
  },
};
```

### Replace Demo Content

- **Services:** Edit `data/services.ts`
- **Conditions:** Edit `data/conditions.ts`
- **FAQs:** Edit `data/faqs.ts`
- **Testimonials:** Replace `data/testimonials.ts` with real verified testimonials

### Add Doctor Photos

Place images in `public/images/`:
- `doctor-portrait.jpg` — Doctor's professional headshot
- `clinic-reception.jpg` — Clinic environment
- `consultation.jpg` — Consultation scene

Update components to use `next/image`:
```tsx
import Image from "next/image";

<Image
  src="/images/doctor-portrait.jpg"
  alt="Dr. Aarav Mehta — Consultant Neuropediatrician"
  width={400}
  height={500}
  priority
/>
```

### Connect Google Maps

In `app/contact/page.tsx`, replace the map placeholder with:
```tsx
<iframe
  src="https://www.google.com/maps/embed?pb=..."
  width="100%"
  height="100%"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  title="Clinic location"
/>
```

---

## Deployment (Vercel)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Add environment variables in Vercel dashboard
4. Click Deploy
5. Add custom domain in Vercel settings
6. Update DNS records at your domain registrar
7. SSL is automatically provisioned by Vercel
8. Test production forms after deployment
9. Submit sitemap to Google Search Console: `https://yourdomain.com/sitemap.xml`

---

## Local SEO Notes

For real-world local SEO, also complete:

- [ ] Verify Google Business Profile
- [ ] Add real clinic photos to GBP
- [ ] Ensure NAP consistency (Name, Address, Phone)
- [ ] List on Practo, Lybrate, JustDial, and similar Indian health directories
- [ ] Collect and respond to real patient reviews
- [ ] Create location-specific content

---

## Medical & Legal

- All content is educational only — not medical advice
- Testimonials must be replaced with verified, consented patient reviews
- Privacy policy must be reviewed by a legal professional before deployment
- Clinic must comply with applicable data protection and healthcare regulations
- No patient data should be stored without proper security and compliance measures

---

## Screenshots

[Add screenshots here after deployment]

---

## License

This is a portfolio demonstration project. Adapt freely for your own projects.

---

*Built with Next.js, Tailwind CSS, Framer Motion. Designed for premium medical web presence.*
