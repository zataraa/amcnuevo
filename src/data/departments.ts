export type Department = {
  id: string;
  slug: string;
  name: string;
  iconName: string;
  shortDescription: string;
  fullDescription: string;
  keyCareAreas: string[];
  commonReasonsToVisit: string[];
  relatedServices: string[];
  relatedSpecialties: string[];
  ctaLabel: string;
};

export const departments: Department[] = [
  {
    id: 'emergency-critical-care',
    slug: 'emergency-critical-care',
    name: 'Emergency & Critical Care',
    iconName: 'Siren',
    shortDescription:
      'Immediate medical attention for urgent and critical conditions, supported by rapid assessment, advanced monitoring and coordinated emergency response.',
    fullDescription:
      'Our Emergency & Critical Care Department operates 24 hours a day, 7 days a week, providing immediate triage and life-saving interventions for patients of all ages. Staffed by board-certified emergency physicians and supported by on-call specialists across every discipline, this department is equipped with resuscitation bays, advanced monitoring systems and a dedicated trauma pathway that ensures every second counts.',
    keyCareAreas: [
      'Urgent medical evaluation',
      'Trauma support',
      'Critical care stabilization',
      'Rapid diagnostics',
      'Emergency treatment coordination',
    ],
    commonReasonsToVisit: [
      'Severe or sudden chest pain',
      'Difficulty breathing',
      'High fever in adults or children',
      'Traumatic injuries',
      'Sudden neurological symptoms',
      'Severe abdominal pain',
    ],
    relatedServices: [
      'Advanced Cardiac Life Support',
      'Emergency Imaging',
      'Rapid Laboratory Testing',
      'Intensive Monitoring',
    ],
    relatedSpecialties: ['Emergency Medicine', 'Critical Care', 'Cardiology', 'Neurology'],
    ctaLabel: 'Request Emergency Consultation',
  },
  {
    id: 'internal-medicine',
    slug: 'internal-medicine',
    name: 'Internal Medicine',
    iconName: 'Stethoscope',
    shortDescription:
      'Comprehensive adult medical care focused on accurate diagnosis, chronic disease management, and preventive health through coordinated clinical evaluation.',
    fullDescription:
      'The Department of Internal Medicine serves as the foundation of adult healthcare at AMC Hospitals. Our internists manage a broad spectrum of conditions — from common illnesses to complex, multi-system disorders — applying evidence-based diagnostics and long-term disease management strategies. We act as the integrating force within the hospital, coordinating referrals and ensuring continuity of care across all specialties.',
    keyCareAreas: [
      'Adult primary and chronic care',
      'Metabolic disease management',
      'Hypertension and cardiovascular risk',
      'Infectious disease evaluation',
      'Multi-specialty care coordination',
    ],
    commonReasonsToVisit: [
      'Persistent fatigue or unexplained symptoms',
      'Diabetes and blood sugar management',
      'Elevated cholesterol or blood pressure',
      'Recurrent infections',
      'Annual health evaluations',
      'Complex diagnostic workups',
    ],
    relatedServices: [
      'Comprehensive Health Screening',
      'Chronic Disease Management',
      'Laboratory Diagnostics',
      'Preventive Health Programs',
    ],
    relatedSpecialties: ['Internal Medicine', 'Endocrinology', 'Infectious Disease'],
    ctaLabel: 'Request an Appointment',
  },
  {
    id: 'cardiology',
    slug: 'cardiology',
    name: 'Cardiology',
    iconName: 'HeartPulse',
    shortDescription:
      'Advanced cardiovascular diagnosis and treatment — from preventive heart care and non-invasive imaging to management of complex cardiac conditions.',
    fullDescription:
      'Our Cardiology Department combines state-of-the-art imaging technology with clinical expertise to deliver precise evaluation and personalized cardiac care. Our cardiologists manage a full range of heart conditions — including coronary artery disease, arrhythmias, heart failure, and valvular disorders — using the latest non-invasive and interventional techniques. Patient education and long-term risk reduction are central to every care plan.',
    keyCareAreas: [
      'Preventive cardiology',
      'Echocardiography and cardiac imaging',
      'Arrhythmia evaluation and management',
      'Heart failure management',
      'Hypertension treatment',
    ],
    commonReasonsToVisit: [
      'Chest pain or tightness',
      'Palpitations or irregular heartbeat',
      'Elevated blood pressure',
      'Shortness of breath',
      'Family history of heart disease',
      'Post-cardiac event follow-up',
    ],
    relatedServices: [
      'Electrocardiography (ECG)',
      'Stress Testing',
      'Holter Monitoring',
      'Echocardiography',
    ],
    relatedSpecialties: ['Cardiology', 'Pediatric Cardiology', 'Internal Medicine'],
    ctaLabel: 'Request Cardiac Consultation',
  },
  {
    id: 'pediatrics',
    slug: 'pediatrics',
    name: 'Pediatrics',
    iconName: 'Baby',
    shortDescription:
      'Compassionate, expert care for infants, children and adolescents — from routine development check-ups to complex pediatric conditions.',
    fullDescription:
      'Our Pediatric Department is a dedicated healthcare environment designed for the unique medical, emotional, and developmental needs of children from birth through adolescence. Our pediatricians work alongside pediatric subspecialists, nurses, and child life specialists to create care plans that put both children and families at ease. We cover newborn evaluations, childhood immunizations, growth and development monitoring, and the management of acute and chronic pediatric conditions.',
    keyCareAreas: [
      'Newborn and infant care',
      'Childhood development assessments',
      'Pediatric acute illness management',
      'Chronic condition follow-up',
      'Adolescent medicine',
    ],
    commonReasonsToVisit: [
      'Fever, cough or respiratory illness',
      'Routine well-child visits',
      'Growth and development concerns',
      'Behavioral or learning issues',
      'Allergies or asthma',
      'Immunizations and vaccinations',
    ],
    relatedServices: [
      'Newborn Screening',
      'Pediatric Immunization Program',
      'Growth Monitoring',
      'Pediatric Nutrition Counseling',
    ],
    relatedSpecialties: ['Pediatrics', 'Pediatric Cardiology', 'Neonatology'],
    ctaLabel: 'Request Pediatric Appointment',
  },
  {
    id: 'womens-health',
    slug: 'womens-health',
    name: "Women's Health",
    iconName: 'Heart',
    shortDescription:
      "Integrated care for women at every life stage — from adolescent health and reproductive care to menopause management and gynecologic surgery.",
    fullDescription:
      "Our Women's Health Department provides a comprehensive, respectful and confidential environment for the full spectrum of female healthcare. Our gynecologists and women's health specialists are committed to evidence-based practice, minimally invasive procedures and clear communication at every stage. We support women through routine preventive care, reproductive health, high-risk pregnancy monitoring, and the management of complex gynecologic conditions.",
    keyCareAreas: [
      'Gynecological screening and preventive care',
      'Reproductive health and family planning',
      'Minimally invasive gynecologic surgery',
      'Menopause and hormonal management',
      'Cervical and breast health monitoring',
    ],
    commonReasonsToVisit: [
      'Annual gynecological examination',
      'Irregular menstrual cycles',
      'Pelvic pain or discomfort',
      'Family planning consultation',
      'Menopausal symptoms',
      'Cervical or breast screening',
    ],
    relatedServices: [
      'Cervical Cytology (Pap Smear)',
      'Pelvic Ultrasound',
      'Breast Imaging',
      'Colposcopy',
    ],
    relatedSpecialties: ['Gynecology', 'Obstetrics', 'Internal Medicine'],
    ctaLabel: "Request Women's Health Appointment",
  },
  {
    id: 'orthopedics',
    slug: 'orthopedics',
    name: 'Orthopedics',
    iconName: 'Bone',
    shortDescription:
      'Specialist musculoskeletal care covering joints, bones, spine and sports injuries — using minimally invasive techniques and evidence-based rehabilitation protocols.',
    fullDescription:
      'The Orthopedics Department at AMC Hospitals provides expert evaluation and surgical or non-surgical treatment for a comprehensive range of bone, joint, muscle, and connective tissue conditions. Our orthopedic surgeons work closely with physical therapists and rehabilitation specialists to deliver complete care — from first consultation through full recovery. We specialize in minimally invasive surgery, joint preservation, and sports medicine to help patients return to an active life.',
    keyCareAreas: [
      'Knee and hip reconstruction',
      'Shoulder and elbow surgery',
      'Spine evaluation and treatment',
      'Sports medicine and injury care',
      'Fracture management',
    ],
    commonReasonsToVisit: [
      'Persistent joint pain or stiffness',
      'Sports or activity-related injuries',
      'Back or neck pain',
      'Limited range of motion',
      'Fractures or trauma',
      'Pre- and post-surgical rehabilitation',
    ],
    relatedServices: [
      'Musculoskeletal Ultrasound',
      'Orthopedic Imaging',
      'Physiotherapy',
      'Minimally Invasive Surgery',
    ],
    relatedSpecialties: ['Orthopedics', 'Sports Medicine', 'Rehabilitation'],
    ctaLabel: 'Request Orthopedic Consultation',
  },
  {
    id: 'general-surgery',
    slug: 'general-surgery',
    name: 'General Surgery',
    iconName: 'Scissors',
    shortDescription:
      'Expert surgical care for abdominal, gastrointestinal and soft-tissue conditions — with a focus on minimally invasive techniques, precision and fast recovery.',
    fullDescription:
      'Our General Surgery Department delivers high-quality, elective and emergency surgical care for a broad range of abdominal and soft-tissue conditions. Our surgeons are experienced in both open and laparoscopic approaches, consistently applying minimally invasive techniques to reduce recovery time, minimize risk, and improve patient outcomes. The department works in close collaboration with gastroenterology, oncology, and anesthesiology to provide integrated surgical pathways.',
    keyCareAreas: [
      'Laparoscopic and open abdominal surgery',
      'Hernia repair',
      'Gastrointestinal procedures',
      'Appendix and gallbladder surgery',
      'Soft-tissue tumor removal',
    ],
    commonReasonsToVisit: [
      'Abdominal pain requiring surgical evaluation',
      'Gallstones or gallbladder disease',
      'Hernia symptoms',
      'Appendicitis',
      'Gastrointestinal conditions requiring surgery',
      'Soft-tissue masses or lumps',
    ],
    relatedServices: [
      'Laparoscopic Cholecystectomy',
      'Hernia Repair',
      'Appendectomy',
      'Pre-operative Assessment',
    ],
    relatedSpecialties: ['General Surgery', 'Gastroenterology', 'Anesthesiology'],
    ctaLabel: 'Request Surgical Consultation',
  },
  {
    id: 'diagnostic-imaging',
    slug: 'diagnostic-imaging',
    name: 'Diagnostic Imaging',
    iconName: 'ScanLine',
    shortDescription:
      'High-resolution medical imaging across MRI, CT, X-ray and ultrasound — providing fast, accurate visual diagnostics to support every clinical team.',
    fullDescription:
      'The Diagnostic Imaging Department is the visual backbone of clinical decision-making at AMC Hospitals. Equipped with advanced MRI, multi-slice CT, digital X-ray, fluoroscopy, and ultrasound technology, our radiologists deliver precise, timely reports to guide diagnosis and treatment across all specialties. We operate extended hours with urgent imaging capacity, ensuring clinical teams always have the diagnostic information they need when they need it.',
    keyCareAreas: [
      'MRI and CT scanning',
      'Digital X-ray and fluoroscopy',
      'Ultrasound and Doppler imaging',
      'Breast imaging',
      'Musculoskeletal and neurological imaging',
    ],
    commonReasonsToVisit: [
      'Referral for imaging from any specialty',
      'Chest X-ray or CT for respiratory symptoms',
      'Brain or spine MRI',
      'Abdominal ultrasound',
      'Bone or joint imaging',
      'Vascular Doppler studies',
    ],
    relatedServices: [
      'MRI Scanning',
      'CT Scanning',
      'Ultrasound Imaging',
      'Digital Radiology',
    ],
    relatedSpecialties: ['Diagnostic Imaging', 'Neurology', 'Cardiology', 'Orthopedics'],
    ctaLabel: 'Request Imaging Referral',
  },
  {
    id: 'laboratory-diagnostics',
    slug: 'laboratory-diagnostics',
    name: 'Laboratory & Diagnostics',
    iconName: 'FlaskConical',
    shortDescription:
      'On-site clinical laboratory delivering accurate pathology, haematology, biochemistry and microbiology results with rapid turnaround for both routine and urgent tests.',
    fullDescription:
      'Our on-site Laboratory & Diagnostics Department processes a comprehensive range of clinical tests — from routine blood panels and urinalysis to specialized microbiological cultures, hormone assays, and molecular diagnostics. Equipped with automated analyzers and staffed by experienced clinical laboratory scientists, the department provides rapid turnaround for urgent clinical decisions and same-day results for most routine tests.',
    keyCareAreas: [
      'Clinical biochemistry and metabolic panels',
      'Haematology and blood count analysis',
      'Microbiology and culture testing',
      'Hormone and endocrine testing',
      'Molecular and genetic diagnostics',
    ],
    commonReasonsToVisit: [
      'Routine blood work',
      'Pre-operative laboratory testing',
      'Thyroid or hormonal panels',
      'Infection or culture testing',
      'Lipid and glucose monitoring',
      'Urgent clinical laboratory support',
    ],
    relatedServices: [
      'Complete Blood Count',
      'Metabolic Panel',
      'Thyroid Function Tests',
      'Urinalysis',
    ],
    relatedSpecialties: ['Internal Medicine', 'Endocrinology', 'Infectious Disease', 'Oncology'],
    ctaLabel: 'Request Laboratory Tests',
  },
  {
    id: 'preventive-medicine',
    slug: 'preventive-medicine',
    name: 'Preventive Medicine',
    iconName: 'ShieldCheck',
    shortDescription:
      'Proactive health programs designed to detect risk early, protect your long-term wellbeing, and build sustainable healthy habits with clinical guidance.',
    fullDescription:
      'Preventive Medicine at AMC Hospitals is centered on the belief that protecting health is just as important as treating illness. Our preventive medicine specialists design individualized health screening programs, cardiovascular risk assessments, cancer screening pathways, and wellness plans tailored to age, lifestyle, and personal history. We work across departments to identify risk factors early and intervene before conditions become serious.',
    keyCareAreas: [
      'Comprehensive health check programs',
      'Cardiovascular risk screening',
      'Cancer screening and surveillance',
      'Vaccination and immunization',
      'Lifestyle and wellness counseling',
    ],
    commonReasonsToVisit: [
      'Annual full health evaluation',
      'Executive health check',
      'Cancer risk assessment',
      'Travel health and vaccination',
      'Weight or metabolic management',
      'Workplace or insurance health screening',
    ],
    relatedServices: [
      'Full Health Screening Package',
      'Cancer Risk Assessment',
      'Nutritional Counseling',
      'Travel Medicine',
    ],
    relatedSpecialties: ['Preventive Medicine', 'Internal Medicine', 'Cardiology', 'Oncology'],
    ctaLabel: 'Request Health Screening',
  },
  {
    id: 'rehabilitation',
    slug: 'rehabilitation',
    name: 'Rehabilitation & Physical Therapy',
    iconName: 'Activity',
    shortDescription:
      'Evidence-based rehabilitation programs to restore movement, relieve pain and support recovery after surgery, injury, neurological events or chronic conditions.',
    fullDescription:
      'Our Rehabilitation & Physical Therapy Department provides structured, individualized recovery programs for patients recovering from surgery, trauma, neurological events, or chronic musculoskeletal conditions. Our team of physiotherapists, occupational therapists, and rehabilitation specialists collaborate closely with orthopedic surgeons, neurologists, and cardiologists to ensure rehabilitation is an integrated part of every treatment plan — not an afterthought.',
    keyCareAreas: [
      'Post-surgical rehabilitation',
      'Neurological rehabilitation',
      'Musculoskeletal physiotherapy',
      'Cardiac and pulmonary rehabilitation',
      'Sports injury recovery',
    ],
    commonReasonsToVisit: [
      'Recovery after joint replacement surgery',
      'Post-stroke rehabilitation',
      'Back and neck pain management',
      'Sports injury recovery',
      'Balance and mobility impairment',
      'Chronic pain programs',
    ],
    relatedServices: [
      'Manual Therapy',
      'Electrotherapy',
      'Hydrotherapy',
      'Occupational Therapy',
    ],
    relatedSpecialties: ['Rehabilitation', 'Orthopedics', 'Neurology', 'Cardiology'],
    ctaLabel: 'Request Rehabilitation Assessment',
  },
  {
    id: 'intensive-care-unit',
    slug: 'intensive-care-unit',
    name: 'Intensive Care Unit',
    iconName: 'Monitor',
    shortDescription:
      'Specialized high-dependency care for critically ill patients, with continuous monitoring, advanced life support, and a multidisciplinary clinical team available around the clock.',
    fullDescription:
      'The Intensive Care Unit (ICU) at AMC Hospitals provides the highest level of in-hospital care for patients with life-threatening conditions or those requiring complex post-operative monitoring. Our ICU beds are equipped with advanced ventilatory support, hemodynamic monitoring, and continuous vital sign surveillance. Intensivists, nurses, respiratory therapists and pharmacists collaborate in a structured daily care model to ensure the safest, most effective treatment for every critically ill patient.',
    keyCareAreas: [
      'Mechanical ventilation and respiratory support',
      'Hemodynamic monitoring and management',
      'Post-operative critical care',
      'Sepsis and infection management',
      'Multi-organ support',
    ],
    commonReasonsToVisit: [
      'Post-major surgery recovery',
      'Respiratory failure or ventilator support',
      'Sepsis or severe infection',
      'Hemodynamic instability',
      'Multi-trauma care',
      'Organ failure support',
    ],
    relatedServices: [
      'Mechanical Ventilation',
      'Continuous Monitoring',
      'Intravenous Nutrition',
      'Dialysis Support',
    ],
    relatedSpecialties: ['Critical Care', 'Pulmonology', 'Cardiology', 'Infectious Disease'],
    ctaLabel: 'Contact Care Coordination',
  },
];

export type MedicalSpecialty = {
  id: string;
  slug: string;
  name: string;
  iconName: string;
  shortDescription: string;
  overview: string;
  commonCareAreas: string[];
  whenPatientsMayNeed: string[];
  relatedServices: string[];
};

export const medicalSpecialties: MedicalSpecialty[] = [
  {
    id: 'general-medicine',
    slug: 'general-medicine',
    name: 'General Medicine',
    iconName: 'Stethoscope',
    shortDescription:
      'Preventive care, diagnosis, and treatment of common health conditions, serving as the primary point of care for patients of all ages.',
    overview:
      'General Medicine is often the first point of contact for patients who need clear direction, clinical evaluation, or ongoing support for everyday health concerns.',
    commonCareAreas: ['Preventive care', 'Initial diagnosis', 'Routine follow-up'],
    whenPatientsMayNeed: ['New or unexplained symptoms', 'Annual checkups', 'Care coordination'],
    relatedServices: ['Medical consultations', 'Preventive checkups', 'Laboratory testing'],
  },
  {
    id: 'plastic-surgery',
    slug: 'plastic-surgery',
    name: 'Plastic Surgery',
    iconName: 'Scissors',
    shortDescription:
      'Reconstructive, restorative, and aesthetic surgical care focused on appearance, function, and patient confidence.',
    overview:
      'Plastic Surgery combines reconstructive and aesthetic procedures with a careful emphasis on both function and appearance.',
    commonCareAreas: ['Reconstructive procedures', 'Soft tissue repair', 'Post-surgical planning'],
    whenPatientsMayNeed: ['Restorative or cosmetic goals', 'Tissue or skin repair', 'Post-injury reconstruction'],
    relatedServices: ['Surgery', 'Recovery support', 'Imaging support'],
  },
  {
    id: 'neurology',
    slug: 'neurology',
    name: 'Neurology',
    iconName: 'Brain',
    shortDescription:
      'Diagnosis and care for conditions affecting the brain, spinal cord, nerves, and neurological function.',
    overview:
      'Neurology focuses on disorders of the nervous system and helps patients understand symptoms that affect movement, sensation, memory, or coordination.',
    commonCareAreas: ['Headache evaluation', 'Nerve disorders', 'Neurological follow-up'],
    whenPatientsMayNeed: ['Seizures or persistent headaches', 'Weakness or numbness', 'Neurological changes'],
    relatedServices: ['Radiology', 'Emergency medicine', 'Rehabilitation'],
  },
  {
    id: 'oncology',
    slug: 'oncology',
    name: 'Oncology',
    iconName: 'Ribbon',
    shortDescription:
      'Prevention, diagnosis, treatment guidance, and coordinated support for patients facing cancer-related conditions.',
    overview:
      'Oncology supports patients through cancer-related evaluation, planning, and coordinated care with a focus on clarity, support, and continuity.',
    commonCareAreas: ['Diagnostic review', 'Treatment planning', 'Ongoing coordination'],
    whenPatientsMayNeed: ['Suspicious findings', 'Cancer follow-up', 'Specialist guidance'],
    relatedServices: ['Laboratory testing', 'Diagnostic imaging', 'Specialty consultations'],
  },
  {
    id: 'pulmonology',
    slug: 'pulmonology',
    name: 'Pulmonology',
    iconName: 'Wind',
    shortDescription:
      'Care for respiratory conditions affecting the lungs and breathing system, helping patients breathe easier and maintain pulmonary health.',
    overview:
      'Pulmonology addresses breathing and lung health with diagnostic and treatment support for both acute and ongoing respiratory conditions.',
    commonCareAreas: ['Breathing evaluation', 'Lung function support', 'Respiratory follow-up'],
    whenPatientsMayNeed: ['Shortness of breath', 'Persistent cough', 'Respiratory disease management'],
    relatedServices: ['Radiology', 'Emergency medicine', 'Respiratory therapy'],
  },
  {
    id: 'cardiology-specialty',
    slug: 'cardiology-specialty',
    name: 'Cardiology',
    iconName: 'HeartPulse',
    shortDescription:
      'Evaluation and management of heart and circulatory conditions, with a focus on prevention, diagnosis, and treatment planning.',
    overview:
      'Cardiology provides assessment and management for conditions affecting the heart and circulation, with prevention and timely diagnosis at the center of care.',
    commonCareAreas: ['Heart health evaluation', 'Cardiovascular risk', 'Ongoing monitoring'],
    whenPatientsMayNeed: ['Chest symptoms', 'Blood pressure concerns', 'Heart follow-up'],
    relatedServices: ['Interventional cardiology', 'Diagnostic imaging', 'Emergency care'],
  },
  {
    id: 'general-surgery-specialty',
    slug: 'general-surgery-specialty',
    name: 'General Surgery',
    iconName: 'Scissors',
    shortDescription:
      'Surgical treatment for conditions affecting the abdomen, digestive system, soft tissues, and other organs.',
    overview:
      'General Surgery covers a broad range of procedures that require careful surgical evaluation, planning, and recovery support.',
    commonCareAreas: ['Abdominal surgery', 'Soft tissue procedures', 'Pre- and post-operative care'],
    whenPatientsMayNeed: ['Surgical assessment', 'Abdominal pain', 'Procedural planning'],
    relatedServices: ['Surgery', 'Anesthesiology', 'Hospitalization'],
  },
  {
    id: 'neurosurgery',
    slug: 'neurosurgery',
    name: 'Neurosurgery',
    iconName: 'Brain',
    shortDescription:
      'Surgical care for selected brain, spine, and nervous system conditions requiring advanced specialist intervention.',
    overview:
      'Neurosurgery focuses on selected conditions of the brain, spine, and nervous system that require precise surgical intervention.',
    commonCareAreas: ['Brain surgery', 'Spine surgery', 'Nervous system intervention'],
    whenPatientsMayNeed: ['Complex neurological conditions', 'Spine concerns', 'Surgical referral'],
    relatedServices: ['Radiology', 'Emergency medicine', 'Rehabilitation'],
  },
  {
    id: 'urology',
    slug: 'urology',
    name: 'Urology',
    iconName: 'FlaskConical',
    shortDescription:
      'Diagnosis and treatment of urinary tract and male reproductive system conditions, including kidney, bladder, prostate, and related concerns.',
    overview:
      'Urology supports urinary tract health and related conditions with diagnosis, treatment, and follow-up care.',
    commonCareAreas: ['Kidney and bladder care', 'Prostate concerns', 'Urinary tract evaluation'],
    whenPatientsMayNeed: ['Urinary symptoms', 'Kidney or bladder concerns', 'Prostate follow-up'],
    relatedServices: ['Laboratory testing', 'Radiology', 'Specialty consultations'],
  },
  {
    id: 'radiology-specialty',
    slug: 'radiology-specialty',
    name: 'Radiology',
    iconName: 'ScanLine',
    shortDescription:
      'Advanced imaging support for accurate diagnosis and timely treatment planning.',
    overview:
      'Radiology provides the imaging support that helps physicians move from symptoms to clear diagnosis and treatment planning.',
    commonCareAreas: ['X-rays', 'CT imaging', 'Diagnostic reporting'],
    whenPatientsMayNeed: ['Imaging referral', 'Injury assessment', 'Treatment planning'],
    relatedServices: ['X-rays', 'CT scans', 'Diagnostic imaging'],
  },
  {
    id: 'nephrology',
    slug: 'nephrology',
    name: 'Nephrology',
    iconName: 'ShieldCheck',
    shortDescription:
      'Care for kidney function, renal disorders, and long-term management to protect renal health.',
    overview:
      'Nephrology focuses on kidney function, renal health, and long-term management for patients who require ongoing support.',
    commonCareAreas: ['Kidney function', 'Renal disorders', 'Ongoing renal monitoring'],
    whenPatientsMayNeed: ['Kidney concerns', 'Dialysis support', 'Renal follow-up'],
    relatedServices: ['Hemodialysis', 'Laboratory testing', 'Internal medicine'],
  },
  {
    id: 'respiratory-therapy',
    slug: 'respiratory-therapy',
    name: 'Respiratory Therapy',
    iconName: 'Activity',
    shortDescription:
      'Support for patients with breathing difficulties through specialized therapies and respiratory care.',
    overview:
      'Respiratory Therapy supports patients who need assistance with breathing, airway care, or lung function support.',
    commonCareAreas: ['Breathing support', 'Therapeutic assistance', 'Lung function care'],
    whenPatientsMayNeed: ['Breathing difficulty', 'Recovery support', 'Respiratory care'],
    relatedServices: ['Emergency medicine', 'Pulmonology', 'Hospital care'],
  },
  {
    id: 'ent',
    slug: 'otorhinolaryngology-ent',
    name: 'Otorhinolaryngology (ENT)',
    iconName: 'Users',
    shortDescription:
      'Diagnosis and treatment of ear, nose, and throat conditions, including hearing, sinus, voice, and swallowing concerns.',
    overview:
      'ENT care supports conditions affecting the ear, nose, throat, hearing, voice, and swallowing with focused evaluation and treatment.',
    commonCareAreas: ['Ear and hearing care', 'Sinus and nasal issues', 'Voice and swallowing'],
    whenPatientsMayNeed: ['Hearing changes', 'Sinus concerns', 'Throat or voice issues'],
    relatedServices: ['General medicine', 'Radiology', 'Specialty consultations'],
  },
  {
    id: 'traumatology-orthopedics',
    slug: 'traumatology-orthopedics',
    name: 'Traumatology & Orthopedics',
    iconName: 'Bone',
    shortDescription:
      'Diagnosis, treatment, and rehabilitation of bone, joint, muscle, and musculoskeletal injuries.',
    overview:
      'Traumatology & Orthopedics cares for injuries and conditions affecting bones, joints, muscles, and movement.',
    commonCareAreas: ['Fracture care', 'Joint conditions', 'Musculoskeletal recovery'],
    whenPatientsMayNeed: ['Injury or trauma', 'Joint pain', 'Mobility concerns'],
    relatedServices: ['Surgery', 'Radiology', 'Therapy & rehabilitation'],
  },
  {
    id: 'internal-medicine-specialty',
    slug: 'internal-medicine-specialty',
    name: 'Internal Medicine',
    iconName: 'Stethoscope',
    shortDescription:
      'Comprehensive adult medical care focused on prevention, diagnosis, and management of complex or chronic conditions.',
    overview:
      'Internal Medicine delivers comprehensive adult care for prevention, diagnosis, and the management of complex or chronic conditions.',
    commonCareAreas: ['Adult care', 'Chronic disease management', 'Preventive review'],
    whenPatientsMayNeed: ['Complex symptoms', 'Long-term monitoring', 'Adult health evaluation'],
    relatedServices: ['Laboratory testing', 'Medical consultations', 'Preventive care'],
  },
  {
    id: 'interventional-cardiology',
    slug: 'interventional-cardiology',
    name: 'Interventional Cardiology',
    iconName: 'HeartPulse',
    shortDescription:
      'Minimally invasive procedures for selected coronary and vascular conditions, supporting blood flow and cardiovascular care.',
    overview:
      'Interventional Cardiology uses minimally invasive procedures to support selected heart and vascular conditions.',
    commonCareAreas: ['Coronary procedures', 'Vascular support', 'Cardiovascular intervention'],
    whenPatientsMayNeed: ['Specialist cardiac procedures', 'Blood flow concerns', 'Advanced heart care'],
    relatedServices: ['Cardiology', 'Radiology', 'Emergency medicine'],
  },
  {
    id: 'interventional-radiology',
    slug: 'interventional-radiology',
    name: 'Interventional Radiology',
    iconName: 'ScanLine',
    shortDescription:
      'Image-guided minimally invasive procedures designed to treat conditions with less pain, shorter recovery times, and reduced need for open surgery.',
    overview:
      'Interventional Radiology combines imaging guidance with minimally invasive procedures to treat selected conditions more efficiently.',
    commonCareAreas: ['Image-guided procedures', 'Minimally invasive treatment', 'Recovery-focused intervention'],
    whenPatientsMayNeed: ['Procedure planning', 'Less invasive treatment', 'Specialist imaging guidance'],
    relatedServices: ['Radiology', 'Surgery', 'Laboratory testing'],
  },
  {
    id: 'anesthesiology',
    slug: 'anesthesiology',
    name: 'Anesthesiology',
    iconName: 'ShieldCheck',
    shortDescription:
      'Patient comfort and safety before, during, and after procedures through anesthesia care and vital-sign monitoring.',
    overview:
      'Anesthesiology supports procedure safety and patient comfort before, during, and after treatment with close monitoring.',
    commonCareAreas: ['Procedure preparation', 'Vital-sign monitoring', 'Comfort and safety'],
    whenPatientsMayNeed: ['Planned surgery', 'Procedural support', 'Perioperative monitoring'],
    relatedServices: ['Surgery', 'Hospitalization', 'Emergency care'],
  },
  {
    id: 'emergency-medicine-specialty',
    slug: 'emergency-medicine-specialty',
    name: 'Emergency Medicine',
    iconName: 'Siren',
    shortDescription:
      'Immediate care for urgent illnesses and injuries, with rapid assessment, stabilization, and treatment support.',
    overview:
      'Emergency Medicine provides rapid assessment, stabilization, and treatment support for urgent illnesses and injuries.',
    commonCareAreas: ['Urgent assessment', 'Stabilization', 'Immediate treatment support'],
    whenPatientsMayNeed: ['Sudden symptoms', 'Injury or trauma', 'Time-sensitive care'],
    relatedServices: ['Emergency care', 'Radiology', 'Laboratory testing'],
  },
  {
    id: 'therapy-rehabilitation',
    slug: 'therapy-rehabilitation',
    name: 'Therapy & Rehabilitation',
    iconName: 'Activity',
    shortDescription:
      'Physical and specialized therapies that help patients regain strength, mobility, and independence after illness, injury, or surgery.',
    overview:
      'Therapy & Rehabilitation helps patients regain strength, mobility, and independence after illness, injury, or surgery.',
    commonCareAreas: ['Mobility support', 'Physical therapy', 'Recovery planning'],
    whenPatientsMayNeed: ['Post-treatment recovery', 'Mobility loss', 'Rehabilitation support'],
    relatedServices: ['Orthopedics', 'General surgery', 'Hospital follow-up'],
  },
];

export function getMedicalSpecialtyById(id: string) {
  return medicalSpecialties.find((specialty) => specialty.id === id) ?? null;
}
