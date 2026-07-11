// ============================================================
// data/services.ts
// Service definitions for the clinic
// ============================================================

export interface Service {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  icon: string; // Lucide icon name
  color: string; // Tailwind background class
  forWhom: string;
  concerns: string[];
  evaluationDetails: string[];
  whatToBring: string[];
  description: string;
}

export const services: Service[] = [
  {
    id: "s1",
    slug: "pediatric-neurology-consultation",
    title: "Pediatric Neurology Consultation",
    shortDescription:
      "Comprehensive neurological evaluation for children with seizures, headaches, weakness, movement concerns, or developmental issues.",
    icon: "Brain",
    color: "bg-teal-50",
    forWhom:
      "Children of any age with suspected neurological symptoms or parental concerns about brain and nervous system development.",
    concerns: [
      "Recurrent seizures or suspected epilepsy",
      "Persistent or frequent headaches",
      "Unexplained weakness or fatigue",
      "Movement difficulties or tremors",
      "Developmental delay or regression",
      "Sudden behavioral changes",
      "Coordination or balance problems",
    ],
    evaluationDetails: [
      "Detailed history taking with the family",
      "Neurological examination of the child",
      "Review of previous investigations and reports",
      "Recommendations for further tests if required",
      "Discussion of findings in parent-friendly terms",
    ],
    whatToBring: [
      "Previous medical reports and investigation results",
      "List of current medications",
      "Notes or video recordings of concerning episodes",
      "Referral letter if applicable",
      "Parent's summary of the child's developmental history",
    ],
    description:
      "A pediatric neurology consultation provides a thorough, child-focused assessment of your child's neurological health. Dr. Mehta takes time to listen to both the child and the family before conducting a detailed examination. Each consultation is conducted in a calm, unhurried environment designed to help children feel at ease.",
  },
  {
    id: "s2",
    slug: "developmental-assessment",
    title: "Developmental Assessment",
    shortDescription:
      "Structured evaluation of motor, language, social, and cognitive milestones for children with developmental concerns.",
    icon: "TrendingUp",
    color: "bg-blue-50",
    forWhom:
      "Children with concerns about speech, motor skills, social communication, learning, or developmental milestones.",
    concerns: [
      "Speech and language delay",
      "Delayed motor milestones (sitting, walking)",
      "Social communication difficulties",
      "Intellectual or learning concerns",
      "Loss of previously acquired skills",
      "Feeding or sensory concerns",
      "Attention and behaviour difficulties",
    ],
    evaluationDetails: [
      "Structured developmental history",
      "Age-appropriate developmental screening",
      "Observation of the child's skills and behavior",
      "Review of school reports or therapy assessments if available",
      "Coordination with developmental pediatricians and therapists",
    ],
    whatToBring: [
      "Child's growth and immunization records",
      "School reports or teacher observations",
      "Previous therapy assessments",
      "Videos of the child at home and in social settings",
      "Completed developmental questionnaire (provided at booking)",
    ],
    description:
      "Children develop at their own pace, but sometimes early professional guidance can make a significant difference. A developmental assessment at Little Minds Clinic helps identify areas of strength and challenge, guiding appropriate support and interventions.",
  },
  {
    id: "s3",
    slug: "epilepsy-and-seizure-care",
    title: "Epilepsy & Seizure Care",
    shortDescription:
      "Specialized evaluation and ongoing management for children with seizures, suspected epilepsy, or unusual paroxysmal episodes.",
    icon: "Activity",
    color: "bg-purple-50",
    forWhom:
      "Children with first-time seizures, recurrent seizures, or episodes that may represent seizure activity.",
    concerns: [
      "First-time seizure episode",
      "Recurrent or uncontrolled seizures",
      "Absence spells or staring episodes",
      "Febrile seizures",
      "Medication review and adjustment",
      "Side effects from anti-seizure medications",
      "Seizure safety planning",
    ],
    evaluationDetails: [
      "Detailed history of each seizure type and pattern",
      "Neurological examination",
      "Review of EEG reports and MRI images",
      "Discussion of seizure diary findings",
      "Medication review and education",
      "Safety planning for home and school",
    ],
    whatToBring: [
      "Video recordings of seizure episodes if available",
      "EEG reports and brain imaging reports",
      "Current medication list and doses",
      "Seizure diary or written log of episodes",
      "Previous neurologist letters if applicable",
    ],
    description:
      "Seizures can be frightening for families. Our goal is to evaluate each child's specific seizure pattern, review investigations carefully, and provide clear guidance on management while ensuring that families feel informed and supported throughout.",
  },
  {
    id: "s4",
    slug: "headache-and-migraine-evaluation",
    title: "Headache & Migraine Evaluation",
    shortDescription:
      "Assessment of persistent, frequent, or severe headaches including migraine, and identifying any neurological red flags.",
    icon: "Zap",
    color: "bg-yellow-50",
    forWhom:
      "Children with frequent, severe, or concerning headaches that affect their daily life or schooling.",
    concerns: [
      "Recurring headaches affecting school attendance",
      "Headaches with nausea or visual disturbance",
      "Headaches on waking or disrupting sleep",
      "Sudden severe headache (red flag)",
      "Headache after head injury",
      "Headaches worsening over time",
    ],
    evaluationDetails: [
      "Detailed headache history and pattern analysis",
      "Neurological examination",
      "Red-flag assessment",
      "Review of headache diary",
      "Discussion of triggers and lifestyle factors",
      "Treatment planning including non-medication strategies",
    ],
    whatToBring: [
      "Headache diary or calendar",
      "List of medications tried",
      "Any imaging reports (CT or MRI)",
      "School attendance records if relevant",
    ],
    description:
      "Headaches are common in children but can significantly impact quality of life. A thorough evaluation helps distinguish benign headache patterns from those requiring further investigation, ensuring your child receives appropriate, evidence-informed support.",
  },
  {
    id: "s5",
    slug: "neuromuscular-assessment",
    title: "Neuromuscular Assessment",
    shortDescription:
      "Evaluation of muscle weakness, motor delay, unusual fatigue, gait problems, and coordination difficulties.",
    icon: "PersonStanding",
    color: "bg-green-50",
    forWhom:
      "Children with weakness, unusual tiredness, difficulty walking, poor coordination, or suspected muscle or nerve conditions.",
    concerns: [
      "Muscle weakness or hypotonia (low tone)",
      "Delayed walking or gross motor skills",
      "Difficulty climbing stairs or rising from the floor",
      "Frequent falls or unsteady gait",
      "Unusual muscle cramps or pain",
      "Suspected neuromuscular disorder",
    ],
    evaluationDetails: [
      "Motor and sensory neurological examination",
      "Assessment of tone, power, and reflexes",
      "Review of previous investigations",
      "Guidance on appropriate diagnostic tests",
      "Coordination with physiotherapy and other specialists",
    ],
    whatToBring: [
      "Birth and neonatal history",
      "Previous physiotherapy assessments",
      "Blood test results and genetic reports",
      "Video of the child's walking or movement patterns",
    ],
    description:
      "Neuromuscular conditions in children range from mild hypotonia to more complex muscle disorders. Early evaluation supports timely diagnosis and appropriate therapy referrals, helping children reach their movement potential.",
  },
  {
    id: "s6",
    slug: "neurodevelopmental-follow-up",
    title: "Neurodevelopmental Follow-Up",
    shortDescription:
      "Regular monitoring of children with established neurological or developmental conditions to track progress and adjust care plans.",
    icon: "RefreshCw",
    color: "bg-rose-50",
    forWhom:
      "Children with known neurological conditions who need ongoing developmental monitoring, therapy coordination, and family support.",
    concerns: [
      "Progress review after initial diagnosis",
      "Monitoring response to treatment",
      "School support and educational planning",
      "Transition planning for adolescents",
      "Coordination with therapists and schools",
      "Parent and family guidance",
    ],
    evaluationDetails: [
      "Review of developmental progress since last visit",
      "Updated neurological examination",
      "Discussion of therapy progress reports",
      "Adjustment of care plan as needed",
      "School liaison support",
    ],
    whatToBring: [
      "Latest school and therapy progress reports",
      "Updated medication list",
      "Parent observations of changes since last visit",
      "Any recent investigation results",
    ],
    description:
      "Long-term care for children with neurological and developmental conditions requires consistent monitoring and adaptive planning. Follow-up consultations provide space to assess progress, address emerging concerns, and adjust the care plan alongside growing families.",
  },
  {
    id: "s7",
    slug: "second-opinion-consultation",
    title: "Second Opinion Consultation",
    shortDescription:
      "Careful review of existing reports, diagnoses, and treatment plans for families seeking an additional expert perspective.",
    icon: "FileSearch",
    color: "bg-indigo-50",
    forWhom:
      "Families who have received a diagnosis or treatment recommendation and would like an independent review of their child's case.",
    concerns: [
      "Uncertainty about a diagnosis",
      "Questions about a proposed treatment",
      "Wish to explore alternative approaches",
      "Complex or rare neurological conditions",
      "Review of medication regimen",
    ],
    evaluationDetails: [
      "Review of all available medical records and reports",
      "Independent neurological examination",
      "Discussion of diagnostic findings and treatment options",
      "Written summary of the second opinion",
    ],
    whatToBring: [
      "All previous medical reports and letters",
      "Brain imaging (MRI, CT) reports and images",
      "EEG reports",
      "Complete medication history",
      "Therapy assessment reports",
      "Referral letters and discharge summaries",
    ],
    description:
      "Seeking a second opinion is a reasonable and responsible step for any family navigating a complex diagnosis. These consultations are conducted with sensitivity and respect for your child's existing care team.",
  },
  {
    id: "s8",
    slug: "teleconsultation",
    title: "Teleconsultation Enquiry",
    shortDescription:
      "Remote consultation options for families who are unable to attend in person, subject to clinical appropriateness.",
    icon: "Video",
    color: "bg-cyan-50",
    forWhom:
      "Families located outside Delhi, those with mobility challenges, or those seeking an initial discussion before a formal in-clinic visit.",
    concerns: [
      "Initial discussion of concerns",
      "Review of existing reports",
      "Follow-up after a previous in-clinic visit",
      "Second opinion review (document-based)",
      "Travel limitations or distance constraints",
    ],
    evaluationDetails: [
      "Video consultation via a secure platform",
      "History and document review",
      "Limited remote neurological assessment",
      "Guidance on whether an in-person visit is required",
    ],
    whatToBring: [
      "Digital copies of all medical reports",
      "Stable internet connection",
      "A quiet, well-lit space for the consultation",
    ],
    description:
      "Teleconsultation allows families to access specialist guidance remotely. However, conditions requiring physical neurological examination cannot be fully assessed via video, and in-person attendance will be recommended where clinically necessary. Emergency symptoms always require immediate in-person emergency care.",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
