import type { ServiceRow } from './services';

export const serviceRowsEs: ServiceRow[] = [
  {
    id: 'general-specialist-consultations',
    number: '01',
    title: 'Consultas generales y especializadas',
    description: 'Evaluaciones médicas diseñadas para orientar el diagnóstico, el tratamiento y el seguimiento.',
    overview:
      'Las consultas generales y especializadas ayudan a definir el punto de partida de la atención. AMC Hospitals acompaña al paciente desde la evaluación inicial hasta la orientación diagnóstica, el plan de tratamiento y el seguimiento cuando se requiere.',
    includes: [
      'Evaluación médica inicial y revisión de síntomas',
      'Referencia a especialistas cuando se necesita atención enfocada',
      'Orientación diagnóstica y planificación del tratamiento',
      'Recomendaciones de seguimiento alineadas con el plan de atención',
    ],
    idealFor: [
      'Pacientes con inquietudes nuevas o persistentes',
      'Personas que buscan una ruta clara de atención',
      'Casos que pueden requerir valoración especializada',
    ],
    relatedDepartments: ['Medicina Interna', 'Medicina General', 'Especialidades Médicas'],
    relatedSpecialists: ['Médicos internistas', 'Especialistas', 'Equipo de coordinación de atención'],
  },
  {
    id: 'emergency-medical-care',
    number: '02',
    title: 'Urgencias y atención médica 24/7',
    description: 'Atención urgente disponible en instalaciones AMC o en la ubicación del paciente cuando sea necesario.',
    overview:
      'La atención de urgencias se basa en respuesta oportuna, coordinación y decisiones clínicas claras. AMC Hospitals brinda evaluación, estabilización y orientación sobre el siguiente paso de atención.',
    includes: [
      'Triage rápido y evaluación médica urgente',
      'Coordinación de atención en instalaciones o en ubicación',
      'Apoyo para estabilización y escalamiento cuando se requiere',
      'Conexión con diagnóstico, especialistas o traslado',
    ],
    idealFor: [
      'Pacientes con síntomas repentinos o severos',
      'Situaciones donde la respuesta inmediata es esencial',
      'Personas que requieren atención en instalaciones o en ubicación',
    ],
    relatedDepartments: ['Medicina de Urgencias', 'Imagenología Diagnóstica', 'Medicina Interna'],
    relatedSpecialists: ['Especialistas en urgencias', 'Equipo de cuidados críticos', 'Equipo de traslado'],
  },
  {
    id: 'diagnostic-imaging',
    number: '03',
    title: 'Imagenología diagnóstica: rayos X y tomografía',
    description: 'Apoyo de imagen para lesiones, condiciones internas y planificación del tratamiento.',
    overview:
      'La imagenología diagnóstica ayuda a confirmar hallazgos y orientar la atención con mayor claridad. Los rayos X y la tomografía apoyan desde la evaluación de lesiones hasta revisiones clínicas más detalladas.',
    includes: [
      'Rayos X para necesidades diagnósticas frecuentes',
      'Tomografía para evaluación interna más detallada',
      'Reportes que apoyan decisiones clínicas',
      'Coordinación con consulta y seguimiento',
    ],
    idealFor: [
      'Pacientes que necesitan confirmación diagnóstica',
      'Casos donde la imagen forma parte del plan de tratamiento',
      'Personas que requieren revisión interna más detallada',
    ],
    relatedDepartments: ['Radiología', 'Traumatología y Ortopedia', 'Medicina de Urgencias'],
    relatedSpecialists: ['Radiólogos', 'Ortopedistas', 'Especialistas en urgencias'],
  },
  {
    id: 'laboratory-testing-analyses',
    number: '04',
    title: 'Laboratorio y análisis clínicos',
    description: 'Pruebas y análisis que apoyan diagnósticos oportunos y decisiones médicas informadas.',
    overview:
      'El laboratorio es parte esencial de la atención al paciente, ya que apoya el diagnóstico, el monitoreo y la planificación del tratamiento con resultados útiles para el equipo clínico.',
    includes: [
      'Pruebas de laboratorio rutinarias y urgentes',
      'Análisis para diagnóstico y monitoreo',
      'Resultados que orientan el plan de tratamiento',
      'Coordinación con consultas y revisión especializada',
    ],
    idealFor: [
      'Pacientes que necesitan confirmación diagnóstica',
      'Personas con condiciones en seguimiento',
      'Pacientes en preparación para tratamiento o control',
    ],
    relatedDepartments: ['Medicina Interna', 'Medicina General', 'Imagenología Diagnóstica'],
    relatedSpecialists: ['Médicos internistas', 'Equipo clínico', 'Equipo de apoyo diagnóstico'],
  },
  {
    id: 'home-consultations-home-nursing',
    number: '05',
    title: 'Consultas a domicilio y enfermería en casa',
    description: 'Atención en la ubicación del paciente para evaluación, seguimiento y apoyo en recuperación.',
    overview:
      'Cuando trasladarse al hospital no es ideal, AMC Hospitals puede extender la atención a la ubicación del paciente mediante consultas y apoyo de enfermería.',
    includes: [
      'Consultas médicas en la ubicación del paciente',
      'Apoyo de enfermería para recuperación y monitoreo',
      'Orientación sobre medicamentos y seguimiento',
      'Planificación que conecta con el equipo hospitalario',
    ],
    idealFor: [
      'Pacientes con limitaciones de movilidad o traslado',
      'Personas en recuperación en casa u hotel',
      'Casos que se benefician de seguimiento fuera del hospital',
    ],
    relatedDepartments: ['Medicina Interna', 'Medicina de Urgencias', 'Medicina General'],
    relatedSpecialists: ['Médicos internistas', 'Equipo de enfermería', 'Equipo de coordinación de atención'],
  },
  {
    id: 'ambulance-transfers',
    number: '06',
    title: 'Traslados en ambulancia terrestre y aérea',
    description: 'Transporte especializado por tierra o aire con supervisión médica continua.',
    overview:
      'Los traslados en ambulancia terrestre y aérea están diseñados para mover al paciente de forma segura cuando requiere más que transporte convencional.',
    includes: [
      'Apoyo de traslado por tierra o aire',
      'Monitoreo médico durante el traslado',
      'Coordinación con equipos y unidades receptoras',
      'Planeación del traslado según urgencia y seguridad',
    ],
    idealFor: [
      'Pacientes que necesitan traslado entre unidades',
      'Casos urgentes donde tiempo y distancia importan',
      'Personas que requieren transporte monitoreado',
    ],
    relatedDepartments: ['Medicina de Urgencias', 'Medicina Interna', 'Imagenología Diagnóstica'],
    relatedSpecialists: ['Especialistas en urgencias', 'Equipo de cuidados críticos', 'Equipo de traslado'],
  },
  {
    id: 'hemodialysis-support',
    number: '07',
    title: 'Apoyo de hemodiálisis',
    description: 'Atención renal en un entorno seguro y monitoreado para pacientes que requieren diálisis.',
    overview:
      'El apoyo de hemodiálisis en AMC Hospitals se enfoca en seguridad, continuidad y monitoreo clínico durante el tratamiento.',
    includes: [
      'Tratamiento de diálisis en entorno clínico',
      'Monitoreo y apoyo durante la sesión',
      'Coordinación con nefrología y medicina interna',
      'Plan de seguimiento para atención renal continua',
    ],
    idealFor: [
      'Pacientes que requieren diálisis continua',
      'Personas que necesitan apoyo renal monitoreado',
      'Casos donde la continuidad de atención es prioritaria',
    ],
    relatedDepartments: ['Nefrología', 'Medicina Interna', 'Medicina de Urgencias'],
    relatedSpecialists: ['Nefrólogos', 'Médicos internistas', 'Equipo clínico de apoyo'],
  },
  {
    id: 'medical-equipment-rental',
    number: '08',
    title: 'Renta de equipo médico',
    description: 'Acceso a equipo médico seleccionado para necesidades de recuperación de corto o largo plazo.',
    overview:
      'La renta de equipo médico ayuda a continuar la recuperación con herramientas adecuadas para comodidad, movilidad, monitoreo y atención en casa cuando se requiere.',
    includes: [
      'Acceso a equipo por corto o largo plazo',
      'Apoyo para recuperación y monitoreo en casa',
      'Orientación sobre uso y cuidado del equipo',
      'Coordinación con seguimiento médico cuando sea necesario',
    ],
    idealFor: [
      'Pacientes en recuperación en casa',
      'Personas que necesitan equipo clínico temporal',
      'Casos donde el apoyo fuera del hospital facilita la recuperación',
    ],
    relatedDepartments: ['Medicina Interna', 'Traumatología y Ortopedia', 'Medicina de Urgencias'],
    relatedSpecialists: ['Equipo de recuperación', 'Médicos internistas', 'Ortopedistas'],
  },
];
