export type Doctor = {
  id: string;
  name: string;
  title: string;
  specialty: string;
  experience: number;
  languages: string[];
  image: string;
  summary: string;
  education: string[];
  areasOfFocus: string[];
  availability: string;
};

export const SPECIALTIES = [
  'All',
  'Internal Medicine',
  'Cardiology',
  'Pediatrics',
  'Gynecology',
  'Orthopedics',
  'Emergency Medicine',
  'General Surgery',
  'Dermatology',
  'Neurology',
  'Diagnostic Imaging',
] as const;

export type Specialty = (typeof SPECIALTIES)[number];

export const doctors: Doctor[] = [
  {
    id: 'dr-miguel-hernandez',
    name: 'Dr. Miguel Ángel Hernández',
    title: 'Cardiology Specialist',
    specialty: 'Cardiology',
    experience: 18,
    languages: ['Spanish', 'English'],
    image: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=600',
    summary:
      'El Dr. Hernández se especializa en diagnóstico cardiovascular no invasivo y cuidado preventivo del corazón, combinando tecnología avanzada de imagen con un enfoque centrado en la salud cardíaca a largo plazo.',
    education: [
      'Médico Cirujano, Universidad Nacional Autónoma de México (UNAM)',
      'Especialidad en Cardiología, Instituto Nacional de Cardiología Ignacio Chávez',
      'Fellowship en Cardiología Intervencionista, Cleveland Clinic',
    ],
    areasOfFocus: [
      'Preventive Cardiology',
      'Hypertension Management',
      'Cardiac Risk Assessment',
      'Echocardiography',
    ],
    availability: 'Monday – Friday, 8:00 – 17:00',
  },
  {
    id: 'dra-sofia-ramirez',
    name: 'Dra. Sofía Ramírez',
    title: 'Pediatric Specialist',
    specialty: 'Pediatrics',
    experience: 14,
    languages: ['Spanish', 'English'],
    image: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg?auto=compress&cs=tinysrgb&w=600',
    summary:
      'La Dra. Ramírez brinda atención pediátrica cálida y clínicamente precisa, acompañando a niños y familias a través de etapas de desarrollo, enfermedades agudas y manejo de condiciones crónicas.',
    education: [
      'Médico Cirujano, Universidad de Guadalajara',
      'Residencia en Pediatría, Hospital Infantil de México Federico Gómez',
      'Certificación en Pediatría, Consejo Mexicano de Pediatría',
    ],
    areasOfFocus: [
      'Child Development',
      'Pediatric Infectious Disease',
      'Neonatal Follow-up',
      'Adolescent Health',
    ],
    availability: 'Monday – Saturday, 9:00 – 18:00',
  },
  {
    id: 'dr-carlos-vega',
    name: 'Dr. Carlos Vega',
    title: 'Orthopedic Surgeon',
    specialty: 'Orthopedics',
    experience: 22,
    languages: ['Spanish', 'English'],
    image: 'https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=600',
    summary:
      'Con más de dos décadas de experiencia quirúrgica, el Dr. Vega se especializa en reconstrucción articular mínimamente invasiva y lesiones musculoesqueléticas, con resultados excepcionales en rodilla y hombro.',
    education: [
      'Médico Cirujano, Instituto Politécnico Nacional',
      'Especialidad en Ortopedia y Traumatología, UNAM',
      'Fellowship en Medicina Deportiva, Hospital for Special Surgery, Nueva York',
    ],
    areasOfFocus: [
      'Knee Reconstruction',
      'Shoulder Arthroscopy',
      'Sports Medicine',
      'Joint Replacement',
    ],
    availability: 'Tuesday – Friday, 8:00 – 16:00',
  },
  {
    id: 'dra-valentina-cruz',
    name: 'Dra. Valentina Cruz',
    title: 'Internal Medicine Specialist',
    specialty: 'Internal Medicine',
    experience: 16,
    languages: ['Spanish', 'English'],
    image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=600',
    summary:
      'La Dra. Cruz aplica un enfoque sistemático y meticuloso al diagnóstico de adultos, gestionando condiciones crónicas y coordinando la atención multidisciplinaria con claridad y compasión.',
    education: [
      'Médico Cirujano, Universidad Autónoma de Nuevo León',
      'Residencia en Medicina Interna, Hospital General de México',
      'Certificación en Medicina Interna, Consejo Mexicano de Medicina Interna',
    ],
    areasOfFocus: [
      'Diabetes Management',
      'Thyroid Disorders',
      'Chronic Disease Management',
      'Preventive Health Screenings',
    ],
    availability: 'Monday – Friday, 7:30 – 16:30',
  },
  {
    id: 'dra-isabella-moreno',
    name: 'Dra. Isabella Moreno',
    title: 'Gynecology Specialist',
    specialty: 'Gynecology',
    experience: 12,
    languages: ['Spanish', 'English'],
    image: 'https://images.pexels.com/photos/5214958/pexels-photo-5214958.jpeg?auto=compress&cs=tinysrgb&w=600',
    summary:
      'La Dra. Moreno brinda atención ginecológica basada en evidencia desde la adolescencia hasta la menopausia, con especial énfasis en procedimientos mínimamente invasivos y educación de la paciente.',
    education: [
      'Médico Cirujano, Universidad de Monterrey',
      'Especialidad en Ginecología y Obstetricia, Instituto Nacional de Perinatología',
      'Certificación en Ginecología, Consejo Mexicano de Ginecología y Obstetricia',
    ],
    areasOfFocus: [
      'Minimally Invasive Gynecologic Surgery',
      'Menopause Management',
      'Reproductive Health',
      'Cervical Screening',
    ],
    availability: 'Monday, Wednesday, Friday, 9:00 – 17:00',
  },
  {
    id: 'dr-alejandro-torres',
    name: 'Dr. Alejandro Torres',
    title: 'Emergency Medicine Specialist',
    specialty: 'Emergency Medicine',
    experience: 11,
    languages: ['Spanish', 'English'],
    image: 'https://images.pexels.com/photos/6749778/pexels-photo-6749778.jpeg?auto=compress&cs=tinysrgb&w=600',
    summary:
      'El Dr. Torres dirige nuestro Departamento de Urgencias con autoridad y calma, destacando en triaje rápido, estabilización de trauma y reanimación de alta complejidad en pacientes de todas las edades.',
    education: [
      'Médico Cirujano, Universidad Iberoamericana',
      'Especialidad en Urgencias Médicas, UNAM',
      'Certificación en Medicina de Emergencias, CONACEM',
    ],
    areasOfFocus: [
      'Trauma Resuscitation',
      'Critical Care Stabilization',
      'Acute Chest Pain',
      'Pediatric Emergencies',
    ],
    availability: '24/7 On-Call Rotation',
  },
  {
    id: 'dra-mariana-flores',
    name: 'Dra. Mariana Flores',
    title: 'Dermatology Specialist',
    specialty: 'Dermatology',
    experience: 9,
    languages: ['Spanish', 'English'],
    image: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=600',
    summary:
      'La Dra. Flores combina experiencia en dermatoscopía y dermatología cosmética para ofrecer diagnósticos precisos y tratamientos efectivos para afecciones médicas y estéticas de la piel.',
    education: [
      'Médico Cirujano, Universidad Anáhuac',
      'Especialidad en Dermatología, Hospital General Dr. Manuel Gea González',
      'Certificación en Dermatología, Consejo Mexicano de Dermatología',
    ],
    areasOfFocus: [
      'Skin Cancer Screening',
      'Inflammatory Skin Conditions',
      'Acne & Rosacea',
      'Cosmetic Dermatology',
    ],
    availability: 'Tuesday – Saturday, 9:00 – 18:00',
  },
  {
    id: 'dr-rodrigo-gutierrez',
    name: 'Dr. Rodrigo Gutiérrez',
    title: 'General Surgeon',
    specialty: 'General Surgery',
    experience: 20,
    languages: ['Spanish', 'English'],
    image: 'https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=600',
    summary:
      'El Dr. Gutiérrez es un cirujano laparoscópico y general de gran experiencia, reconocido por su técnica meticulosa, bajas tasas de complicaciones y un trato tranquilizador que genera confianza en sus pacientes.',
    education: [
      'Médico Cirujano, Universidad Panamericana',
      'Especialidad en Cirugía General, Hospital Español de México',
      'Fellowship en Cirugía Laparoscópica Avanzada, Cleveland Clinic',
    ],
    areasOfFocus: [
      'Laparoscopic Cholecystectomy',
      'Hernia Repair',
      'Colorectal Surgery',
      'Appendectomy',
    ],
    availability: 'Monday – Thursday, 7:00 – 15:00',
  },
  {
    id: 'dra-camila-reyes',
    name: 'Dra. Camila Reyes',
    title: 'Neurology Specialist',
    specialty: 'Neurology',
    experience: 15,
    languages: ['Spanish', 'English'],
    image: 'https://images.pexels.com/photos/5407204/pexels-photo-5407204.jpeg?auto=compress&cs=tinysrgb&w=600',
    summary:
      'La Dra. Reyes se especializa en el diagnóstico y manejo de condiciones neurológicas complejas, aplicando los últimos avances en neuroimagen y neuromodulación para mejorar la calidad de vida de sus pacientes.',
    education: [
      'Médico Cirujano, Universidad de las Américas Puebla',
      'Especialidad en Neurología, Instituto Nacional de Neurología y Neurocirugía',
      'Fellowship en Epilepsia, Hospital Universitario de Montreal',
    ],
    areasOfFocus: [
      'Epilepsy & Seizure Disorders',
      'Migraine & Headache',
      'Multiple Sclerosis',
      'Stroke Prevention',
    ],
    availability: 'Monday, Tuesday, Thursday, Friday, 8:30 – 17:00',
  },
  {
    id: 'dr-ricardo-mendoza',
    name: 'Dr. Ricardo Mendoza',
    title: 'Diagnostic Imaging Specialist',
    specialty: 'Diagnostic Imaging',
    experience: 17,
    languages: ['Spanish', 'English'],
    image: 'https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg?auto=compress&cs=tinysrgb&w=600',
    summary:
      'El Dr. Mendoza supervisa nuestro departamento de imagen con especialización en MRI, CT y radiología intervencionista, garantizando reportes precisos y oportunos que apoyan a todos los equipos clínicos del hospital.',
    education: [
      'Médico Cirujano, Universidad La Salle',
      'Especialidad en Radiología e Imagen, Hospital de Especialidades CMN Siglo XXI, IMSS',
      'Fellowship en Radiología Intervencionista, Massachusetts General Hospital',
    ],
    areasOfFocus: [
      'MRI & CT Interpretation',
      'Interventional Radiology',
      'Breast Imaging',
      'Musculoskeletal Radiology',
    ],
    availability: 'Monday – Friday, 7:00 – 19:00',
  },
  {
    id: 'dr-luis-morales',
    name: 'Dr. Luis Morales',
    title: 'Internal Medicine & Endocrinology',
    specialty: 'Internal Medicine',
    experience: 13,
    languages: ['Spanish', 'English'],
    image: 'https://images.pexels.com/photos/3938023/pexels-photo-3938023.jpeg?auto=compress&cs=tinysrgb&w=600',
    summary:
      'El Dr. Morales combina medicina interna con formación especializada en endocrinología, ofreciendo manejo integral de condiciones hormonales y metabólicas con un enfoque profundamente personal.',
    education: [
      'Médico Cirujano, Instituto Tecnológico de Monterrey',
      'Especialidad en Endocrinología, Instituto Nacional de Ciencias Médicas y Nutrición Salvador Zubirán',
      'Certificación en Endocrinología, Consejo Mexicano de Endocrinología',
    ],
    areasOfFocus: [
      'Thyroid & Parathyroid Disorders',
      'Type 1 & Type 2 Diabetes',
      'Adrenal Disorders',
      'Metabolic Syndrome',
    ],
    availability: 'Monday – Friday, 9:00 – 17:00',
  },
  {
    id: 'dr-fernando-castillo',
    name: 'Dr. Fernando Castillo',
    title: 'Pediatric Cardiologist',
    specialty: 'Cardiology',
    experience: 10,
    languages: ['Spanish', 'English'],
    image: 'https://images.pexels.com/photos/4225880/pexels-photo-4225880.jpeg?auto=compress&cs=tinysrgb&w=600',
    summary:
      'El Dr. Castillo se especializa en cardiopatías congénitas y adquiridas en niños, utilizando imagen no invasiva y comunicación empática con las familias para brindar atención experta desde la infancia hasta la adolescencia.',
    education: [
      'Médico Cirujano, Universidad Nacional Autónoma de México (UNAM)',
      'Especialidad en Cardiología Pediátrica, Hospital Infantil de México Federico Gómez',
      'Fellowship en Cardiología Fetal, Great Ormond Street Hospital, Londres',
    ],
    areasOfFocus: [
      'Congenital Heart Disease',
      'Pediatric Echocardiography',
      'Arrhythmia in Children',
      'Fetal Cardiology',
    ],
    availability: 'Monday, Wednesday, Friday, 8:00 – 16:00',
  },
];
