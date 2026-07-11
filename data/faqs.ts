// ============================================================
// data/faqs.ts
// Frequently asked questions for the clinic
// ============================================================

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export const faqs: FAQ[] = [
  {
    id: "faq1",
    question: "What does a neuropediatrician treat?",
    answer:
      "A neuropediatrician (pediatric neurologist) specialises in diagnosing and managing conditions that affect the brain, spinal cord, muscles, and nerves in infants, children, and adolescents. Common areas include epilepsy, developmental delay, headaches, movement disorders, neuromuscular conditions, cerebral palsy, and autism-related neurological concerns, among others.",
    category: "General",
  },
  {
    id: "faq2",
    question: "When should my child see a pediatric neurologist?",
    answer:
      "Consider seeking a neurological evaluation if your child experiences recurrent seizures, significant developmental delay or regression, frequent or severe headaches, persistent weakness or coordination difficulties, unexplained behavioural changes, or any neurological symptom that concerns you or your child's pediatrician. Your child's general pediatrician may also recommend a referral.",
    category: "General",
  },
  {
    id: "faq3",
    question: "What should I bring to the first appointment?",
    answer:
      "Please bring previous medical reports, investigation results, imaging reports (MRI, CT), EEG reports, a list of current medications with doses, any video recordings of concerning episodes, school reports if relevant, and a written summary of your child's developmental history. The more information available, the more focused the consultation can be.",
    category: "Appointments",
  },
  {
    id: "faq4",
    question: "How long does an initial consultation take?",
    answer:
      "An initial pediatric neurology consultation typically takes between 45 and 75 minutes. This allows adequate time for a thorough history, neurological examination, review of records, and discussion of findings and next steps. Follow-up consultations are generally shorter.",
    category: "Appointments",
  },
  {
    id: "faq5",
    question: "Can I request an online or teleconsultation?",
    answer:
      "Teleconsultation is available for certain clinical situations, including initial discussions, review of reports, and follow-up after an in-person visit. However, conditions requiring a physical neurological examination cannot be fully assessed remotely. The clinical team will advise whether your child's concern is suitable for a remote consultation.",
    category: "Appointments",
  },
  {
    id: "faq6",
    question: "Do you provide emergency services?",
    answer:
      "This clinic is not an emergency medical facility. If your child is experiencing a prolonged seizure (more than 5 minutes), loss of consciousness, difficulty breathing, sudden severe weakness, or any life-threatening emergency, please contact emergency services immediately or go to the nearest hospital emergency department. Do not wait to contact this clinic in an emergency.",
    category: "Emergency",
  },
  {
    id: "faq7",
    question: "Is a referral required to book an appointment?",
    answer:
      "A referral from your child's general pediatrician or family doctor is not mandatory to request an appointment, although it is helpful. Bringing a referral letter and any available reports ensures the consultation is as productive as possible. Please check with the clinic team regarding your specific situation when booking.",
    category: "Appointments",
  },
  {
    id: "faq8",
    question: "What age groups are treated at this clinic?",
    answer:
      "The clinic provides neurological care for children from infancy through to adolescence (up to 18 years of age). Transition planning support may be available for older adolescents moving to adult neurological services.",
    category: "General",
  },
  {
    id: "faq9",
    question: "Will investigations like EEG or MRI be done at the clinic?",
    answer:
      "Clinical investigations such as EEG and MRI brain scans are typically arranged through partner diagnostic facilities. Dr. Mehta will recommend specific investigations based on the clinical findings and will explain the purpose of each test clearly.",
    category: "Investigations",
  },
  {
    id: "faq10",
    question: "How do I prepare my child for the appointment?",
    answer:
      "It helps to speak with your child in advance about what to expect — that a kind doctor will ask questions and check how their body works. Bring a comfort object if it helps your child feel settled. Try to schedule the appointment when your child is typically at their most rested and cooperative.",
    category: "Appointments",
  },
];

export const faqCategories = ["General", "Appointments", "Emergency", "Investigations"];
