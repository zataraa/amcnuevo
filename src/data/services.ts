import amcExterior from '../assets/amc/amc-exterior.jpg';
import amcRoom from '../assets/amc/amc-room.jpg';
import amcWalkInClinic from '../assets/amc/amc-walkin-clinic.jpg';
import amcAerial from '../assets/amc/amc-aerial.jpg';

export type ServiceDetail = {
  id: string;
  name: string;
  slug: string;
  image: string;
  shortDescription: string;
  fullDescription: string;
  includes: string[];
  idealFor: string[];
  relatedDepartments: string[];
  relatedSpecialists: string[];
};

export type ServiceRow = {
  id: string;
  number: string;
  title: string;
  description: string;
  overview: string;
  includes: string[];
  idealFor: string[];
  relatedDepartments: string[];
  relatedSpecialists: string[];
};

export const featuredServices: ServiceDetail[] = [
  {
    id: 'general-consultation',
    name: 'General Consultation',
    slug: 'general-consultation',
    image: amcRoom,
    shortDescription:
      'Personalized medical evaluations and professional guidance for your health needs.',
    fullDescription:
      'General consultation services at AMC Hospitals give patients a clear and reassuring point of entry into care. Whether you are experiencing new symptoms, seeking a second opinion, or simply need a professional review of your health concerns, our clinicians focus on listening carefully, assessing your needs thoroughly, and defining the right next step with clarity and confidence.',
    includes: [
      'Clinical history review and symptom assessment',
      'Physical examination and initial risk evaluation',
      'Guidance on next steps, testing, or specialist referral',
      'Follow-up recommendations tailored to your situation',
    ],
    idealFor: [
      'Patients with new symptoms or unresolved concerns',
      'Individuals seeking a routine medical evaluation',
      'Anyone who needs a clear starting point for care',
    ],
    relatedDepartments: ['Internal Medicine', 'Women\'s Health', 'Pediatrics'],
    relatedSpecialists: ['Internists', 'General Medical Team', 'Care Coordination Team'],
  },
  {
    id: 'pediatric-care',
    name: 'Pediatric Care',
    slug: 'pediatric-care',
    image: amcWalkInClinic,
    shortDescription:
      'Gentle, attentive care supporting children\'s health, growth and overall well-being.',
    fullDescription:
      'Pediatric care at AMC Hospitals is designed around the needs of children and the reassurance families expect. From everyday health concerns to developmental follow-up and preventive visits, our team creates a calm, supportive experience that balances medical precision with thoughtful communication for parents and caregivers.',
    includes: [
      'Routine pediatric consultations and symptom evaluation',
      'Growth, development, and preventive care follow-up',
      'Family guidance for common childhood health concerns',
      'Coordination with testing or specialty review when needed',
    ],
    idealFor: [
      'Infants, children, and adolescents who need evaluation or follow-up',
      'Families seeking preventive pediatric care',
      'Parents looking for coordinated support after illness or treatment',
    ],
    relatedDepartments: ['Pediatrics', 'Diagnostic Imaging', 'Emergency & Critical Care'],
    relatedSpecialists: ['Pediatricians', 'Pediatric Support Team', 'Emergency Medicine Specialists'],
  },
  {
    id: 'diagnostic-imaging',
    name: 'Diagnostic Imaging',
    slug: 'diagnostic-imaging',
    image: amcAerial,
    shortDescription:
      'Clear imaging support for accurate diagnosis and confident treatment planning.',
    fullDescription:
      'Diagnostic imaging services help AMC Hospitals teams move from clinical suspicion to better-informed care decisions. Imaging is coordinated as part of the broader patient journey, giving physicians the visual clarity they need for diagnosis, treatment planning, procedural preparation, and follow-up monitoring.',
    includes: [
      'Imaging studies coordinated with physician assessment',
      'Support for urgent, elective, and follow-up diagnostic needs',
      'Results integrated into treatment planning and care coordination',
      'Clear referral pathways to the next stage of care',
    ],
    idealFor: [
      'Patients who need visual diagnostic evaluation',
      'Cases requiring treatment planning or procedure support',
      'Follow-up care after diagnosis or intervention',
    ],
    relatedDepartments: ['Diagnostic Imaging', 'Orthopedics', 'Cardiology'],
    relatedSpecialists: ['Radiologists', 'Orthopedic Specialists', 'Cardiology Team'],
  },
  {
    id: 'laboratory-testing',
    name: 'Laboratory Testing',
    slug: 'laboratory-testing',
    image: amcExterior,
    shortDescription:
      'Precise testing designed to detect, monitor and support better health decisions.',
    fullDescription:
      'Laboratory testing at AMC Hospitals supports both everyday medical evaluations and more time-sensitive clinical decisions. It is designed to fit naturally into consultations, preventive programs, chronic disease follow-up, and urgent care pathways so patients and physicians can move forward with reliable information and less delay.',
    includes: [
      'Routine and urgent diagnostic testing support',
      'Monitoring panels linked to ongoing care plans',
      'Result reporting that informs timely clinical decisions',
      'Coordination with consultations, prevention, and follow-up care',
    ],
    idealFor: [
      'Patients who need diagnostic confirmation or health monitoring',
      'Preventive screening programs and wellness reviews',
      'Individuals managing ongoing conditions over time',
    ],
    relatedDepartments: ['Internal Medicine', 'Pediatrics', 'Emergency & Critical Care'],
    relatedSpecialists: ['Internists', 'Pediatricians', 'Clinical Support Teams'],
  },
  {
    id: 'preventive-checkups',
    name: 'Preventive Checkups',
    slug: 'preventive-checkups',
    image: amcWalkInClinic,
    shortDescription:
      'Routine screenings and health assessments focused on prevention and early detection.',
    fullDescription:
      'Preventive checkups are structured to help patients stay ahead of health concerns through timely review, screening, and guidance. Instead of isolated tests, AMC Hospitals approaches preventive care as a coordinated service that brings consultations, diagnostics, and recommendations together in one more meaningful health review.',
    includes: [
      'Routine medical review and preventive risk assessment',
      'Age-appropriate screening coordination',
      'Support for early detection and long-term health planning',
      'Actionable guidance based on results and next-step needs',
    ],
    idealFor: [
      'Adults seeking annual health assessment',
      'Patients with risk factors or family history concerns',
      'Individuals building a proactive wellness plan',
    ],
    relatedDepartments: ['Internal Medicine', 'Cardiology', 'Women\'s Health'],
    relatedSpecialists: ['Internists', 'Cardiology Team', 'Preventive Care Team'],
  },
  {
    id: 'rehabilitation-support',
    name: 'Rehabilitation Support',
    slug: 'rehabilitation-support',
    image: amcRoom,
    shortDescription:
      'Guided recovery support designed to help patients regain comfort, strength and mobility.',
    fullDescription:
      'Rehabilitation support at AMC Hospitals is designed to help patients move through recovery with better continuity and confidence. After treatment, injury, or a hospital stay, our teams coordinate follow-up goals, recovery guidance, and ongoing monitoring so patients understand how progress is being supported at each stage.',
    includes: [
      'Recovery planning after treatment, injury, or surgery',
      'Support for rebuilding mobility, comfort, and daily function',
      'Follow-up coordination with treating teams and specialists',
      'Monitoring to help keep recovery on track',
    ],
    idealFor: [
      'Patients recovering from surgery or injury',
      'People who need structured follow-up after hospitalization',
      'Anyone who benefits from guided recovery support',
    ],
    relatedDepartments: ['Orthopedics', 'General Surgery', 'Internal Medicine'],
    relatedSpecialists: ['Orthopedic Specialists', 'Recovery Support Team', 'Surgical Care Team'],
  },
];

export const serviceRows: ServiceRow[] = [
  {
    id: 'medical-services',
    number: '01',
    title: 'Medical Services',
    description:
      'AMC Hospitals provides expert care across multiple clinical areas, from consultation and diagnostics to treatment and follow-up.',
    overview:
      'Our medical services are designed to support patients through the most common and essential points of care. From first evaluation to coordinated follow-up, the emphasis is on practical guidance, clinical clarity, and a service experience that feels connected rather than fragmented.',
    includes: [
      'General consultations and initial medical evaluation',
      'Diagnostic planning and referral coordination',
      'Treatment recommendations and service navigation',
      'Follow-up guidance based on clinical findings',
    ],
    idealFor: [
      'Patients who need a starting point for care',
      'Individuals managing new or recurring health concerns',
      'People looking for coordinated medical guidance',
    ],
    relatedDepartments: ['Internal Medicine', 'Diagnostic Imaging', 'Women\'s Health'],
    relatedSpecialists: ['Internists', 'Care Coordination Team', 'General Medical Staff'],
  },
  {
    id: 'specialty-clinics',
    number: '02',
    title: 'Specialty Clinics',
    description:
      'Our specialty care services support patients with focused treatment plans and coordinated multidisciplinary attention.',
    overview:
      'Specialty clinics help patients access more focused care when their needs go beyond general evaluation. AMC Hospitals connects targeted consultations, specialty review, testing, and coordinated follow-up so patients can move through complex care with clearer direction and stronger support.',
    includes: [
      'Focused specialty consultations and case review',
      'Coordinated referrals and multidisciplinary planning',
      'Diagnostic support linked to specialist evaluation',
      'Ongoing monitoring and follow-up recommendations',
    ],
    idealFor: [
      'Patients who need focused specialty input',
      'Individuals with complex or persistent symptoms',
      'People who benefit from multidisciplinary oversight',
    ],
    relatedDepartments: ['Cardiology', 'Women\'s Health', 'Orthopedics'],
    relatedSpecialists: ['Cardiologists', 'Gynecologists', 'Orthopedic Specialists'],
  },
  {
    id: 'emergency-care-row',
    number: '03',
    title: 'Emergency Care',
    description:
      'Our emergency care team is prepared to respond quickly and professionally to urgent patient needs.',
    overview:
      'Emergency care services are built for fast action, rapid triage, and safer decision-making when immediate medical attention is needed. The service is coordinated to connect urgent evaluation with diagnostics, stabilization, and the right internal support without unnecessary delay.',
    includes: [
      'Urgent assessment and fast triage response',
      'Immediate access to emergency diagnostics and monitoring',
      'Stabilization and escalation when required',
      'Connection to specialist or inpatient support when needed',
    ],
    idealFor: [
      'Patients with sudden or severe symptoms',
      'People who need urgent medical assessment',
      'Cases where faster clinical response is essential',
    ],
    relatedDepartments: ['Emergency & Critical Care', 'Diagnostic Imaging', 'Cardiology'],
    relatedSpecialists: ['Emergency Medicine Specialists', 'Critical Care Team', 'Radiologists'],
  },
  {
    id: 'preventive-health-services',
    number: '04',
    title: 'Preventive Health Services',
    description:
      'We help patients stay ahead of health concerns through checkups, screenings and preventive medical guidance.',
    overview:
      'Preventive health services are meant to reduce uncertainty by helping patients understand current risks before they become more disruptive problems. AMC Hospitals approaches prevention through thoughtful consultation, screening coordination, and follow-up recommendations that feel useful, clear, and well timed.',
    includes: [
      'Preventive consultations and health reviews',
      'Screening and routine testing coordination',
      'Lifestyle and risk-factor guidance',
      'Recommendations for long-term monitoring or follow-up',
    ],
    idealFor: [
      'Adults planning routine checkups',
      'Patients with family history or risk concerns',
      'Individuals focused on early detection and prevention',
    ],
    relatedDepartments: ['Internal Medicine', 'Cardiology', 'Women\'s Health'],
    relatedSpecialists: ['Preventive Care Team', 'Internists', 'Cardiology Team'],
  },
  {
    id: 'diagnostic-laboratory-services',
    number: '05',
    title: 'Diagnostic & Laboratory Services',
    description:
      'Accurate testing and imaging support timely diagnosis and confident treatment decisions.',
    overview:
      'Diagnostic and laboratory services work together to give physicians and patients a clearer understanding of what comes next. By coordinating testing, imaging, reporting, and referral pathways, AMC Hospitals supports more confident clinical decisions and better continuity between diagnosis and treatment.',
    includes: [
      'Laboratory testing and diagnostic support',
      'Imaging coordination for clinical evaluation and planning',
      'Result reporting linked to care decisions',
      'Follow-up pathways based on findings and treatment needs',
    ],
    idealFor: [
      'Patients who need confirmation of a diagnosis',
      'People preparing for treatment or specialty review',
      'Individuals who require ongoing monitoring over time',
    ],
    relatedDepartments: ['Diagnostic Imaging', 'Internal Medicine', 'Pediatrics'],
    relatedSpecialists: ['Radiologists', 'Clinical Support Teams', 'Internists'],
  },
  {
    id: 'recovery-follow-up-care',
    number: '06',
    title: 'Recovery & Follow-Up Care',
    description:
      'We support recovery through rehabilitation, monitoring and continued care planning.',
    overview:
      'Recovery and follow-up care help patients stay supported after treatment, procedure, or hospitalization. The service is designed to reduce gaps in communication by keeping recovery goals, monitoring, and next-step planning connected to the broader care journey.',
    includes: [
      'Post-treatment follow-up and recovery planning',
      'Monitoring for progress, symptoms, or complications',
      'Rehabilitation support when needed',
      'Coordination with departments involved in ongoing care',
    ],
    idealFor: [
      'Patients recovering from surgery or treatment',
      'People who need continued monitoring after a visit or stay',
      'Individuals seeking a more guided recovery process',
    ],
    relatedDepartments: ['Orthopedics', 'General Surgery', 'Internal Medicine'],
    relatedSpecialists: ['Recovery Support Team', 'Orthopedic Specialists', 'Surgical Care Team'],
  },
];

export function getFeaturedServiceById(id: string) {
  return featuredServices.find((service) => service.id === id) ?? null;
}

export function getServiceRowById(id: string) {
  return serviceRows.find((row) => row.id === id) ?? null;
}
