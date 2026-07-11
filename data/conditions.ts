// ============================================================
// data/conditions.ts
// Conditions treated at the clinic
// ============================================================

export interface Condition {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  icon: string;
  category: string;
  signs: string[];
  evaluationInfo: string;
  whenToSeekHelp: string;
  relatedServiceSlug: string;
  description: string;
}

export const conditions: Condition[] = [
  {
    id: "c1",
    slug: "epilepsy-and-seizures",
    title: "Epilepsy & Seizures",
    shortDescription:
      "Recurrent seizures caused by abnormal electrical activity in the brain.",
    icon: "Activity",
    category: "Seizure Disorders",
    signs: [
      "Shaking or jerking movements affecting the body",
      "Staring spells or brief blank episodes",
      "Sudden loss of awareness or consciousness",
      "Unusual movements during sleep",
      "Episodes of confusion or disorientation",
    ],
    evaluationInfo:
      "Evaluation may include a detailed seizure history, neurological examination, EEG recording, and brain MRI if clinically indicated. Video recordings of episodes are particularly helpful.",
    whenToSeekHelp:
      "Any episode of suspected seizure should be evaluated by a specialist. A seizure lasting more than 5 minutes or recurring within 24 hours requires emergency medical attention.",
    relatedServiceSlug: "epilepsy-and-seizure-care",
    description:
      "Epilepsy is one of the most common neurological conditions in children. With appropriate evaluation and management, many children with epilepsy can achieve good seizure control and lead full lives.",
  },
  {
    id: "c2",
    slug: "developmental-delay",
    title: "Developmental Delay",
    shortDescription:
      "When a child does not reach expected developmental milestones within the typical age range.",
    icon: "TrendingUp",
    category: "Developmental Concerns",
    signs: [
      "Not sitting, standing, or walking at expected ages",
      "Limited speech or language compared to peers",
      "Difficulty with age-appropriate self-care skills",
      "Poor attention or difficulty following instructions",
      "Challenges with social interaction",
    ],
    evaluationInfo:
      "Assessment involves a structured developmental history, observation, and age-appropriate testing. Collaboration with developmental pediatricians, speech therapists, and occupational therapists is often part of the evaluation.",
    whenToSeekHelp:
      "If you have concerns about any aspect of your child's development, early evaluation is always recommended. Early support is more effective when started sooner.",
    relatedServiceSlug: "developmental-assessment",
    description:
      "Developmental delay can affect one or more areas including motor skills, language, social development, and cognition. Identifying the cause and appropriate early interventions is the focus of evaluation.",
  },
  {
    id: "c3",
    slug: "cerebral-palsy",
    title: "Cerebral Palsy",
    shortDescription:
      "A group of permanent movement disorders appearing in early childhood due to brain development disruption.",
    icon: "PersonStanding",
    category: "Movement Disorders",
    signs: [
      "Delayed motor milestones (rolling, sitting, walking)",
      "Abnormal muscle tone (high or low)",
      "Unusual posture or asymmetric movement patterns",
      "Difficulty with fine motor tasks",
      "Feeding difficulties in infancy",
    ],
    evaluationInfo:
      "Evaluation includes neurological examination, developmental assessment, and often MRI brain imaging. Coordination with physiotherapy, occupational therapy, and speech therapy is essential.",
    whenToSeekHelp:
      "If your baby is not reaching motor milestones or shows asymmetric movement patterns, seek specialist evaluation. Early physiotherapy can significantly support motor development.",
    relatedServiceSlug: "neuromuscular-assessment",
    description:
      "Cerebral palsy describes a range of movement and posture difficulties caused by disruption to brain development before or around birth. With the right therapy and support, children with cerebral palsy can make meaningful progress.",
  },
  {
    id: "c4",
    slug: "autism-neurological-concerns",
    title: "Autism-Related Neurological Concerns",
    shortDescription:
      "Neurological evaluation for children with autism spectrum disorder or related social communication difficulties.",
    icon: "Network",
    category: "Developmental Concerns",
    signs: [
      "Limited eye contact or social reciprocity",
      "Delayed or absent speech",
      "Repetitive behaviors or restricted interests",
      "Sensory sensitivities",
      "Developmental regression",
    ],
    evaluationInfo:
      "Neurological evaluation focuses on identifying coexisting conditions such as epilepsy, sleep disorders, or metabolic conditions. It complements (but does not replace) a multidisciplinary developmental assessment.",
    whenToSeekHelp:
      "If your child shows signs of social communication difficulty or developmental regression, early evaluation supports earlier intervention.",
    relatedServiceSlug: "developmental-assessment",
    description:
      "Children with autism spectrum disorder may also have neurological conditions that benefit from specialist evaluation. A neurologist can assess for seizures, sleep problems, and other conditions that may affect the child's wellbeing and progress.",
  },
  {
    id: "c5",
    slug: "childhood-migraine",
    title: "Childhood Migraine & Headaches",
    shortDescription:
      "Recurring headaches in children, including migraine, tension-type headaches, and other headache patterns.",
    icon: "Zap",
    category: "Headache Disorders",
    signs: [
      "Recurring headaches affecting daily activities",
      "Headaches with nausea, vomiting, or light sensitivity",
      "Visual disturbances before or during headache",
      "Headaches causing school absence",
      "Headaches on waking or disrupting sleep",
    ],
    evaluationInfo:
      "Evaluation includes headache history, neurological examination, identification of triggers, and red-flag assessment. Brain imaging is not routinely required for typical migraine.",
    whenToSeekHelp:
      "Seek prompt evaluation if your child has a sudden severe headache, headache with fever and stiff neck, headache after head injury, or headache with visual changes, weakness, or confusion.",
    relatedServiceSlug: "headache-and-migraine-evaluation",
    description:
      "Migraine is more common in children than often recognized. Identifying headache patterns, triggers, and appropriate management strategies can significantly reduce their impact on a child's quality of life.",
  },
  {
    id: "c6",
    slug: "neuromuscular-disorders",
    title: "Neuromuscular Disorders",
    shortDescription:
      "Conditions affecting the muscles, peripheral nerves, or neuromuscular junction in children.",
    icon: "Dumbbell",
    category: "Neuromuscular",
    signs: [
      "Progressive muscle weakness",
      "Difficulty walking or climbing stairs",
      "Poor muscle tone (hypotonia)",
      "Unusual fatigue with physical activity",
      "Muscle cramps or pain",
    ],
    evaluationInfo:
      "Evaluation includes detailed motor examination, blood tests, and may involve EMG, nerve conduction studies, or muscle biopsy depending on clinical findings. Genetic testing is often relevant.",
    whenToSeekHelp:
      "If your child is losing motor skills they had previously acquired, or shows worsening weakness, prompt evaluation is important.",
    relatedServiceSlug: "neuromuscular-assessment",
    description:
      "Neuromuscular disorders in children encompass a range of conditions affecting the motor pathway. Timely diagnosis guides appropriate therapy and, in some conditions, access to disease-modifying treatments.",
  },
  {
    id: "c7",
    slug: "movement-disorders",
    title: "Movement Disorders",
    shortDescription:
      "Conditions involving abnormal or involuntary movements including tremor, dystonia, chorea, and ataxia.",
    icon: "MoveHorizontal",
    category: "Movement Disorders",
    signs: [
      "Tremor (shaking) at rest or with movement",
      "Involuntary twisting or repetitive movements",
      "Sudden irregular movements (chorea)",
      "Unsteady gait or poor coordination",
      "Slow movements or rigidity",
    ],
    evaluationInfo:
      "Movement disorder evaluation requires careful clinical observation, neurological examination, and often brain MRI. The cause may be genetic, metabolic, or structural.",
    whenToSeekHelp:
      "Any new or rapidly progressing involuntary movement in a child warrants prompt neurological evaluation.",
    relatedServiceSlug: "pediatric-neurology-consultation",
    description:
      "Movement disorders in children vary widely in cause and presentation. Identifying the underlying cause is essential for targeted management.",
  },
  {
    id: "c8",
    slug: "tics",
    title: "Tics & Tic Disorders",
    shortDescription:
      "Sudden, repetitive, non-rhythmic movements or sounds that children have difficulty suppressing.",
    icon: "Repeat",
    category: "Movement Disorders",
    signs: [
      "Repetitive blinking, grimacing, or head movements",
      "Repetitive throat clearing or sniffing sounds",
      "Urge to perform a movement followed by temporary relief",
      "Tics worsening during stress or excitement",
      "Tics that change location or type over time",
    ],
    evaluationInfo:
      "Most childhood tics are transient and do not require treatment. Evaluation aims to assess severity, associated conditions, and whether intervention is warranted.",
    whenToSeekHelp:
      "Seek evaluation if tics are causing distress, interfering with school or social activities, or are accompanied by significant behavioral changes.",
    relatedServiceSlug: "pediatric-neurology-consultation",
    description:
      "Tic disorders are common in childhood and often improve over time. Understanding the nature of tics and providing education to families and schools can significantly reduce their impact.",
  },
  {
    id: "c9",
    slug: "balance-and-coordination",
    title: "Balance & Coordination Concerns",
    shortDescription:
      "Difficulties with balance, coordination, or gait that may suggest cerebellar or other neurological involvement.",
    icon: "Gauge",
    category: "Neuromuscular",
    signs: [
      "Frequent falls not explained by age",
      "Unsteady or wide-based walking gait",
      "Difficulty with fine motor coordination",
      "Dizziness or vertigo",
      "Poor hand-eye coordination",
    ],
    evaluationInfo:
      "Assessment involves cerebellar and vestibular examination, and may include brain MRI and genetic testing depending on findings.",
    whenToSeekHelp:
      "Sudden onset of balance or coordination problems in a child requires urgent medical evaluation.",
    relatedServiceSlug: "neuromuscular-assessment",
    description:
      "Balance and coordination difficulties may reflect problems in the cerebellum, inner ear, peripheral nerves, or other parts of the nervous system. Careful evaluation helps identify the cause and guide appropriate support.",
  },
  {
    id: "c10",
    slug: "sleep-related-neurological",
    title: "Sleep-Related Neurological Problems",
    shortDescription:
      "Neurological causes of disturbed sleep including sleep-related seizures, parasomnias, and excessive daytime sleepiness.",
    icon: "Moon",
    category: "Sleep Disorders",
    signs: [
      "Unusual or alarming events during sleep",
      "Night wakings with confusion or distress",
      "Excessive daytime sleepiness",
      "Suspected seizures during sleep",
      "Sleep walking or night terrors",
    ],
    evaluationInfo:
      "Evaluation includes a detailed sleep history, polysomnography in some cases, and EEG to exclude seizure activity during sleep.",
    whenToSeekHelp:
      "Seek evaluation if your child has events during sleep that seem seizure-like, or if poor sleep is significantly affecting their daytime functioning.",
    relatedServiceSlug: "pediatric-neurology-consultation",
    description:
      "Sleep is essential for brain development. Neurological conditions can disrupt sleep, and poor sleep can worsen neurological symptoms. A structured evaluation can identify treatable causes.",
  },
  {
    id: "c11",
    slug: "learning-and-attention",
    title: "Learning & Attention Concerns",
    shortDescription:
      "Neurological evaluation of children with learning difficulties, ADHD, or attention-related concerns.",
    icon: "BookOpen",
    category: "Developmental Concerns",
    signs: [
      "Difficulty concentrating in school",
      "Reading or writing challenges",
      "Impulsivity or hyperactivity",
      "Inconsistent academic performance",
      "Difficulty following multi-step instructions",
    ],
    evaluationInfo:
      "Neurological evaluation identifies any underlying conditions contributing to learning difficulties. It complements psychological and educational assessments.",
    whenToSeekHelp:
      "If learning concerns are significantly affecting your child's educational progress or self-esteem, seeking evaluation is a reasonable step.",
    relatedServiceSlug: "developmental-assessment",
    description:
      "Learning and attention difficulties can have multiple causes, some of which have neurological underpinnings. A neurological evaluation helps ensure that treatable medical conditions are not overlooked.",
  },
  {
    id: "c12",
    slug: "genetic-neurological-disorders",
    title: "Genetic Neurological Disorders",
    shortDescription:
      "Evaluation of children with known or suspected genetic conditions affecting the nervous system.",
    icon: "Dna",
    category: "Genetic & Metabolic",
    signs: [
      "Family history of a neurological genetic condition",
      "Dysmorphic features with neurological symptoms",
      "Developmental regression",
      "Complex, treatment-resistant epilepsy",
      "Multiple organ systems affected",
    ],
    evaluationInfo:
      "Genetic neurological disorders often require multidisciplinary evaluation including genetics, metabolic specialists, and neurology. Genetic testing is a central part of the diagnostic process.",
    whenToSeekHelp:
      "If your child has multiple unexplained medical concerns or a known family genetic condition, specialist neurological evaluation is advisable.",
    relatedServiceSlug: "pediatric-neurology-consultation",
    description:
      "Advances in genetic testing have transformed the diagnosis and management of genetic neurological disorders. Early genetic diagnosis may open access to specific therapies and support.",
  },
  {
    id: "c13",
    slug: "metabolic-neurological",
    title: "Metabolic Neurological Conditions",
    shortDescription:
      "Conditions caused by metabolic disruptions affecting brain function and neurological development.",
    icon: "FlaskConical",
    category: "Genetic & Metabolic",
    signs: [
      "Episodic deterioration after illness or dietary changes",
      "Unexplained developmental regression",
      "Abnormal metabolic blood or urine results",
      "Complex multi-system involvement",
    ],
    evaluationInfo:
      "Metabolic neurological conditions often require specific blood and urine tests, MRI spectroscopy, and collaboration with metabolic specialists.",
    whenToSeekHelp:
      "If your child has unexplained symptoms that worsen during illness, or abnormal metabolic results have been found, specialist neurological input is important.",
    relatedServiceSlug: "pediatric-neurology-consultation",
    description:
      "Metabolic disorders can affect the brain in various ways. Identification of the specific metabolic defect guides dietary and medication management strategies.",
  },
  {
    id: "c14",
    slug: "neurocutaneous-disorders",
    title: "Neurocutaneous Disorders",
    shortDescription:
      "Conditions affecting both the nervous system and the skin, such as neurofibromatosis and tuberous sclerosis.",
    icon: "Layers",
    category: "Genetic & Metabolic",
    signs: [
      "Skin patches or lesions associated with neurological symptoms",
      "Epilepsy with skin findings",
      "Learning difficulties with skin features",
      "Tumors associated with skin changes",
    ],
    evaluationInfo:
      "Evaluation includes neurological examination, skin assessment, brain MRI, and often genetic testing. Long-term surveillance is part of management.",
    whenToSeekHelp:
      "If your child has skin features combined with neurological symptoms, specialist evaluation is advisable even in the absence of obvious concerns.",
    relatedServiceSlug: "pediatric-neurology-consultation",
    description:
      "Neurocutaneous syndromes are a group of genetic disorders that affect brain and skin development. Regular monitoring helps identify complications early and guide appropriate support.",
  },
  {
    id: "c15",
    slug: "developmental-regression",
    title: "Developmental Regression",
    shortDescription:
      "Loss of previously acquired developmental skills, which requires urgent neurological evaluation.",
    icon: "TrendingDown",
    category: "Developmental Concerns",
    signs: [
      "Loss of words or language previously used",
      "Loss of motor skills previously achieved",
      "Loss of social engagement or eye contact",
      "Loss of bladder or bowel control",
      "Behavioral changes with skill loss",
    ],
    evaluationInfo:
      "Developmental regression always warrants urgent investigation. Evaluation includes brain imaging, EEG, metabolic testing, and specialist review.",
    whenToSeekHelp:
      "Developmental regression is always concerning and should be evaluated by a specialist without delay, regardless of how gradual the loss appears.",
    relatedServiceSlug: "developmental-assessment",
    description:
      "Loss of developmental skills is a serious symptom that can indicate treatable neurological conditions. Prompt and thorough evaluation is essential.",
  },
];

export function getConditionBySlug(slug: string): Condition | undefined {
  return conditions.find((c) => c.slug === slug);
}

export function getConditionsByCategory(category: string): Condition[] {
  return conditions.filter((c) => c.category === category);
}

export const conditionCategories = [
  "Seizure Disorders",
  "Developmental Concerns",
  "Movement Disorders",
  "Headache Disorders",
  "Neuromuscular",
  "Sleep Disorders",
  "Genetic & Metabolic",
];
