/**
 * Conferencia magistral — 2 sesiones que comparten la misma sala Zoom (Sala Principal).
 * Texto tomado tal cual del brief / hoja 01 del diseño.
 */

export const keynoteZoomUrl =
  'https://us06web.zoom.us/j/81459712163?pwd=XGz07dmDGCqRh41LE77us96Ysex4xv.1';

export type Keynote = {
  id: string;
  index: string;
  day: string;
  title: string;
  speaker: string;
  zoomUrl: string;
};

export const keynotes: Keynote[] = [
  {
    id: 'martes',
    index: '01',
    day: 'Martes - 25 de Noviembre',
    title:
      'Inteligencia Artificial como aliada en la búsqueda y selección de evidencia científica',
    speaker: 'Dra. Liliana Rodríguez Saavedra',
    zoomUrl: keynoteZoomUrl,
  },
  {
    id: 'miercoles',
    index: '02',
    day: 'Miércoles - 26 de Noviembre',
    title:
      'De la búsqueda a la formulación: cómo la IA fortalece la elaboración de proyectos de investigación en enfermería',
    speaker: 'Dr. Jose Marcelino Romero Gutiérrez',
    zoomUrl: keynoteZoomUrl,
  },
];
