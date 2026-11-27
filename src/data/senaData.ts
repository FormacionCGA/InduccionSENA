export interface IdentitySymbol {
  id: string;
  name: string;
  category: string;
  summary: string;
  details: string[];
  pedagogicalMeaning: string;
}

export interface AnthemStanza {
  id: string;
  label: string;
  lines: string[];
  meaning: string;
}

export interface InstitutionalValue {
  id: string;
  name: string;
  definition: string;
  classroomPractice: string;
}

export interface RegulationRule {
  id: string;
  category: 'derechos' | 'deberes' | 'prohibiciones' | 'faltas' | 'productiva';
  articleRef: string;
  title: string;
  summary: string;
  keyPoints: string[];
  caseStudy: {
    situation: string;
    options: {
      id: string;
      text: string;
      isCorrect: boolean;
      feedback: string;
    }[];
  };
}

export interface DueProcessStep {
  step: number;
  title: string;
  actor: string;
  description: string;
  normativeGuarantee: string;
}

export interface EvaluationQuestion {
  id: string;
  axis: 'Identidad SENA' | 'Derechos y Deberes' | 'Convivencia y Debido Proceso' | 'Etapa Productiva';
  question: string;
  context: string;
  options: {
    id: string;
    text: string;
  }[];
  correctOptionId: string;
  explanation: string;
  normativeRef: string;
}

export interface LivePromptOption {
  id: string;
  label: string;
}

export interface LiveSensitizationPrompt {
  id: string;
  axis: string;
  title: string;
  scenario: string;
  question: string;
  options: LivePromptOption[];
  normativeReflection: string;
  discussionPrompt: string;
}

export interface OfficialDocument {
  id: string;
  title: string;
  code: string;
  status: 'vigente' | 'marco-doctrinario' | 'referente-historico';
  statusLabel: string;
  pertinenceNote: string;
  localHref: string;
}

export interface OfficialSenaLink {
  id: string;
  name: string;
  category: 'Portal Institucional' | 'Formación y LMS' | 'Normativa y Calidad' | 'Empleo y Bienestar';
  url: string;
  description: string;
}

export interface ChecklistIndicator {
  number: number;
  label: string;
  criterion: string;
}

export interface ChecklistTemplate {
  id: 'conocimiento' | 'desempeno' | 'producto';
  title: string;
  subtitle: string;
  applicationContext: string;
  referenceCode: string;
  indicators: ChecklistIndicator[];
}

export interface CrosswordEntry {
  id: string;
  number: number;
  direction: 'horizontal' | 'vertical';
  answer: string;
  displayWord: string;
  clue: string;
  row: number;
  col: number;
}

export const HERO_IMAGE_URL = '/assets/manual-sede-sena.jpg';
export const IDENTITY_IMAGE_URL = '/assets/manual-horizonte-sena.jpg';
export const CLASSROOM_IMAGE_URL = '/assets/manual-aprendiz-sena.jpg';
export const PLANIMETRIA_IMAGE_URL = '/assets/manual-planimetria.png';

export const ATTACHED_DOCUMENTS: OfficialDocument[] = [
  {
    id: 'acuerdo-002-2026',
    title: 'Acuerdo No. 002 de 2026 (Modifica Art. 48 del Reglamento del Aprendiz)',
    code: 'Acuerdo 002 de 2026 · Diario Oficial 53.490',
    status: 'vigente',
    statusLabel: 'Vigente · Modificación 2026',
    pertinenceNote:
      'Expedido el 10 de marzo de 2026. Modifica el Art. 48 del Acuerdo 009 de 2024: precisa el Equipo Ejecutor y actualiza el Comité de Evaluación y Seguimiento integrando al representante de aprendices (voz y voto) y al vocero de ficha (voz y sin voto).',
    localHref: '/assets/aistudio/acuerdo_sena_0002_2026_8a84dad8.pdf'
  },
  {
    id: 'acuerdo-009-2024',
    title: 'Reglamento del Aprendiz SENA (Acuerdo No. 0009 de 2024)',
    code: 'Acuerdo 0009 de 2024 · GJ-F-028 V01',
    status: 'vigente',
    statusLabel: 'Vigente (Art. 48 mod. Ac. 002/2026)',
    pertinenceNote:
      'Norma rectora adoptada el 5 de noviembre de 2024. Deroga los Acuerdos 07/2012, 02/2014, 06/2023 y 02/2024; incorpora enfoque diferencial, Ley 2365/2024 y plazos vigentes (leer Art. 48 junto con el Acuerdo 002 de 2026).',
    localHref: '/assets/aistudio/Acuerdo_009_de_2024_-_Reglamento_del_aprendiz__1_-v3-comprimido_82bb2e05.pdf'
  },
  {
    id: 'protocolo-violencias-2025',
    title: 'Protocolo para la Prevención y Atención de Violencias Basadas en Género y Acoso Sexual',
    code: 'GTH-PR-007 V03 · Diciembre 2025',
    status: 'vigente',
    statusLabel: 'Vigente y obligatorio',
    pertinenceNote:
      'Alineado con Ley 2365/2024, Ley 2466/2025 y Convenio 190 OIT. Define el Comité Interdisciplinario de los Centros, medidas de protección en 5 días hábiles, ruta interna de 30 días hábiles y socialización obligatoria en inducción (Art. 18).',
    localHref: '/assets/aistudio/GTH-PR-007_Protocolo_de_prevenci_n_de_violencias_2025_6b282412.pdf'
  },
  {
    id: 'compromiso-aprendiz-gfpi015',
    title: 'Formato Mi Compromiso como Aprendiz SENA',
    code: 'GFPI-F-015 V.3',
    status: 'vigente',
    statusLabel: 'Vigente · Diligenciable',
    pertinenceNote:
      'Contiene los 9 compromisos obligatorios de matrícula e inducción (y firma de acudiente para menores). Nota: este ejemplar muestra un centro preimpreso como ejemplo y debe diligenciarse con el centro seleccionado.',
    localHref: '/assets/aistudio/GFPI-F-015_Formato_Compromiso_del_Aprendiz_a025d907.pdf'
  },
  {
    id: 'guia-ind1-135',
    title: 'Guía de Aprendizaje de Inducción (Competencia 240201530)',
    code: 'GFPI-F-135 V02 · 48 horas',
    status: 'vigente',
    statusLabel: 'Vigente',
    pertinenceNote:
      'Formato curricular vigente para la inducción SENA con los cuatro Resultados de Aprendizaje, actividades de reflexión, apropiación, instrumentos de evaluación y evidencias.',
    localHref: '/assets/aistudio/Guia_aprendizaje_IND1_485c2ef1.pdf'
  },
  {
    id: 'codigo-integridad-2024',
    title: 'Código de Integridad SENA 2024',
    code: 'Acuerdo 005/2018 · MIPG 2024',
    status: 'vigente',
    statusLabel: 'Vigente',
    pertinenceNote:
      'Expone los 7 valores institucionales (Honestidad, Respeto, Compromiso, Diligencia, Justicia, Solidaridad y Lealtad) con pautas prácticas de "Lo que hago" y "Lo que no hago" en la comunidad SENA.',
    localHref: '/assets/aistudio/codigo_integridad_sena_2024_a84b61be.pdf'
  },
  {
    id: 'resolucion-0459-2025',
    title: 'Resolución 1-00459 de 2025 (Grupos de Trabajo de Formación Profesional)',
    code: 'Resolución 1-00459 de 2025',
    status: 'vigente',
    statusLabel: 'Vigente',
    pertinenceNote:
      'Reorganiza la Dirección de Formación Profesional en 4 grupos permanentes; el Art. 6 num. 11 asigna al Grupo de Bienestar al Aprendiz los lineamientos de inducción-acogida.',
    localHref: '/assets/aistudio/resolucion_sena_0459_2025_6476bba6.pdf'
  },
  {
    id: 'manual-identidad-2024',
    title: 'Manual de Identidad Visual SENA 2024',
    code: 'Manual Corporativo 2024',
    status: 'vigente',
    statusLabel: 'Vigente',
    pertinenceNote:
      'Define planimetría, escudo oficial, bandera institucional, usos cromáticos y lineamientos fotográficos aplicados en esta plataforma.',
    localHref: '/assets/aistudio/MANUAL_IDENTIDAD_VISUAL_SENA_2024_ac5d39e3.pdf'
  },
  {
    id: 'resolucion-1825-2024',
    title: 'Compilación Resolución 1825 de 2024 (Imagen Corporativa)',
    code: 'Resolución 1825 de 2024',
    status: 'vigente',
    statusLabel: 'Vigente',
    pertinenceNote:
      'Marco normativo vigente que adopta la actualización del logosímbolo e imagen institucional del SENA.',
    localHref:
      '/assets/aistudio/Compilaci_n_Servicio_Nacional_de_Aprendizaje_-_SENA_-_Resoluci_n_1825_de_2024_SENA_6566f8d0.html'
  },
  {
    id: 'logo-sena-oficial',
    title: 'Vector Oficial Logosímbolo SENA',
    code: 'Anexo Gráfico Oficial',
    status: 'vigente',
    statusLabel: 'Vigente',
    pertinenceNote:
      'Arte vectorial oficial del logosímbolo institucional utilizado en la cabecera, reportes e insignias.',
    localHref: '/assets/aistudio/LOGO-SENA_c39362bf.pdf'
  },
  {
    id: 'regionales-centros-sena',
    title: 'Directorio Nacional de Regionales y Centros de Formación SENA',
    code: 'Tabla Oficial 33 Regionales + Dir. General',
    status: 'vigente',
    statusLabel: 'Vigente',
    pertinenceNote:
      'Listado nacional de Regionales, códigos de centro, subsedes, SPE, oficinas de negocios, municipios y direcciones actuales integrado en el menú flotante.',
    localHref: '/assets/aistudio/846_2_regionales_y_centros_SENA_8e808e4d.pdf'
  },
  {
    id: 'ava-zajuna-gcf004',
    title: 'El Ambiente Virtual de Aprendizaje SENA (LMS Zajuna)',
    code: 'GC-F-004 V.10',
    status: 'vigente',
    statusLabel: 'Vigente',
    pertinenceNote:
      'Presentación oficial del ecosistema Zajuna ("Semilla" en arhuaco), acceso institucional, área personal, menú del curso y enlace a la Guía AVA V05 (GFPI-G-014).',
    localHref: '/assets/aistudio/El_Ambiente_Virtual_de_Aprendizaje_SENA_db66d35a.pdf'
  },
  {
    id: 'instructivo-recorrido-zajuna',
    title: 'Instructivo de Recorrido por la Plataforma Zajuna',
    code: 'Guía Visual de Navegación',
    status: 'vigente',
    statusLabel: 'Vigente',
    pertinenceNote:
      'Recorrido paso a paso para aprendices nuevos sobre ingreso en zajuna.sena.edu.co, acceso a SOFÍA Plus, área personal, notificaciones y cursos activos.',
    localHref: '/assets/aistudio/Instructivo_recorrido_plataforma_sena_a3528565.pdf'
  },
  {
    id: 'manual-zajuna-aprendiz',
    title: 'Manual LMS Zajuna · Rol Aprendiz',
    code: 'Manual Operativo Aprendiz',
    status: 'vigente',
    statusLabel: 'Vigente (nota en glosario p. 26)',
    pertinenceNote:
      'Manual operativo vigente para entrega de evidencias, cuestionarios, foros y calificaciones en Zajuna. Nota editorial: el glosario de la pág. 26 conserva menciones heredadas de transición.',
    localHref: '/assets/aistudio/Manual_LMS_Aprendiz_8362eb61.pdf'
  },
  {
    id: 'manual-zajuna-instructor',
    title: 'Manual LMS Zajuna · Rol Instructor',
    code: 'Manual Operativo Instructor',
    status: 'vigente',
    statusLabel: 'Vigente',
    pertinenceNote:
      'Orientaciones oficiales para instructores sobre anuncios, sesiones en línea, grabaciones (máx. 48 horas hábiles), foros, libro de calificaciones (juicios A/D) y soporte SAVA.',
    localHref: '/assets/aistudio/MANUAL_ZAJUNA_INSTRUCTOR_compressed_0d8dd783.pdf'
  },
  {
    id: 'estatuto-fpi-1997',
    title: 'Estatuto de la Formación Profesional Integral del SENA (Acuerdo 00008 de 1997)',
    code: 'Acuerdo 00008 de 1997 · Ley 119/1994',
    status: 'marco-doctrinario',
    statusLabel: 'Marco doctrinario vigente',
    pertinenceNote:
      'Marco doctrinario de la FPI (trabajo productivo, equidad social, integralidad y formación permanente). Nota editorial: al ser de 1997 usa lexicografía previa a la estandarización actual (aprendiz, instructor y ambiente de aprendizaje).',
    localHref: '/assets/aistudio/estatuto_de_la_formacion_integral_del_sena_68d19665.pdf'
  },
  {
    id: 'guia-gfpi-f019',
    title: 'Guía Histórica de Inducción (Referente de Casos)',
    code: 'GFPI-F-019 V02 · 40 horas',
    status: 'referente-historico',
    statusLabel: 'Histórico · Requiere actualización',
    pertinenceNote:
      'Útil únicamente como banco de casos didácticos. Cita plataformas reemplazadas (Blackboard), Circular 149/2012, enlaces rotos y reglas previas al Acuerdo 0009 de 2024.',
    localHref: '/assets/aistudio/GFPI-F-019_Formato_Guia_de_Aprendizaje_inducci_n.docx_924ca2dc.pdf'
  }
];

export const OFFICIAL_SENA_LINKS: OfficialSenaLink[] = [
  {
    id: 'portal-sena',
    name: 'Portal Institucional SENA',
    category: 'Portal Institucional',
    url: 'https://www.sena.edu.co/',
    description: 'Sitio web oficial del Servicio Nacional de Aprendizaje: historia, misión, programas y noticias.'
  },
  {
    id: 'zajuna-lms',
    name: 'LMS Zajuna (Ambiente Virtual)',
    category: 'Formación y LMS',
    url: 'https://zajuna.sena.edu.co/',
    description: 'Plataforma oficial vigente de gestión del aprendizaje (LMS) para cursos virtuales, evidencias y sesiones.'
  },
  {
    id: 'guia-induccion-zajuna',
    name: 'Guía Oficial de Inducción (Repositorio Zajuna IND1)',
    category: 'Formación y LMS',
    url: 'https://zajuna.sena.edu.co/Repositorio/Titulada/institution/SENA/Transversales/Induccion/Contenido/DocArtic/IND1/Guia_aprendizaje_IND1.pdf',
    description: 'PDF oficial vigente de la Guía GFPI-F-135 V02 en el repositorio institucional Zajuna (verificado HTTP 200).'
  },
  {
    id: 'sofia-plus',
    name: 'Portal SOFÍA Plus',
    category: 'Formación y LMS',
    url: 'https://portal.senasofiaplus.edu.co/',
    description: 'Sistema de gestión académica y administrativa para matrícula, actualización de datos, novedades y certificados.'
  },
  {
    id: 'instrumento-sofia',
    name: 'Modelo Oficial de Instrumento de Evaluación (SOFÍA Plus)',
    category: 'Formación y LMS',
    url: 'https://portal.senasofiaplus.edu.co/docs/14.1_Instrumento_Evaluacion.pdf',
    description: 'Plantilla oficial SENA de instrumento de evaluación y lista de chequeo alojada en portal.senasofiaplus.edu.co (HTTP 200).'
  },
  {
    id: 'instrumento-zajuna',
    name: 'Ejemplo Oficial de Lista de Chequeo en Repositorio Zajuna',
    category: 'Formación y LMS',
    url: 'https://zajuna.sena.edu.co/Repositorio/Complementaria/institution/SENA/Idiomas/51240087/Contenido/DocArtic/IE-AA1-EV02.pdf',
    description: 'Instrumento oficial de evaluación (IE-AA1-EV02) con encabezado SENA e indicadores verificables (HTTP 200).'
  },
  {
    id: 'betowa-oferta',
    name: 'Betowa · Oferta Educativa SENA',
    category: 'Formación y LMS',
    url: 'https://betowa.sena.edu.co/oferta',
    description: 'Portal oficial vigente para consulta e inscripción de programas técnicos, tecnológicos y complementarios.'
  },
  {
    id: 'normograma-sena',
    name: 'Normograma SENA',
    category: 'Normativa y Calidad',
    url: 'https://normograma.sena.edu.co/',
    description: 'Compilación jurídica oficial de acuerdos, resoluciones, decretos y circulares institucionales.'
  },
  {
    id: 'compromiso-sena',
    name: 'Sistema CompromISO (SIGA)',
    category: 'Normativa y Calidad',
    url: 'https://compromiso.sena.edu.co/',
    description: 'Repositorio oficial del Sistema Integrado de Gestión y Autocontrol con formatos vigentes (GFPI, GJ, GTH).'
  },
  {
    id: 'guia-ava-compromiso',
    name: 'Guía de Ambientes Virtuales de Aprendizaje GFPI-G-014 V05',
    category: 'Normativa y Calidad',
    url: 'https://compromiso.sena.edu.co/mapa/descarga.php?id=6624',
    description: 'Descarga directa oficial en CompromISO referenciada por el documento AVA Zajuna GC-F-004 V.10 (HTTP 200).'
  },
  {
    id: 'biblioteca-sena',
    name: 'Sistema de Bibliotecas SENA',
    category: 'Empleo y Bienestar',
    url: 'https://biblioteca.sena.edu.co/',
    description: 'Catálogo bibliográfico, bases de datos académicas y recursos digitales gratuitos para aprendices.'
  },
  {
    id: 'ape-sena',
    name: 'Agencia Pública de Empleo (APE)',
    category: 'Empleo y Bienestar',
    url: 'https://agenciapublicadeempleo.sena.edu.co/',
    description: 'Servicio público de intermediación laboral; el registro en la APE es requisito obligatorio de certificación.'
  },
  {
    id: 'video-induccion-youtube',
    name: 'Video: Inducción para Aprendices SENA (YouTube)',
    category: 'Formación y LMS',
    url: 'https://www.youtube.com/watch?v=CUklUlB-LbM',
    description: 'Recurso audiovisual introductorio de Inducción para Aprendices SENA disponible en YouTube (HTTP 200).'
  }
];

export const IDENTITY_SYMBOLS: IdentitySymbol[] = [
  {
    id: 'logosimbolo',
    name: 'Logosímbolo del SENA',
    category: 'Símbolo Rector',
    summary:
      'Representa la figura humana proyectada hacia un horizonte de progreso, acompañada del nombre institucional y la vocación de servicio.',
    details: [
      'El aprendiz ocupa el centro del trazo como protagonista de su propio proyecto de vida y transformación social.',
      'Los senderos ascendentes simbolizan la formación profesional integral continua a lo largo de la vida.',
      'El color verde institucional evoca esperanza, sostenibilidad ambiental, productividad y crecimiento.'
    ],
    pedagogicalMeaning:
      'Recuerda a cada aprendiz que su proceso formativo combina saber técnico, criterio ético y aporte real a las regiones de Colombia.'
  },
  {
    id: 'escudo',
    name: 'Escudo del SENA',
    category: 'Sectores Económicos',
    summary:
      'Integra tres elementos productivos que representan la cobertura nacional de la formación profesional en la economía colombiana.',
    details: [
      'El piñón dentado representa al sector industrial, manufacturero y tecnológico.',
      'El caduceo simboliza el sector de comercio, logística, administración y servicios.',
      'El café encarna al sector primario, agropecuario, ambiental y extractivo.'
    ],
    pedagogicalMeaning:
      'Conecta cada programa de formación —desde desarrollo de software hasta agroindustria— con el tejido productivo del país.'
  },
  {
    id: 'bandera',
    name: 'Bandera Institucional',
    category: 'Emblema Cívico',
    summary:
      'Lienzo de fondo blanco con el escudo del SENA centrado, emblema de transparencia, paz y compromiso formativo.',
    details: [
      'El fondo blanco simboliza la paz, la tranquilidad, la transparencia ética y la libertad de pensamiento.',
      'Preside ceremonias de inducción, grados de certificación y encuentros de comunidad educativa.',
      'Exige respeto protocolario y cuidado durante los actos institucionales en centros de formación.'
    ],
    pedagogicalMeaning:
      'Invita a vivir los ambientes de aprendizaje como territorios de paz, diálogo respetuoso y convivencia ciudadana.'
  }
];

export const ANTHEM_STANZAS: AnthemStanza[] = [
  {
    id: 'coro',
    label: 'Coro',
    lines: [
      'Estudiantes del SENA adelante',
      'Por Colombia luchad con amor',
      'Con el ánimo noble y radiante',
      'Transformémosla en mundo mejor.'
    ],
    meaning:
      'Convoca al aprendiz a asumir su formación como un compromiso transformador con el país, uniendo excelencia técnica y sentido humano.'
  },
  {
    id: 'estrofa-1',
    label: 'Primera Estrofa',
    lines: [
      'De la patria el futuro destino',
      'En las manos del joven está,',
      'El trabajo es seguro camino',
      'Que el progreso a Colombia dará.'
    ],
    meaning:
      'Destaca la dignidad del trabajo calificado y el protagonismo de la juventud y los trabajadores como motor de desarrollo nacional.'
  },
  {
    id: 'estrofa-2',
    label: 'Segunda Estrofa',
    lines: [
      'En la forja del SENA se forman',
      'Hombres libres que anhelan triunfar,',
      'Con la ciencia y la técnica unidas',
      'Nuevos rumbos de paz trazarán.'
    ],
    meaning:
      'Subraya la unión entre conocimiento científico, destreza técnica y formación ciudadana libre y crítica.'
  },
  {
    id: 'estrofa-3',
    label: 'Tercera Estrofa',
    lines: [
      'Hoy la patria nos grita sentida:',
      '¡Estudiantes del SENA triunfad!',
      'Solo así lograréis en la vida',
      'Más justicia, mayor libertad.'
    ],
    meaning:
      'Relaciona el éxito académico y laboral del aprendiz con la construcción de una sociedad más justa y equitativa.'
  },
  {
    id: 'estrofa-4',
    label: 'Cuarta Estrofa',
    lines: [
      'Avancemos con fuerza guerrera',
      '¡Estudiantes con firme tesón!',
      'Que la patria en nosotros espera',
      'Su pacífica revolución.'
    ],
    meaning:
      'Cierra reafirmando la perseverancia y el liderazgo pacífico mediante la innovación, el emprendimiento y el trabajo decente.'
  }
];

export const INSTITUTIONAL_VALUES: InstitutionalValue[] = [
  {
    id: 'honestidad',
    name: 'Honestidad',
    definition: 'Actuar siempre con fundamento en la verdad, cumpliendo deberes con transparencia y rectitud.',
    classroomPractice: 'Presentar evidencias propias, citar fuentes y evitar el plagio en plataformas o talleres.'
  },
  {
    id: 'respeto',
    name: 'Respeto',
    definition: 'Reconocer, valorar y tratar de manera digna a todas las personas, sus ideas y el entorno.',
    classroomPractice: 'Escuchar activamente en mesa redonda, cuidar el vocabulario y respetar la diversidad en la ficha.'
  },
  {
    id: 'compromiso',
    name: 'Compromiso',
    definition: 'Ser consciente de la importancia del rol como aprendiz y estar en disposición permanente de servir.',
    classroomPractice: 'Llegar puntualmente a la formación, portar los elementos de protección personal y cumplir acuerdos.'
  },
  {
    id: 'diligencia',
    name: 'Diligencia',
    definition: 'Cumplir con los deberes, funciones y responsabilidades asignadas con atención, prontitud y eficiencia.',
    classroomPractice: 'Gestionar oportunamente el plan de trabajo, novedades académicas y portafolio de evidencias.'
  },
  {
    id: 'justicia',
    name: 'Justicia',
    definition: 'Actuar con imparcialidad garantizando los derechos de las personas con equidad y sin discriminación.',
    classroomPractice: 'Participar en la evaluación con objetividad y respetar el debido proceso ante cualquier conflicto.'
  },
  {
    id: 'solidaridad',
    name: 'Solidaridad',
    definition: 'Brindar apoyo y colaboración desinteresada a compañeros y comunidad en momentos de dificultad.',
    classroomPractice: 'Acompañar el trabajo colaborativo del proyecto formativo sin excluir a ningún integrante.'
  },
  {
    id: 'lealtad',
    name: 'Lealtad',
    definition: 'Obrar de acuerdo con los principios éticos, institucionales y el buen nombre del SENA.',
    classroomPractice: 'Cuidar los ambientes, equipos e imagen institucional dentro y fuera del centro de formación.'
  }
];

export const HISTORICAL_MILESTONES = [
  {
    year: '1957',
    title: 'Fundación del SENA',
    detail: 'Creado mediante el Decreto Ley 118 del 21 de junio de 1957, impulsado por Rodolfo Martínez Tono para formar el talento humano colombiano.'
  },
  {
    year: '1994',
    title: 'Ley 119 de Reestructuración',
    detail: 'Consolida la Formación Profesional Integral gratuita y la articulación tripartita entre Estado, empresarios y trabajadores.'
  },
  {
    year: '2012',
    title: 'Acuerdo 00007 del Reglamento',
    detail: 'Establece el marco histórico de convivencia, derechos, deberes y debido proceso para los aprendices durante más de una década.'
  },
  {
    year: '2024',
    title: 'Acuerdo 0009 y Resolución 1825',
    detail: 'Adopta el nuevo Reglamento del Aprendiz (enfoque diferencial, rutas contra acoso y formación virtual/presencial) y actualiza la identidad visual.'
  },
  {
    year: '2025–2026',
    title: 'Res. 0459/2025, GTH-PR-007 y Acuerdo 002/2026',
    detail: 'Fortalece el grupo de inducción-acogida (Res. 1-00459/2025), adopta el Protocolo VBG V03 (2025) y modifica el Art. 48 del Reglamento integrando al representante de aprendices con voz y voto en Comité (Acuerdo 002/2026).'
  }
];

export const REGULATION_RULES: RegulationRule[] = [
  {
    id: 'der-1',
    category: 'derechos',
    articleRef: 'Acuerdo 0009 de 2024 · Art. 5º y Protocolo GTH-PR-007 V03 (2025)',
    title: 'Recibir formación integral gratuita, ajustes razonables y rutas de protección',
    summary:
      'Todo aprendiz tiene derecho a recibir inducción, formación profesional integral gratuita en ambientes dotados, beneficios de Bienestar al Aprendiz, enfoque diferencial y activación inmediata de rutas contra violencias y acoso.',
    keyPoints: [
      'Acceso oportuno a infraestructura, recursos didácticos, bibliotecas y LMS institucional (Zajuna) según modalidad.',
      'Reconocimiento de discapacidad con gestión de ajustes razonables y protección diferencial (gestantes, lactantes, etnias, campesinado, LGTBIQ+).',
      'Activación del Protocolo GTH-PR-007 V03 ante VBG o acoso sexual (Comité Interdisciplinario de Centro, medidas de protección en 5 días hábiles y ruta en 30 días hábiles, sin revictimización).'
    ],
    caseStudy: {
      situation:
        'Un aprendiz inicia su trimestre técnico pero el grupo no conoce aún la guía de aprendizaje ni los criterios de evaluación.',
      options: [
        {
          id: 'a',
          text: 'Solicitar respetuosamente al instructor la socialización de la guía de aprendizaje y criterios de evaluación.',
          isCorrect: true,
          feedback:
            'Correcto. Conocer oportunamente la ruta formativa, actividades y criterios de evaluación es un derecho fundamental (Art. 5º num. 15).'
        },
        {
          id: 'b',
          text: 'Esperar hasta la última semana del trimestre para preguntar qué evidencias faltan.',
          isCorrect: false,
          feedback:
            'Postergar esta solicitud dificulta la autogestión del aprendizaje y debilita el seguimiento oportuno de los resultados.'
        }
      ]
    }
  },
  {
    id: 'der-2',
    category: 'derechos',
    articleRef: 'Acuerdo 0009 de 2024 · Arts. 5º (Num. 15–16), 36º y 38º',
    title: 'Evaluación cualitativa, revisión en 2 días hábiles y segundo evaluador',
    summary:
      'La evaluación expresa juicios de APROBADO o NO APROBADO. El aprendiz tiene derecho a conocer sus resultados dentro de los 8 días hábiles siguientes y a solicitar revisión formal y segundo evaluador si persiste desacuerdo.',
    keyPoints: [
      'Conocer el resultado evaluativo dentro de los ocho (8) días hábiles siguientes a su realización.',
      'Solicitar por escrito revisión al instructor dentro de los dos (2) días hábiles siguientes; el instructor responde en dos (2) días hábiles.',
      'Si persiste el desacuerdo, solicitar segundo evaluador ante Coordinación Académica en los dos (2) días hábiles siguientes (decisión definitiva en 5 días hábiles).'
    ],
    caseStudy: {
      situation:
        'Un aprendiz recibe juicio "No Aprobado" en una evidencia y considera que cumplió la lista de chequeo acordada.',
      options: [
        {
          id: 'a',
          text: 'Solicitar por escrito revisión al instructor dentro de los 2 días hábiles siguientes y, si persiste el desacuerdo, pedir segundo evaluador ante Coordinación.',
          isCorrect: true,
          feedback:
            'Acertado. El Art. 38º del Acuerdo 0009 de 2024 garantiza revisión en primera instancia con el instructor (2 días hábiles) y segundo evaluador ante Coordinación Académica (5 días hábiles).'
        },
        {
          id: 'b',
          text: 'Publicar reclamos ofensivos en redes sociales contra el centro de formación sin radicar solicitud.',
          isCorrect: false,
          feedback:
            'Esa acción desconoce el conducto regular del Art. 38º y puede configurar una falta disciplinaria.'
        }
      ]
    }
  },
  {
    id: 'deb-1',
    category: 'deberes',
    articleRef: 'Acuerdo 0009 de 2024 · Art. 8º y Formato GFPI-F-015 V.3',
    title: 'Compromiso del Aprendiz (GFPI-F-015), identificación y uso obligatorio de EPP',
    summary:
      'Al matricularse, el aprendiz suscribe los 9 compromisos del formato GFPI-F-015 V.3, atiende normas de acceso e identificación y porta obligatoriamente los Elementos de Protección Personal (EPP) en prácticas.',
    keyPoints: [
      'Suscribir al asentar la matrícula el Formato "Mi Compromiso como Aprendiz SENA" (GFPI-F-015 V.3) con firma de acudiente si es menor de edad.',
      'Usar los EPP y cumplir protocolos de seguridad y salud en el trabajo para prevenir accidentes en ambientes y talleres.',
      'Garantía de equidad (Art. 8º num. 20): no contar con recursos para uniforme de uso diario (no EPP) nunca impide el ingreso a los ambientes de aprendizaje.'
    ],
    caseStudy: {
      situation:
        'En una práctica de automatización y cableado eléctrico, un aprendiz llega en sandalias y sin gafas de seguridad alegando que hace calor.',
      options: [
        {
          id: 'a',
          text: 'El instructor restringe su ingreso a la práctica operativa y asigna actividad alterna mientras cumple los EPP obligatorios.',
          isCorrect: true,
          feedback:
            'Correcto. El uso de EPP es un deber estricto vinculado al autocuidado y a la seguridad laboral (Art. 8º num. 15 y 20).'
        },
        {
          id: 'b',
          text: 'Permitir la práctica eléctrica sin protección para no retrasar el cronograma del grupo.',
          isCorrect: false,
          feedback:
            'Nunca se debe comprometer la integridad física en el Ambiente de aprendizaje; el incumplimiento de EPP impide ejecutar prácticas de riesgo.'
        }
      ]
    }
  },
  {
    id: 'deb-2',
    category: 'deberes',
    articleRef: 'Acuerdo 0009 de 2024 · Art. 8º (Num. 4–7, 21) y Arts. 28º–30º',
    title: 'Asistencia, plazos de justificación y causales vigentes de deserción',
    summary:
      'El aprendiz debe asistir puntualmente, mantener actualizados sus datos en SOFÍA Plus y la APE, usar credenciales personales e intransferibles y justificar inasistencias dentro de los plazos del Acuerdo 0009.',
    keyPoints: [
      'Inasistencia programada: informar al instructor mínimo con 1 día de anterioridad. No programada (fuerza mayor): hasta 5 días hábiles siguientes con soporte (Art. 28º).',
      'Deserción presencial: 3 días continuos o 5 días no continuos de inasistencia injustificada durante todo el proceso de formación (Art. 30º num. 1a).',
      'Deserción virtual: faltar a 3 citaciones seguidas o no ingresar al LMS (Zajuna) durante 20 días consecutivos sin justificación (Art. 30º num. 1b).'
    ],
    caseStudy: {
      situation:
        'Un aprendiz presencial falta tres días continuos por incapacidad médica y no avisa ni envía soporte dentro de los plazos.',
      options: [
        {
          id: 'a',
          text: 'Debe informar y remitir el soporte médico dentro de los 5 días hábiles siguientes a la ocurrencia para que no se configure deserción.',
          isCorrect: true,
          feedback:
            'Exacto. El Art. 28º concede hasta 5 días hábiles siguientes en casos fortuitos/incapacidad; sin soporte, 3 días continuos o 5 discontinuos en todo el proceso configuran deserción (Art. 30º).'
        },
        {
          id: 'b',
          text: 'No hace falta informar porque al regresar simplemente se pone al día con un compañero.',
          isCorrect: false,
          feedback:
            'La inasistencia sin soporte durante 3 días continuos activa el reporte ante el Comité de Evaluación y Seguimiento por posible deserción.'
        }
      ]
    }
  },
  {
    id: 'pro-1',
    category: 'prohibiciones',
    articleRef: 'Acuerdo 0009 de 2024 · Art. 9º (Numerales 1 a 14)',
    title: 'Cero plagio, suplantación, SPA, armas, ciberacoso o discriminación',
    summary:
      'El Artículo 9º tipifica 14 prohibiciones estrictas que protegen la verdad académica, las plataformas digitales, la salud pública y la convivencia libre de violencias y discriminación.',
    keyPoints: [
      'Prohibido aportar documentos falsos, suplantar identidad, alterar actas o plagiar trabajos/evaluaciones (Art. 9º num. 1–4).',
      'Prohibido ingresar, consumir o distribuir alcohol o sustancias psicoactivas en sedes físicas o sesiones virtuales, así como portar armas (num. 6–7).',
      'Prohibido usar TIC para insultos o ciberacoso, dañar bienes/software, realizar hostigamiento (bullying/mobbing) o discriminar (num. 5, 10, 13–14).'
    ],
    caseStudy: {
      situation:
        'Dos aprendices entregan exactamente el mismo informe técnico cambiando únicamente la portada y el nombre del archivo.',
      options: [
        {
          id: 'a',
          text: 'Constituye una prohibición del Art. 9º num. 4 (plagio) que exige análisis y trámite bajo debido proceso para medidas formativas o sanción.',
          isCorrect: true,
          feedback:
            'Correcto. El plagio vulnera el Art. 9º num. 4 del Acuerdo 0009 de 2024 y el valor de la Honestidad.'
        },
        {
          id: 'b',
          text: 'Se aprueba a ambos porque el contenido técnico del archivo estaba bien redactado.',
          isCorrect: false,
          feedback:
            'Validar evidencias plagiadas desconoce el deber de autoría genuina (Art. 8º num. 13) y afecta la validez de la certificación.'
        }
      ]
    }
  },
  {
    id: 'fal-1',
    category: 'faltas',
    articleRef: 'Acuerdo 0009 de 2024 · Arts. 41º, 42º, 46º y 47º',
    title: 'Faltas (leves, graves, gravísimas), medidas formativas y sanciones',
    summary:
      'Las faltas académicas o disciplinarias se califican como leves, graves o gravísimas. Antes de sancionar se agotan medidas formativas pedagógicas, salvo faltas graves o gravísimas.',
    keyPoints: [
      'Medidas formativas académicas (Art. 46º num. 1): hasta 2 llamados escritos por fase y Plan de Mejoramiento Académico (máx. 20 días calendario, hasta 2 por fase).',
      'Medidas formativas disciplinarias (Art. 46º num. 2): hasta 2 llamados escritos en el programa y Plan de Mejoramiento Disciplinario mediante acta (máx. 1 por etapa).',
      'Sanciones (Art. 47º): Condicionamiento de matrícula (máx. 2 superados en todo el proceso) y Cancelación de matrícula (inhabilidad de 6 meses en titulada o 3 en complementaria).'
    ],
    caseStudy: {
      situation:
        'Un aprendiz llega tarde reiteradamente y no entrega dos evidencias clave del trimestre pese a orientaciones previas.',
      options: [
        {
          id: 'a',
          text: 'Aplicar medidas formativas progresivas (llamados de atención escritos y Plan de Mejoramiento Académico hasta por 20 días calendario) antes de escalar a Comité si incumple.',
          isCorrect: true,
          feedback:
            'Correcto. El Art. 46º establece hasta 2 llamados escritos por fase antes del Plan de Mejoramiento Académico y remisión a Comité solo si persiste el incumplimiento.'
        },
        {
          id: 'b',
          text: 'Expulsar verbalmente al aprendiz ese mismo día sin acta ni citación a Comité.',
          isCorrect: false,
          feedback:
            'Ningún instructor puede cancelar matrícula unilateralmente; toda sanción exige Comité (Acuerdo 002 de 2026) y acto administrativo motivado del Subdirector (Arts. 48º–51º).'
        }
      ]
    }
  },
  {
    id: 'pro-2',
    category: 'productiva',
    articleRef: 'Acuerdo 0009 de 2024 · Arts. 18º, 19º, 22º y 26º b)',
    title: 'Alternativas de etapa productiva, novedades y requisitos de certificación',
    summary:
      'El Acuerdo 0009 de 2024 actualiza las alternativas de etapa productiva, regula traslados, aplazamientos, reintegros y fija el registro en la APE para certificarse.',
    keyPoints: [
      'Alternativas vigentes (Art. 26º b): contrato de aprendizaje, contrato de vínculo formativo, proyecto productivo, vínculo laboral, monitoría y prácticas en la economía popular y/o campesina (edad mínima 15 años con permiso laboral).',
      'Novedades reguladas (Art. 18º): traslado (una vez), aplazamiento (hasta 3 meses prorrogables 3 más con soporte >=20 días), reintegro (5 días hábiles previos al fin) y retiro voluntario justificado.',
      'Requisitos de certificación (Art. 19º): estado "por certificar", pruebas Saber TyT cuando apliquen y estar registrado en la Agencia Pública de Empleo (APE).'
    ],
    caseStudy: {
      situation:
        'Una aprendiz termina su etapa lectiva, consigue trabajo relacionado con su área técnica y quiere validarlo como etapa productiva.',
      options: [
        {
          id: 'a',
          text: 'Solicitar aval previo ante el Centro de Formación presentando funciones acordes con el perfil y cumplir el seguimiento del instructor asignado.',
          isCorrect: true,
          feedback:
            'Acertado. El vínculo laboral es una alternativa válida del Art. 26º b) siempre que cuente con aval, planeación y seguimiento oficial.'
        },
        {
          id: 'b',
          text: 'Trabajar seis meses sin informar al SENA y luego llevar únicamente los desprendibles de pago al final.',
          isCorrect: false,
          feedback:
            'Sin planeación avalada y seguimiento dentro de los plazos reglamentarios puede configurarse deserción por incumplimiento de etapa productiva (Art. 30º num. 2).'
        }
      ]
    }
  }
];

export const DUE_PROCESS_STEPS: DueProcessStep[] = [
  {
    step: 1,
    title: 'Informe, Queja e Indagación Preliminar',
    actor: 'Informante / Coordinación Académica',
    description:
      'Se radica informe o queja escrita con fecha, hechos y pruebas (Art. 51º num. 1). En presuntas faltas disciplinarias, Coordinación realiza indagación preliminar para determinar si cita o no a Comité.',
    normativeGuarantee: 'Presunción de inocencia, confidencialidad y análisis previo (Arts. 39º y 50º).'
  },
  {
    step: 2,
    title: 'Citación Formal al Aprendiz',
    actor: 'Coordinación Académica (en 3 días hábiles)',
    description:
      'Dentro de los tres (3) días hábiles siguientes al recibo de la queja se cita por escrito con copia de pruebas, norma presuntamente infringida y fecha de sesión (dentro de los 10 días hábiles siguientes).',
    normativeGuarantee: 'Publicidad y tiempo suficiente para preparar defensa y pruebas (Art. 51º num. 2).'
  },
  {
    step: 3,
    title: 'Sesión de Comité y Descargos',
    actor: 'Comité de Evaluación y Seguimiento (Ac. 002/2026) + Aprendiz',
    description:
      'Con quórum reglamentario (Art. 48º mod. por Acuerdo 002 de 2026: Coordinadores Académico y de Formación, 1 instructor y representante de aprendices con voz y voto, más vocero de ficha con voz y sin voto), el aprendiz rinde descargos, controvierte pruebas y el Comité delibera sin implicados.',
    normativeGuarantee: 'Participación estudiantil con voz y voto, no autoincriminación y valoración integral (Arts. 48º, 50º y 51º).'
  },
  {
    step: 4,
    title: 'Acto Administrativo Motivado y Notificación',
    actor: 'Subdirección de Centro (1ª instancia, máx. 15 días hábiles)',
    description:
      'Recibido el expediente (dentro de los 2 días hábiles), la Subdirección expide acto administrativo motivado decidiendo la medida y lo notifica gratuitamente al aprendiz.',
    normativeGuarantee: 'Motivación, proporcionalidad y notificación formal (Arts. 49º y 51º num. 4–5).'
  },
  {
    step: 5,
    title: 'Recurso de Reposición y en Subsidio Apelación',
    actor: 'Aprendiz · Subdirección (1ª) y Dirección Regional (2ª)',
    description:
      'Contra el acto sancionatorio procede recurso de reposición ante la Subdirección de Centro y, en subsidio, el de apelación ante la Dirección Regional conforme a la Ley 1437 de 2011.',
    normativeGuarantee: 'Doble instancia decisoria y prohibición de agravar la sanción al resolver el recurso (Arts. 49º y 51º num. 6).'
  }
];

export const EVALUATION_QUESTIONS: EvaluationQuestion[] = [
  {
    id: 'q1',
    axis: 'Identidad SENA',
    question: '¿Qué representan los tres elementos del Escudo del SENA (piñón, caduceo y café)?',
    context: 'Durante la bienvenida de inducción analizamos cómo la formación del SENA responde a todo el aparato productivo colombiano.',
    options: [
      { id: 'a', text: 'Las tres regiones geográficas principales de Colombia' },
      { id: 'b', text: 'Los sectores económicos: industria, comercio/servicios y sector primario/agropecuario' },
      { id: 'c', text: 'Los tres niveles de escolaridad básica, media y universitaria' },
      { id: 'd', text: 'Las tres jornadas académicas: mañana, tarde y noche' }
    ],
    correctOptionId: 'b',
    explanation:
      'El escudo del SENA simboliza los tres grandes sectores de la economía nacional: el piñón (industria), el caduceo (comercio y servicios) y el café (sector primario y extractivo).',
    normativeRef: 'Manual de Identidad Visual 2024 · Símbolos del SENA'
  },
  {
    id: 'q2',
    axis: 'Identidad SENA',
    question: 'En el logosímbolo del SENA, ¿qué representa la figura humana ubicada en el centro de los trazos?',
    context: 'Un compañero pregunta por qué el símbolo institucional tiene la silueta de una persona avanzando entre líneas.',
    options: [
      { id: 'a', text: 'Al aprendiz como centro del proceso formativo y gestor de su proyecto de vida' },
      { id: 'b', text: 'Únicamente al director general de la entidad' },
      { id: 'c', text: 'El edificio principal de la Dirección General en Bogotá' },
      { id: 'd', text: 'Una señal exclusiva para programas de deporte' }
    ],
    correctOptionId: 'a',
    explanation:
      'El logosímbolo ubica al aprendiz en el centro como sujeto activo de su formación integral, proyectado hacia un horizonte de desarrollo personal y productivo.',
    normativeRef: 'Identidad Institucional · Resolución 1825 de 2024'
  },
  {
    id: 'q3',
    axis: 'Identidad SENA',
    question: '¿Cuál de los siguientes enunciados resume mejor el mensaje central del Himno del SENA?',
    context: 'Al entonar el himno en actos institucionales, se reafirma el propósito social de la entidad.',
    options: [
      { id: 'a', text: 'La competencia individual por encima del bienestar comunitario' },
      { id: 'b', text: 'Unir la ciencia, la técnica y el trabajo digno para construir justicia, paz y progreso en Colombia' },
      { id: 'c', text: 'Limitar la formación únicamente a oficios manuales sin base científica' },
      { id: 'd', text: 'Priorizar los intereses privados sobre la función pública' }
    ],
    correctOptionId: 'b',
    explanation:
      'El himno destaca la unión de la ciencia y la técnica en manos de aprendices libres que transforman al país con trabajo, justicia y paz.',
    normativeRef: 'Identidad Institucional · Himno del SENA'
  },
  {
    id: 'q4',
    axis: 'Derechos y Deberes',
    question: 'Según el Acuerdo 0009 de 2024, ¿cómo debe proceder un aprendiz cuando considera que una evidencia fue mal calificada?',
    context: 'Camila cargó su evidencia en Zajuna a tiempo y cumplió los criterios, pero aparece como "No Aprobado".',
    options: [
      { id: 'a', text: 'Abandonar la formación porque los juicios evaluativos no se pueden revisar' },
      { id: 'b', text: 'Solicitar por escrito revisión al instructor en los 2 días hábiles siguientes y, si persiste el desacuerdo, pedir segundo evaluador ante Coordinación' },
      { id: 'c', text: 'Modificar el archivo después del cierre y enviarlo con otro nombre' },
      { id: 'd', text: 'Exigir cambio de ficha de manera inmediata sin dialogar' }
    ],
    correctOptionId: 'b',
    explanation:
      'El Art. 38º del Acuerdo 0009 de 2024 establece 2 días hábiles para pedir revisión escrita al instructor, 2 días hábiles de respuesta y, si persiste desacuerdo, 2 días hábiles para solicitar segundo evaluador ante Coordinación Académica.',
    normativeRef: 'Acuerdo 0009 de 2024 · Art. 38º (Revisión de evaluación)'
  },
  {
    id: 'q5',
    axis: 'Derechos y Deberes',
    question: '¿Por qué el porte de Elementos de Protección Personal (EPP) e identificación es un deber estricto en los centros SENA?',
    context: 'En el taller de soldadura y mecatrónica el instructor detiene la práctica porque dos aprendices no traen gafas ni botas dieléctricas.',
    options: [
      { id: 'a', text: 'Es un requisito decorativo para las fotografías institucionales' },
      { id: 'b', text: 'Protege la integridad física, garantiza la seguridad en el ambiente y permite identificar a la comunidad educativa' },
      { id: 'c', text: 'Solo aplica cuando hay visitas externas de empresarios' },
      { id: 'd', text: 'Únicamente es obligatorio en la etapa productiva' }
    ],
    correctOptionId: 'b',
    explanation:
      'Los EPP previenen accidentes y protegen la salud en el Ambiente de aprendizaje (Art. 8º num. 15 y 20), y atender las indicaciones de identificación resguarda la seguridad institucional (Art. 8º num. 19).',
    normativeRef: 'Acuerdo 0009 de 2024 · Art. 8º (Numerales 15, 19 y 20)'
  },
  {
    id: 'q6',
    axis: 'Derechos y Deberes',
    question: 'Si un aprendiz presencial falta por incapacidad médica o calamidad doméstica, ¿en qué plazo debe justificarla para evitar causal de deserción?',
    context: 'Mateo lleva 2 días sin asistir por hospitalización de un familiar cercano y teme que le reporten deserción.',
    options: [
      { id: 'a', text: 'Esperar 30 días para ver si el instructor nota su ausencia' },
      { id: 'b', text: 'Informar y presentar soportes al instructor dentro de los 5 días hábiles siguientes a su ocurrencia' },
      { id: 'c', text: 'Pedir a un compañero que firme la asistencia por él' },
      { id: 'd', text: 'No reportar nada porque en presencial solo cuenta la inasistencia mensual' }
    ],
    correctOptionId: 'b',
    explanation:
      'El Art. 28º fija hasta 5 días hábiles siguientes para justificar casos fortuitos/fuerza mayor con soporte. En presencial, acumular 3 días continuos o 5 discontinuos injustificados durante todo el proceso configura deserción (Art. 30º).',
    normativeRef: 'Acuerdo 0009 de 2024 · Arts. 28º y 30º'
  },
  {
    id: 'q7',
    axis: 'Convivencia y Debido Proceso',
    question: '¿Qué ocurre cuando se comprueba que un aprendiz copió literalmente el proyecto de otro compañero y lo presentó como propio?',
    context: 'Al revisar las evidencias del trimestre, el instructor detecta dos entregas idénticas en estructura, código y errores.',
    options: [
      { id: 'a', text: 'No tiene consecuencias si ambos aprendices dicen que estudiaron juntos' },
      { id: 'b', text: 'Constituye una prohibición del Art. 9º (plagio) que activa reporte y debido proceso ante Comité' },
      { id: 'c', text: 'Se divide la nota entre los dos automáticamente' },
      { id: 'd', text: 'Solo se amonesta a quien prestó el trabajo, no a quien lo copió' }
    ],
    correctOptionId: 'b',
    explanation:
      'El plagio está expresamente prohibido en el Artículo 9º numeral 4 del Acuerdo 0009 de 2024 y vulnera la honestidad académica y la validez de la competencia evaluada.',
    normativeRef: 'Acuerdo 0009 de 2024 · Art. 9º Numeral 4'
  },
  {
    id: 'q8',
    axis: 'Convivencia y Debido Proceso',
    question: '¿Cuál es el órgano colegiado encargado de analizar las situaciones académicas y disciplinarias antes de recomendar una sanción?',
    context: 'Un caso de incumplimiento reiterado del plan de mejoramiento requiere análisis formal en el centro de formación.',
    options: [
      { id: 'a', text: 'El representante de curso de forma individual' },
      { id: 'b', text: 'El Comité de Evaluación y Seguimiento' },
      { id: 'c', text: 'La empresa patrocinadora sin participación del SENA' },
      { id: 'd', text: 'El personal de vigilancia del centro' }
    ],
    correctOptionId: 'b',
    explanation:
      'El Comité de Evaluación y Seguimiento (Art. 48º del Acuerdo 0009 de 2024, modificado por el Acuerdo 002 de 2026) escucha los descargos del aprendiz con participación del representante de aprendices (voz y voto) y el vocero (voz), valora las pruebas y remite recomendación motivada a la Subdirección de Centro.',
    normativeRef: 'Acuerdo 0009 de 2024 · Art. 48º (Mod. Acuerdo 002 de 2026)'
  },
  {
    id: 'q9',
    axis: 'Convivencia y Debido Proceso',
    question: '¿Cuál de las siguientes opciones corresponde a una medida formativa y NO a una sanción según el Acuerdo 0009 de 2024?',
    context: 'El reglamento diferencia las acciones pedagógicas preventivas de las medidas sancionatorias formales.',
    options: [
      { id: 'a', text: 'Cancelación de matrícula' },
      { id: 'b', text: 'Condicionamiento de matrícula' },
      { id: 'c', text: 'Llamado de atención escrito o Plan de Mejoramiento concertado' },
      { id: 'd', text: 'Inhabilidad permanente para estudiar en el país' }
    ],
    correctOptionId: 'c',
    explanation:
      'Los llamados de atención escritos y el Plan de Mejoramiento (académico hasta por 20 días calendario o disciplinario mediante acta) son medidas formativas del Art. 46º; el condicionamiento y la cancelación son sanciones del Art. 47º.',
    normativeRef: 'Acuerdo 0009 de 2024 · Arts. 45º–47º'
  },
  {
    id: 'q10',
    axis: 'Convivencia y Debido Proceso',
    question: 'Si un aprendiz no está de acuerdo con un acto sancionatorio notificado por la Subdirección de Centro, ¿qué recursos proceden?',
    context: 'Sofía recibe notificación de condicionamiento de matrícula pero cuenta con un soporte médico que no fue valorado.',
    options: [
      { id: 'a', text: 'Ninguno, las decisiones notificadas son irrevocables desde el primer día' },
      { id: 'b', text: 'Recurso de reposición ante la Subdirección de Centro y en subsidio el de apelación ante el Director Regional' },
      { id: 'c', text: 'Matricularse en otro programa el mismo día ocultando el proceso' },
      { id: 'd', text: 'Ignorar la notificación mientras asiste a clase' }
    ],
    correctOptionId: 'b',
    explanation:
      'Conforme a los Arts. 49º y 51º numeral 6 del Acuerdo 0009 de 2024, proceden el recurso de reposición ante la Subdirección de Centro y en subsidio el de apelación ante la Dirección Regional (segunda instancia).',
    normativeRef: 'Acuerdo 0009 de 2024 · Arts. 49º y 51º Numeral 6'
  },
  {
    id: 'q11',
    axis: 'Etapa Productiva',
    question: 'Además del contrato de aprendizaje, ¿cuáles alternativas de Etapa Productiva contempla expresamente el Acuerdo 0009 de 2024?',
    context: 'Un grupo de aprendices explora opciones para culminar su proceso formativo y obtener la certificación.',
    options: [
      { id: 'a', text: 'Presentar únicamente un examen teórico final sin práctica' },
      { id: 'b', text: 'Contrato de vínculo formativo, proyecto productivo, vínculo laboral, monitoría o prácticas en economía popular y/o campesina' },
      { id: 'c', text: 'Asistir como oyente a otro centro de formación sin registro' },
      { id: 'd', text: 'Esperar dos años sin actividad para que el sistema certifique automáticamente' }
    ],
    correctOptionId: 'b',
    explanation:
      'El Art. 26º literal b) del Acuerdo 0009 de 2024 reconoce: contrato de aprendizaje, contrato de vínculo formativo, proyecto productivo, vínculo laboral, monitoría y prácticas en la economía popular y/o campesina.',
    normativeRef: 'Acuerdo 0009 de 2024 · Art. 26º Literal b)'
  },
  {
    id: 'q12',
    axis: 'Etapa Productiva',
    question: '¿Qué trámite debe realizar un aprendiz que por incapacidad >=20 días o calamidad doméstica necesita suspender temporalmente su formación?',
    context: 'Juan enfrenta una situación médica prolongada comprobada y no desea perder el cupo ni quedar reportado por deserción.',
    options: [
      { id: 'a', text: 'Dejar de asistir sin avisar y volver cuando pueda' },
      { id: 'b', text: 'Solicitar formalmente un aplazamiento justificado en el sistema académico y ante la Subdirección de Centro' },
      { id: 'c', text: 'Enviar un mensaje informal por chat únicamente a un compañero' },
      { id: 'd', text: 'Pedir a otro aprendiz que presente sus evidencias en Zajuna' }
    ],
    correctOptionId: 'b',
    explanation:
      'El aplazamiento (Art. 18º num. 2) permite suspender temporalmente la formación hasta por 3 meses (prorrogables 3 más) con soportes; para reintegrarse debe solicitar reintegro dentro de los 5 días hábiles previos al vencimiento.',
    normativeRef: 'Acuerdo 0009 de 2024 · Art. 18º Numerales 2 y 3'
  }
];

export const SENSITIZATION_PROMPTS: LiveSensitizationPrompt[] = [
  {
    id: 'sens-honestidad',
    axis: 'Ética y Honestidad Académica',
    title: 'Dilema en el cierre de evidencias',
    scenario:
      'Faltan 15 minutos para el cierre de la plataforma. Un compañero te ofrece enviarte su proyecto ya terminado para que solo cambies el nombre y no pierdas el juicio evaluativo.',
    question: '¿Qué decisión refleja mayor coherencia con tu proyecto de vida y el Reglamento del Aprendiz?',
    options: [
      { id: 'opt-1', label: 'Acepto el archivo esta vez para no atrasarme en la ficha' },
      { id: 'opt-2', label: 'No copio; entrego mi avance real y solicito plan de mejoramiento si es necesario' },
      { id: 'opt-3', label: 'Le pido solo algunas partes sin citar que vienen de su trabajo' },
      { id: 'opt-4', label: 'No envío nada y dejo el resultado pendiente sin avisar al instructor' }
    ],
    normativeReflection:
      'El plagio y la copia están prohibidos en el Reglamento del Aprendiz y vulneran el valor de la Honestidad. Es preferible entregar tu propio avance y concertar un plan de mejoramiento real que comprometer tu integridad profesional.',
    discussionPrompt: '¿Cómo impacta en una empresa contratar a alguien que aprobó sus evidencias copiando el trabajo de otros?'
  },
  {
    id: 'sens-identidad',
    axis: 'Identidad SENA y Pertenencia',
    title: 'Más allá del uniforme y el carné',
    scenario:
      'Sales del centro de formación portando tu uniforme SENA en el transporte público y presencias una discusión o ves a una persona que necesita ayuda.',
    question: '¿Qué significa portar los símbolos del SENA fuera del ambiente de aprendizaje?',
    options: [
      { id: 'opt-1', label: 'Es solo un requisito obligatorio para poder entrar por portería' },
      { id: 'opt-2', label: 'Representa la imagen ética, el respeto y la solidaridad de toda la comunidad SENA' },
      { id: 'opt-3', label: 'Fuera del centro ya no tengo relación con los valores institucionales' },
      { id: 'opt-4', label: 'Sirve únicamente para obtener descuentos en eventos' }
    ],
    normativeReflection:
      'La Identidad SENA se vive con coherencia dentro y fuera del centro: el porte del uniforme y carné simboliza respeto, lealtad institucional y responsabilidad ciudadana ante la sociedad que financia la formación pública.',
    discussionPrompt: 'Comparte en el muro en vivo una acción concreta con la que cuidarás el buen nombre de tu ficha y del SENA.'
  },
  {
    id: 'sens-ambiente',
    axis: 'Cuidado de Ambientes y Equipos',
    title: 'Responsabilidad compartida en el taller',
    scenario:
      'Al finalizar la jornada, notas que un equipo de cómputo o herramienta quedó con una falla o mal conectado por el turno anterior. Nadie más se ha dado cuenta.',
    question: '¿Cuál debe ser la reacción de un aprendiz comprometido con lo público?',
    options: [
      { id: 'opt-1', label: 'Ignorarlo para evitar que piensen que yo lo dañé' },
      { id: 'opt-2', label: 'Reportar inmediatamente la novedad al instructor para cuidar el bien público y prevenir riesgos' },
      { id: 'opt-3', label: 'Intentar repararlo sin autorización ni conocimiento técnico' },
      { id: 'opt-4', label: 'Cambiarme de puesto en silencio y dejar que el siguiente grupo lo descubra' }
    ],
    normativeReflection:
      'Los ambientes, equipos y herramientas del SENA son patrimonio público al servicio de miles de aprendices. Reportar oportunamente las fallas es un deber reglamentario y un acto de diligencia y solidaridad.',
    discussionPrompt: '¿Qué acuerdos de cuidado podemos pactar hoy como ficha para entregar siempre el ambiente en óptimas condiciones?'
  },
  {
    id: 'sens-desercion',
    axis: 'Comunicación y Permanencia',
    title: 'Cuando surgen dificultades personales',
    scenario:
      'Un integrante de tu equipo lleva dos días sin venir ni responder mensajes por una situación económica y familiar difícil, y piensa retirarse sin avisar.',
    question: '¿Cuál es la ruta solidaria y reglamentaria para apoyarlo?',
    options: [
      { id: 'opt-1', label: 'Sacarlo del grupo de proyecto y no mencionar su caso' },
      { id: 'opt-2', label: 'Contactarlo con empatía y orientarlo hacia el instructor, Bienestar al Aprendiz y novedades formales' },
      { id: 'opt-3', label: 'Decirle que si falta tres días ya no tiene ninguna solución' },
      { id: 'opt-4', label: 'Poner su nombre en los trabajos sin que participe para tapar sus fallas' }
    ],
    normativeReflection:
      'El SENA cuenta con Bienestar al Aprendiz, acompañamiento psicosocial y novedades formales como el aplazamiento. Comunicar a tiempo previene la deserción y protege el proyecto formativo de la persona.',
    discussionPrompt: 'Escribe en el muro una palabra o consejo de apoyo para quienes atraviesan momentos difíciles durante la formación.'
  }
];

export const CHECKLIST_TEMPLATES: ChecklistTemplate[] = [
  {
    id: 'conocimiento',
    title: 'A. Lista de Chequeo de Conocimiento',
    subtitle: 'Verificación de dominio conceptual junto con cuestionarios, exposiciones o sustentaciones',
    applicationContext: 'Aplica a evidencias de conocimiento (cuestionario, análisis normativo, sustentación oral o escrita).',
    referenceCode: 'GFPI-F-135 V02 · Instrumento de Evaluación SENA (Conocimiento)',
    indicators: [
      {
        number: 1,
        label: 'Precisión conceptual',
        criterion: 'Define con precisión los conceptos fundamentales asociados al resultado de aprendizaje.'
      },
      {
        number: 2,
        label: 'Articulación normativa',
        criterion: 'Relaciona la normativa, políticas o principios técnicos vigentes con el caso planteado.'
      },
      {
        number: 3,
        label: 'Terminología institucional y técnica',
        criterion: 'Argumenta sus respuestas utilizando terminología técnica propia del área de formación.'
      },
      {
        number: 4,
        label: 'Análisis causa-efecto',
        criterion: 'Identifica las causas y consecuencias de los problemas planteados en la evaluación.'
      }
    ]
  },
  {
    id: 'desempeno',
    title: 'B. Lista de Chequeo de Desempeño',
    subtitle: 'Observación directa mientras el aprendiz ejecuta un procedimiento, práctica o simulación',
    applicationContext: 'Aplica en ambientes de aprendizaje, talleres o simulaciones prácticas en plataforma.',
    referenceCode: 'GFPI-F-135 V02 · Instrumento de Evaluación SENA (Desempeño)',
    indicators: [
      {
        number: 1,
        label: 'Alistamiento',
        criterion: 'Prepara los equipos, herramientas o insumos requeridos antes de iniciar la tarea.'
      },
      {
        number: 2,
        label: 'Procedimiento',
        criterion: 'Ejecuta secuencialmente los pasos establecidos en el protocolo o manual técnico.'
      },
      {
        number: 3,
        label: 'Seguridad y Salud (SST)',
        criterion: 'Aplica las normas de seguridad industrial, higiene y manejo ambiental (SST).'
      },
      {
        number: 4,
        label: 'Tiempo y actitud',
        criterion: 'Completa la actividad en el tiempo previsto manteniendo orden, aseo y trabajo colaborativo.'
      }
    ]
  },
  {
    id: 'producto',
    title: 'C. Lista de Chequeo de Producto',
    subtitle: 'Evaluación de un entregable tangible o digital (informe, prototipo, diagrama o evidencia en Zajuna)',
    applicationContext: 'Aplica a evidencias de producto cargadas en el LMS Zajuna o entregadas en el ambiente.',
    referenceCode: 'GFPI-F-135 V02 · Instrumento de Evaluación SENA (Producto)',
    indicators: [
      {
        number: 1,
        label: 'Estructura',
        criterion: 'El entregable cumple con el formato, portada, redacción y organización solicitada en la guía.'
      },
      {
        number: 2,
        label: 'Pertinencia técnica',
        criterion: 'El contenido responde exactamente al requerimiento del proyecto formativo o actividad.'
      },
      {
        number: 3,
        label: 'Calidad y presentación',
        criterion: 'Presenta acabados limpios, ortografía adecuada, citación correcta (sin plagio) y claridad visual.'
      },
      {
        number: 4,
        label: 'Oportunidad en LMS',
        criterion: 'Fue cargado o entregado en la plataforma Zajuna dentro de la fecha límite establecida.'
      }
    ]
  }
];

export const CROSSWORD_GRID_ROWS = 17;
export const CROSSWORD_GRID_COLS = 15;

export const CROSSWORD_ENTRIES: CrosswordEntry[] = [
  {
    id: 'h1',
    number: 1,
    direction: 'horizontal',
    answer: 'COMPETENCIA',
    displayWord: 'COMPETENCIA',
    clue: 'Capacidad integral de saber, hacer y ser en un contexto productivo y social.',
    row: 7,
    col: 0
  },
  {
    id: 'h2',
    number: 2,
    direction: 'horizontal',
    answer: 'EVIDENCIA',
    displayWord: 'EVIDENCIA',
    clue: 'Prueba manifiesta de aprendizaje que puede ser de conocimiento, desempeño o producto.',
    row: 1,
    col: 3
  },
  {
    id: 'h3',
    number: 3,
    direction: 'horizontal',
    answer: 'APRENDIZ',
    displayWord: 'APRENDIZ',
    clue: 'Persona matriculada en un programa de formación profesional integral del SENA.',
    row: 16,
    col: 7
  },
  {
    id: 'h4',
    number: 4,
    direction: 'horizontal',
    answer: 'ZAJUNA',
    displayWord: 'ZAJUNA',
    clue: 'Plataforma LMS institucional ("Semilla" en lengua arhuaca) donde se gestionan evidencias.',
    row: 3,
    col: 5
  },
  {
    id: 'v1',
    number: 1,
    direction: 'vertical',
    answer: 'CRITERIO',
    displayWord: 'CRITERIO',
    clue: 'Enunciado que expresa el nivel de logro esperado para evaluar una evidencia.',
    row: 7,
    col: 0
  },
  {
    id: 'v2',
    number: 2,
    direction: 'vertical',
    answer: 'PROYECTO',
    displayWord: 'PROYECTO',
    clue: 'Estrategia metodológica que integra saberes alrededor de un problema o necesidad real.',
    row: 7,
    col: 3
  },
  {
    id: 'v3',
    number: 3,
    direction: 'vertical',
    answer: 'INSTRUCTOR',
    displayWord: 'INSTRUCTOR',
    clue: 'Profesional que orienta, acompaña y evalúa el proceso formativo en el ambiente.',
    row: 7,
    col: 9
  },
  {
    id: 'v4',
    number: 4,
    direction: 'vertical',
    answer: 'BITACORA',
    displayWord: 'BITÁCORA',
    clue: 'Registro periódico obligatorio de actividades realizadas durante la etapa productiva.',
    row: 0,
    col: 10
  }
];

