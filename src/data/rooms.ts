/**
 * 8 salas paralelas — texto y enlaces Zoom originales del proyecto
 * (antes en main.html, ya eliminado).
 * El diseño visual sigue la hoja 02 del Figma.
 */

export type RoomSessionDay = 'martes' | 'miercoles';

export type RoomSession = {
  day: RoomSessionDay;
  /** Encabezado visible, tal como aparece en el proyecto actual. */
  heading: string;
  items: string[];
};

export type Room = {
  /** Identificador corto para claves/data-attributes: "01" … "08". */
  id: string;
  /** Etiqueta visible: "Sala N° 1" … "Sala N° 8". */
  name: string;
  /** Etiqueta tipo "SALA 01" usada en el eyebrow de la card. */
  label: string;
  /** Imagen de referencia que se muestra en el modal de detalles. */
  image: string;
  zoomUrl: string;
  sessions: RoomSession[];
};

/** Definición de una sala antes de asignarle su imagen de referencia. */
export type RoomSeed = Omit<Room, 'image'>;

const roomSeeds: RoomSeed[] = [
  {
    id: '01',
    name: 'Sala N° 1',
    label: 'SALA 01',
    zoomUrl: 'https://educadventista.zoom.us/j/89001411612',
    sessions: [
      {
        day: 'martes',
        heading: 'Martes 25 de Noviembre',
        items: [
          'Mañana: SEE Gineco Obstetricia',
          'Tarde: SEE Recuperación Posanestésica',
        ],
      },
      {
        day: 'miercoles',
        heading: 'Miércoles 26 de Noviembre:',
        items: ['Mañana: SEE Oncología', 'Tarde: SEE Emergencias'],
      },
    ],
  },
  {
    id: '02',
    name: 'Sala N° 2',
    label: 'SALA 02',
    zoomUrl: 'https://educadventista.zoom.us/j/85780646872',
    sessions: [
      {
        day: 'martes',
        heading: 'Martes 25 de Noviembre',
        items: [
          'Mañana: SEE Gineco Obstetricia',
          'Tarde: SEE Recuperación Posanestésica',
        ],
      },
      {
        day: 'miercoles',
        heading: 'Miércoles 26 de Noviembre:',
        items: ['Mañana: SEE Oncología', 'Tarde: SEE Emergencias'],
      },
    ],
  },
  {
    id: '03',
    name: 'Sala N° 3',
    label: 'SALA 03',
    zoomUrl: 'https://educadventista.zoom.us/j/81139146987',
    sessions: [
      {
        day: 'martes',
        heading: 'Martes 25 de Noviembre',
        items: [
          'Mañana: SEE Gineco Obstetricia',
          'Tarde: SEE Esterilización',
        ],
      },
      {
        day: 'miercoles',
        heading: 'Miércoles 26 de Noviembre:',
        items: [
          'Mañana: SEE Unidad de Cuidados Intensivos',
          'Tarde: SEE Emergencias',
        ],
      },
    ],
  },
  {
    id: '04',
    name: 'Sala N° 4',
    label: 'SALA 04',
    zoomUrl: 'https://educadventista.zoom.us/j/84898187770',
    sessions: [
      {
        day: 'martes',
        heading: 'Martes 25 de Noviembre',
        items: [
          'Mañana: SEE Gineco Obstetricia',
          'Tarde: SEE Esterilización',
        ],
      },
      {
        day: 'miercoles',
        heading: 'Miércoles 26 de Noviembre:',
        items: [
          'Mañana: SEE Unidad de Cuidados Intensivos Pedíatricos',
          'Tarde: SEE Emergencias',
        ],
      },
    ],
  },
  {
    id: '05',
    name: 'Sala N° 5',
    label: 'SALA 05',
    zoomUrl: 'https://educadventista.zoom.us/j/89250587305',
    sessions: [
      {
        day: 'martes',
        heading: 'Martes 25 de Noviembre',
        items: [
          'Mañana: SEE Gineco Obstetricia',
          'Tarde: SEE Esterilización',
        ],
      },
      {
        day: 'miercoles',
        heading: 'Miércoles 26 de Noviembre:',
        items: [
          'Mañana: SEE Unidad de Cuidados Intensivos',
          'Tarde: SEE Emergencias',
        ],
      },
    ],
  },
  {
    id: '06',
    name: 'Sala N° 6',
    label: 'SALA 06',
    zoomUrl: 'https://educadventista.zoom.us/j/81019479886',
    sessions: [
      {
        day: 'martes',
        heading: 'Martes 25 de Noviembre',
        items: [
          'Mañana: SEE Centro Quirúrgico',
          'Tarde: SEE Traumatología',
        ],
      },
      {
        day: 'miercoles',
        heading: 'Miércoles 26 de Noviembre:',
        items: [
          'Mañana: SEE Unidad de Cuidados Intensivos Pediátricos',
          'Tarde: SEE Unidad de Cuidados Intensivos Neonatales',
        ],
      },
    ],
  },
  {
    id: '07',
    name: 'Sala N° 7',
    label: 'SALA 07',
    zoomUrl: 'https://educadventista.zoom.us/j/89669815655',
    sessions: [
      {
        day: 'martes',
        heading: 'Martes 25 de Noviembre',
        items: [
          'Mañana: SEE Centro Quirúrgico',
          'Tarde: SEE Centro Quirúrgico',
        ],
      },
      {
        day: 'miercoles',
        heading: 'Miércoles 26 de Noviembre:',
        items: [
          'Mañana: SEE Unidad de Cuidados Intensivos Pediátricos',
          'Tarde: SEE Unidad de Cuidados Intensivos Neonatales',
        ],
      },
    ],
  },
  {
    id: '08',
    name: 'Sala N° 8',
    label: 'SALA 08',
    zoomUrl: 'https://educadventista.zoom.us/j/83627721700',
    sessions: [
      {
        day: 'martes',
        heading: 'Martes 25 de Noviembre',
        items: ['Mañana y tarde: Maestría en Nutrición'],
      },
      {
        day: 'miercoles',
        heading: 'Miércoles 26 de Noviembre:',
        items: ['Mañana y tarde: Maestría en Nutrición'],
      },
    ],
  },
];

/**
 * Imagen de referencia por sala.
 * Hay 4 imágenes disponibles: se distribuyen según la especialidad
 * dominante de cada sala, balanceadas 2/2/2/2 y sin repetir en salas
 * cuyo programa no coincide.
 */
const roomImages: Record<string, string> = {
  '01': '/images/01_atencion_prenatal_1920x1080.jpg', // Gineco Obstetricia
  '02': '/images/01_atencion_prenatal_1920x1080.jpg', // Gineco Obstetricia
  '03': '/images/02_monitoreo_hospitalario_1920x1080.jpg', // UCI / monitoreo
  '04': '/images/03_atencion_adulto_mayor_1920x1080.jpg', // UCI Pediátrica
  '05': '/images/02_monitoreo_hospitalario_1920x1080.jpg', // UCI / monitoreo
  '06': '/images/04_equipo_quirurgico_1920x1080.jpg', // Centro Quirúrgico
  '07': '/images/04_equipo_quirurgico_1920x1080.jpg', // Centro Quirúrgico
  '08': '/images/03_atencion_adulto_mayor_1920x1080.jpg', // Nutrición
};

export const rooms: Room[] = roomSeeds.map((seed) => ({
  ...seed,
  image: roomImages[seed.id] ?? '',
}));

/** Agenda (hoja 02): encabezado de sección + keynote destacado. */
export const agenda = {
  eyebrow: 'PROGRAMA ACADÉMICO  /  UPEU',
  title: 'Agenda y salas paralelas',
  subtitle: 'Explora cada sala, consulta sus sesiones y accede a Zoom.',
  roomsEyebrow: 'SALAS PARALELAS',
  roomsTitle: 'Elige tu sala',
  days: [
    { id: 'martes', label: 'MARTES · 25 NOV' },
    { id: 'miercoles', label: 'MIÉRCOLES · 26 NOV' },
  ],
  keynote: {
    eyebrow: 'CONFERENCIA MAGISTRAL  ·  10:00 AM',
    title: [
      'Inteligencia Artificial como aliada en la búsqueda',
      'y selección de evidencia científica',
    ],
    speaker: 'Ponente: Dra. Liliana Rodríguez Saavedra',
    cta: 'Ingresar a Zoom',
  },
  note: 'Los horarios y enlaces finales se podrán sustituir por los datos oficiales.',
} as const;
