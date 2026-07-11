// ============================================================
// data/testimonials.ts
// Sample fictional testimonials — clearly labeled as demo content
// ============================================================

export interface Testimonial {
  id: string;
  initials: string;
  parentLabel: string;
  childAgeRange: string;
  serviceType: string;
  rating: number;
  text: string;
}

/**
 * IMPORTANT: These testimonials are entirely fictional and created
 * for portfolio demonstration purposes only. They must be replaced
 * with verified patient feedback before any real-world deployment.
 */
export const testimonials: Testimonial[] = [
  {
    id: "t1",
    initials: "R.S.",
    parentLabel: "Parent",
    childAgeRange: "5 years",
    serviceType: "Pediatric Neurology Consultation",
    rating: 5,
    text: "The consultation was calm, thorough, and reassuring. Dr. Mehta took the time to explain everything in language we could understand, and our daughter felt completely at ease throughout. We left with clear answers and a plan we felt confident about.",
  },
  {
    id: "t2",
    initials: "A.K.",
    parentLabel: "Parent",
    childAgeRange: "8 years",
    serviceType: "Epilepsy & Seizure Care",
    rating: 5,
    text: "After our son's first seizure, we were frightened and confused. The team at Little Minds helped us understand what had happened, what to watch for, and exactly when to seek emergency help. That guidance made a real difference to how we managed things at home.",
  },
  {
    id: "t3",
    initials: "P.M.",
    parentLabel: "Parent",
    childAgeRange: "3 years",
    serviceType: "Developmental Assessment",
    rating: 5,
    text: "We had been worried about our child's speech and motor development for a while. The developmental assessment was detailed, and the team was patient with our child from start to finish. We were connected with the right therapists, and the progress since has been encouraging.",
  },
];

export const testimonialsDisclaimer =
  "The testimonials above are fictional sample content created for portfolio demonstration purposes. They do not represent real patients or outcomes. All patient testimonials must be obtained with consent and clearly attributed before real-world use.";
