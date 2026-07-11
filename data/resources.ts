// ============================================================
// data/resources.ts
// Educational articles and resources
// ============================================================

export interface Resource {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingTime: number; // in minutes
  publishedDate: string;
  lastReviewed: string;
  tags: string[];
  featured?: boolean;
  content?: ResourceContent;
}

export interface ResourceContent {
  introduction: string;
  sections: ResourceSection[];
  relatedSlugs: string[];
}

export interface ResourceSection {
  heading: string;
  body: string;
  isCallout?: boolean;
  calloutType?: "info" | "warning" | "emergency";
}

export const resourceCategories = [
  "Development",
  "Seizures",
  "Headaches",
  "Parenting Support",
  "School & Learning",
  "Clinic Preparation",
];

export const resources: Resource[] = [
  {
    id: "r1",
    slug: "understanding-developmental-milestones",
    title: "Understanding Developmental Milestones",
    excerpt:
      "A guide for parents on what developmental milestones mean, how to track them, and when to seek professional guidance.",
    category: "Development",
    readingTime: 6,
    publishedDate: "2024-08-10",
    lastReviewed: "2025-01-15",
    tags: ["development", "milestones", "toddlers", "infants"],
    featured: true,
    content: {
      introduction:
        "Every child develops at their own pace. Developmental milestones are a general guide to the skills most children can perform at a particular age — not a strict timetable that every child must follow. Understanding what milestones mean, and when to seek expert guidance, can help you support your child effectively.",
      sections: [
        {
          heading: "What Are Developmental Milestones?",
          body: "Developmental milestones describe a range of skills and behaviors that most children achieve within a typical age window. They cover four main areas: gross motor skills (large movements such as rolling and walking), fine motor skills (hand and finger coordination), language and communication (speaking and understanding), and social and emotional development (interacting with others and expressing emotions).",
        },
        {
          heading: "Why Milestones Matter",
          body: "Milestones serve as reference points to help parents and healthcare professionals identify whether a child's development is progressing as expected. They are not meant to create anxiety — rather, they help clinicians identify children who may benefit from early support. Early intervention, when indicated, is generally more effective than waiting.",
        },
        {
          heading: "Key Milestones by Age Group",
          body: "By 3 months, most babies hold their head up, follow a face with their eyes, and respond to familiar voices. By 6 months, many babies can sit with support and reach for objects. By 12 months, most babies can pull to stand, say a few words, and understand simple instructions. By 2 years, most children can walk steadily, use two-word phrases, and point to familiar objects. By 3 years, most children can run, climb, speak in short sentences, and engage in simple play with others.",
        },
        {
          heading: "When to Seek Professional Guidance",
          body: "You should consult your child's pediatrician or a developmental specialist if your child does not seem to be reaching milestones in one or more areas, if they lose skills they had previously acquired, if you notice significant differences compared to other children of the same age, or if you simply have a concern — no matter how small it may seem. Parents know their children well, and your observations are valuable.",
          isCallout: true,
          calloutType: "info",
        },
        {
          heading: "What a Developmental Evaluation Involves",
          body: "A developmental evaluation involves gathering a detailed history of your child's development, observing how your child moves, communicates, and interacts, and sometimes using structured developmental questionnaires or assessments. The goal is not to label a child but to understand their individual profile of strengths and areas of support.",
        },
        {
          heading: "Supporting Development at Home",
          body: "Positive daily interactions are the most powerful support for development. Reading to your child from infancy, responding to their sounds and gestures, providing safe space for movement and play, and limiting passive screen time all contribute meaningfully to development. If therapy is recommended, home practice guided by a therapist amplifies progress.",
        },
      ],
      relatedSlugs: [
        "preparing-for-neurology-appointment",
        "supporting-child-motor-difficulties",
      ],
    },
  },
  {
    id: "r2",
    slug: "preparing-for-neurology-appointment",
    title: "Preparing for Your Child's Neurology Appointment",
    excerpt:
      "Practical tips on how to prepare before visiting a pediatric neurologist, including what to bring and what to expect.",
    category: "Clinic Preparation",
    readingTime: 5,
    publishedDate: "2024-09-03",
    lastReviewed: "2025-01-15",
    tags: ["appointment", "preparation", "first visit", "consultation"],
    featured: false,
  },
  {
    id: "r3",
    slug: "what-parents-should-record-during-seizure",
    title: "What Parents Should Record During a Suspected Seizure",
    excerpt:
      "A practical guide on how to stay safe and what to observe and record during a suspected seizure episode in your child.",
    category: "Seizures",
    readingTime: 4,
    publishedDate: "2024-10-12",
    lastReviewed: "2025-01-15",
    tags: ["seizures", "epilepsy", "safety", "first aid", "what to do"],
    featured: false,
  },
  {
    id: "r4",
    slug: "childhood-headaches-patterns-and-warning-signs",
    title: "Childhood Headaches: Common Patterns and Warning Signs",
    excerpt:
      "Understanding the types of headaches children commonly experience, including migraine, and which symptoms require urgent attention.",
    category: "Headaches",
    readingTime: 5,
    publishedDate: "2024-11-05",
    lastReviewed: "2025-01-15",
    tags: ["headache", "migraine", "children", "red flags", "triggers"],
    featured: false,
  },
  {
    id: "r5",
    slug: "supporting-child-motor-difficulties",
    title: "Supporting a Child with Motor Difficulties",
    excerpt:
      "Guidance for parents on how to support a child experiencing gross or fine motor difficulties at home and in educational settings.",
    category: "Parenting Support",
    readingTime: 6,
    publishedDate: "2024-12-01",
    lastReviewed: "2025-01-15",
    tags: ["motor skills", "physiotherapy", "parenting", "support", "school"],
    featured: false,
  },
  {
    id: "r6",
    slug: "questions-to-ask-pediatric-neurology-consultation",
    title: "Questions to Ask During a Pediatric Neurology Consultation",
    excerpt:
      "A curated list of helpful questions parents can bring to a neurology consultation to make the most of the appointment.",
    category: "Clinic Preparation",
    readingTime: 4,
    publishedDate: "2025-01-08",
    lastReviewed: "2025-01-15",
    tags: ["consultation", "appointment", "questions", "parent guide"],
    featured: false,
  },
];

export function getResourceBySlug(slug: string): Resource | undefined {
  return resources.find((r) => r.slug === slug);
}

export function getFeaturedResource(): Resource | undefined {
  return resources.find((r) => r.featured);
}

export function getResourcesByCategory(category: string): Resource[] {
  return resources.filter((r) => r.category === category);
}
