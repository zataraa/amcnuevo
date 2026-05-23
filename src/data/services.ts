import amcAerial from '../assets/amc/amc-aerial.jpg';
import amcExterior from '../assets/amc/amc-exterior.jpg';
import amcRoom from '../assets/amc/amc-room.jpg';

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
    id: 'surgery',
    name: 'Surgery',
    slug: 'surgery',
    image: amcRoom,
    shortDescription:
      'Safe surgical care supported by modern technology, specialized teams, and coordinated recovery support.',
    fullDescription:
      'AMC Hospitals provides surgical care with careful preparation, coordinated clinical support, and recovery planning centered on patient safety. Our surgical pathways bring together consultation, diagnostics, procedure planning, and follow-up so patients understand each step and move through care with greater confidence.',
    includes: [
      'Preoperative review and coordinated planning',
      'Procedure support with modern clinical resources',
      'Postoperative monitoring and recovery guidance',
      'Follow-up coordination after treatment or discharge',
    ],
    idealFor: [
      'Patients preparing for elective or urgent procedures',
      'Individuals who need coordinated surgical planning',
      'Patients requiring structured recovery support after intervention',
    ],
    relatedDepartments: ['General Surgery', 'Anesthesiology', 'Internal Medicine'],
    relatedSpecialists: ['Surgeons', 'Anesthesiologists', 'Recovery Support Team'],
  },
  {
    id: 'general-specialist-consultations',
    name: 'General and Specialist Consultations',
    slug: 'general-specialist-consultations',
    image: amcExterior,
    shortDescription:
      'Primary care and specialist evaluations designed to guide diagnosis, treatment, and ongoing patient support.',
    fullDescription:
      'General and specialist consultations at AMC Hospitals give patients a clear point of entry into care and a smoother path toward the right treatment plan. Our teams listen carefully, assess needs thoroughly, and coordinate the next step with precision, whether that means continued observation, diagnostic support, or referral to a specialist.',
    includes: [
      'Initial assessment and clinical history review',
      'Specialist evaluation when a focused opinion is needed',
      'Guidance on diagnostic testing and next steps',
      'Follow-up recommendations tailored to the patient',
    ],
    idealFor: [
      'Patients with new symptoms or unresolved concerns',
      'Individuals seeking a routine medical evaluation',
      'Anyone who needs a clear starting point for care',
    ],
    relatedDepartments: ['Internal Medicine', 'Women\'s Health', 'Pediatrics'],
    relatedSpecialists: ['Internists', 'Specialists', 'Care Coordination Team'],
  },
  {
    id: 'x-rays',
    name: 'X-Rays',
    slug: 'x-rays',
    image: amcExterior,
    shortDescription:
      'Fast imaging support for fractures, infections, and internal conditions using safe, low-dose radiology.',
    fullDescription:
      'X-ray imaging helps AMC Hospitals teams move quickly from concern to better-informed decisions. It is used to support diagnosis, confirm injury or illness patterns, and guide treatment planning with a clear, accessible form of imaging that fits naturally into urgent and scheduled care.',
    includes: [
      'Low-dose radiology support for common diagnostic needs',
      'Imaging for injuries, chest concerns, and internal assessment',
      'Prompt review that supports fast clinical decisions',
      'Coordination with consultation or follow-up care',
    ],
    idealFor: [
      'Patients with injuries, pain, or sudden symptoms',
      'Individuals who need quick diagnostic imaging',
      'Cases where treatment planning depends on visible findings',
    ],
    relatedDepartments: ['Diagnostic Imaging', 'Orthopedics', 'Emergency & Critical Care'],
    relatedSpecialists: ['Radiologists', 'Orthopedic Specialists', 'Emergency Medicine Specialists'],
  },
  {
    id: 'ct-scans',
    name: 'CT Scans',
    slug: 'ct-scans',
    image: amcRoom,
    shortDescription:
      'Advanced cross-sectional imaging that provides detailed views for accurate diagnosis and treatment planning.',
    fullDescription:
      'CT scanning at AMC Hospitals offers detailed diagnostic imaging that can reveal information beyond what a standard X-ray may show. The service supports more precise assessment, more confident planning, and better coordination when physicians need a deeper view of internal structures and potential complications.',
    includes: [
      'Cross-sectional imaging for detailed clinical review',
      'Support for complex or urgent diagnostic questions',
      'Results that help guide treatment and procedural planning',
      'Coordination with physician review and follow-up care',
    ],
    idealFor: [
      'Patients needing advanced diagnostic imaging',
      'Cases where more detailed internal assessment is required',
      'Individuals whose treatment plan depends on precise imaging',
    ],
    relatedDepartments: ['Diagnostic Imaging', 'Emergency & Critical Care', 'Internal Medicine'],
    relatedSpecialists: ['Radiologists', 'Internists', 'Emergency Medicine Specialists'],
  },
  {
    id: 'hemodialysis',
    name: 'Hemodialysis',
    slug: 'hemodialysis',
    image: amcRoom,
    shortDescription:
      'Renal care support for patients who require dialysis treatment in a safe and monitored clinical environment.',
    fullDescription:
      'Hemodialysis support at AMC Hospitals is organized to provide patients with a safe and closely monitored environment for ongoing renal care. The service focuses on continuity, comfort, and clinical oversight so treatment remains consistent and appropriately coordinated with the rest of the care plan.',
    includes: [
      'Dialysis treatment in a controlled clinical setting',
      'Patient monitoring throughout the care session',
      'Coordination with medical teams and follow-up needs',
      'Support focused on continuity and safe treatment delivery',
    ],
    idealFor: [
      'Patients who require ongoing dialysis treatment',
      'Individuals who need monitored renal care support',
      'Cases where continuity and safety are essential',
    ],
    relatedDepartments: ['Nephrology', 'Internal Medicine', 'Emergency & Critical Care'],
    relatedSpecialists: ['Nephrologists', 'Internists', 'Clinical Support Teams'],
  },
  {
    id: 'ground-air-ambulances',
    name: 'Ground and Air Ambulances',
    slug: 'ground-air-ambulances',
    image: amcAerial,
    shortDescription:
      'Specialized emergency transportation by land or air, supporting safe patient transfer with continuous medical care.',
    fullDescription:
      'Ground and air ambulance coordination gives AMC Hospitals the ability to support safe patient transfer when time, distance, or clinical condition requires specialized transportation. The service is designed to keep medical supervision continuous while patients are moved to the right level of care as efficiently as possible.',
    includes: [
      'Medical transport by land or air when needed',
      'Continuous support during patient transfer',
      'Coordination with urgent care or receiving teams',
      'Transfer planning based on clinical need and safety',
    ],
    idealFor: [
      'Patients requiring urgent transfer',
      'Cases where distance or timing affects care',
      'Individuals who need monitored transport between facilities',
    ],
    relatedDepartments: ['Emergency & Critical Care', 'Diagnostic Imaging', 'Internal Medicine'],
    relatedSpecialists: ['Emergency Medicine Specialists', 'Critical Care Team', 'Transport Coordination Team'],
  },
];

export const serviceRows: ServiceRow[] = [
  {
    id: 'general-specialist-consultations-row',
    number: '01',
    title: 'General and Specialist Consultations',
    description:
      'Primary and specialty evaluations that guide diagnosis, treatment, and ongoing patient support.',
    overview:
      'Consultations are often the first step in a patient journey, and AMC Hospitals uses them to create clarity early. Our clinicians assess symptoms carefully, identify the right next step, and connect patients to testing, treatment, or specialty review without unnecessary friction.',
    includes: [
      'Initial medical assessment and symptom review',
      'Specialist referral when focused input is needed',
      'Diagnostic guidance and treatment planning',
      'Follow-up recommendations aligned with the care plan',
    ],
    idealFor: [
      'Patients with new or ongoing health concerns',
      'Individuals seeking a clear starting point for care',
      'People who may need specialty input or referral',
    ],
    relatedDepartments: ['Internal Medicine', 'Women\'s Health', 'Pediatrics'],
    relatedSpecialists: ['Internists', 'Specialists', 'Care Coordination Team'],
  },
  {
    id: 'emergency-medical-care',
    number: '02',
    title: 'Emergency and 24/7 Medical Care',
    description:
      'Urgent medical attention available at AMC facilities or at the patient\'s location when needed.',
    overview:
      'Emergency care is built around speed, coordination, and clear clinical decision-making. AMC Hospitals supports urgent assessment, stabilization, and the right next step, whether that means treatment in our facilities, transfer support, or coordinated care at the patient\'s location.',
    includes: [
      'Fast triage and urgent medical assessment',
      'Care coordination at the facility or on location',
      'Stabilization support and escalation when required',
      'Connection with diagnostics, specialists, or transfer care',
    ],
    idealFor: [
      'Patients with sudden or severe symptoms',
      'Cases where immediate response is essential',
      'Individuals who need care at the facility or on location',
    ],
    relatedDepartments: ['Emergency & Critical Care', 'Diagnostic Imaging', 'Internal Medicine'],
    relatedSpecialists: ['Emergency Medicine Specialists', 'Critical Care Team', 'Transport Coordination Team'],
  },
  {
    id: 'diagnostic-imaging',
    number: '03',
    title: 'Diagnostic Imaging: X-Rays and CT Scans',
    description:
      'Clear imaging support for injuries, internal conditions, and treatment planning.',
    overview:
      'Diagnostic imaging helps AMC Hospitals confirm findings and shape next-step care with more confidence. X-rays and CT scans support everything from injury evaluation to deeper clinical assessment, providing physicians with the visual detail they need to move forward responsibly.',
    includes: [
      'X-ray support for common diagnostic needs',
      'CT scanning for more detailed internal assessment',
      'Rapid reporting that supports clinical decisions',
      'Coordination with consultation and follow-up care',
    ],
    idealFor: [
      'Patients who need diagnostic confirmation',
      'Cases where imaging is part of treatment planning',
      'Individuals requiring more detailed internal review',
    ],
    relatedDepartments: ['Diagnostic Imaging', 'Orthopedics', 'Emergency & Critical Care'],
    relatedSpecialists: ['Radiologists', 'Orthopedic Specialists', 'Emergency Medicine Specialists'],
  },
  {
    id: 'laboratory-testing-analyses',
    number: '04',
    title: 'Laboratory Testing and Analyses',
    description:
      'Accurate testing and analysis that support timely diagnosis and confident decisions.',
    overview:
      'Laboratory testing is an essential part of patient care at AMC Hospitals, supporting diagnosis, monitoring, and treatment planning. The service is structured to provide reliable results that help clinicians interpret symptoms, track progress, and coordinate next steps with less delay.',
    includes: [
      'Routine and urgent laboratory testing',
      'Testing that supports diagnosis and monitoring',
      'Results used to inform treatment planning',
      'Coordination with consultations and specialty review',
    ],
    idealFor: [
      'Patients who need diagnostic confirmation',
      'Individuals managing ongoing conditions',
      'People preparing for treatment or follow-up care',
    ],
    relatedDepartments: ['Internal Medicine', 'Pediatrics', 'Diagnostic Imaging'],
    relatedSpecialists: ['Internists', 'Pediatricians', 'Clinical Support Teams'],
  },
  {
    id: 'home-consultations-home-nursing',
    number: '05',
    title: 'Home Consultations and Home Nursing',
    description:
      'Care delivered at the patient\'s location for evaluation, follow-up, and recovery support.',
    overview:
      'When traveling to the hospital is not ideal, AMC Hospitals can extend care to the patient\'s location through consultations and nursing support. This allows evaluation, monitoring, and follow-up to continue in a setting that is more convenient while still remaining clinically coordinated.',
    includes: [
      'Medical consultations at the patient\'s location',
      'Nursing support for recovery and monitoring',
      'Medication guidance and follow-up coordination',
      'Care planning that connects back to the hospital team',
    ],
    idealFor: [
      'Patients with mobility or travel limitations',
      'Individuals recovering at home or in a hotel',
      'Cases that benefit from follow-up outside the hospital',
    ],
    relatedDepartments: ['Internal Medicine', 'Emergency & Critical Care', 'Women\'s Health'],
    relatedSpecialists: ['Internists', 'Nursing Team', 'Care Coordination Team'],
  },
  {
    id: 'ambulance-transfers',
    number: '06',
    title: 'Ground and Air Ambulance Transfers',
    description:
      'Specialized transport by land or air with continuous medical supervision.',
    overview:
      'Ground and air ambulance transfers are designed for safe movement when a patient needs more than ordinary transportation. AMC Hospitals coordinates the transfer process carefully so clinical oversight continues during travel and the receiving team is prepared before arrival.',
    includes: [
      'Transfer support by land or air',
      'Continuous medical monitoring during transport',
      'Coordination with receiving teams and facilities',
      'Transfer planning based on urgency and safety',
    ],
    idealFor: [
      'Patients needing interfacility transfer',
      'Urgent cases where time and distance matter',
      'Individuals who require monitored transport',
    ],
    relatedDepartments: ['Emergency & Critical Care', 'Internal Medicine', 'Diagnostic Imaging'],
    relatedSpecialists: ['Emergency Medicine Specialists', 'Critical Care Team', 'Transport Coordination Team'],
  },
  {
    id: 'hemodialysis-support',
    number: '07',
    title: 'Hemodialysis Support',
    description:
      'Renal care delivered in a safe, monitored environment for patients who require dialysis.',
    overview:
      'Hemodialysis support at AMC Hospitals is built around safety, continuity, and close clinical monitoring. The service helps patients receive the treatment they need in a controlled setting while maintaining coordination with the broader medical team and follow-up plan.',
    includes: [
      'Dialysis treatment in a clinical environment',
      'Monitoring and support throughout the session',
      'Coordination with nephrology and internal medicine teams',
      'Follow-up planning for ongoing renal care',
    ],
    idealFor: [
      'Patients who require ongoing dialysis treatment',
      'Individuals needing monitored renal support',
      'Cases where continuity of care is a priority',
    ],
    relatedDepartments: ['Nephrology', 'Internal Medicine', 'Emergency & Critical Care'],
    relatedSpecialists: ['Nephrologists', 'Internists', 'Clinical Support Teams'],
  },
  {
    id: 'medical-equipment-rental',
    number: '08',
    title: 'Medical Equipment Rental',
    description:
      'Access to selected medical equipment for short- or long-term recovery needs.',
    overview:
      'Medical equipment rental helps patients continue recovery with the tools they need without unnecessary delay. AMC Hospitals uses this service to support comfort, mobility, monitoring, and home-based care when equipment can make the recovery process safer and easier to manage.',
    includes: [
      'Short- or long-term equipment access',
      'Support for home recovery and monitoring',
      'Guidance on use and care of the equipment',
      'Coordination with medical follow-up when needed',
    ],
    idealFor: [
      'Patients recovering at home',
      'Individuals who need temporary clinical equipment',
      'Cases where recovery support is better managed outside the hospital',
    ],
    relatedDepartments: ['Internal Medicine', 'Orthopedics', 'Emergency & Critical Care'],
    relatedSpecialists: ['Recovery Support Team', 'Internists', 'Orthopedic Specialists'],
  },
];

export function getFeaturedServiceById(id: string) {
  return featuredServices.find((service) => service.id === id) ?? null;
}

export function getServiceRowById(id: string) {
  return serviceRows.find((row) => row.id === id) ?? null;
}
