/**
 * Fuente de verdad de la sección Formación (RFC-13).
 *
 * Estudios y certificaciones ordenados de más reciente a más antiguo.
 * El número de cada fila se deriva del índice del array.
 */

export interface Education {
  /** id estable (sirve de `key` y de fallback de i18n). */
  id: string;
  /** Título del estudio/certificación. Texto directo o key i18n. */
  title: string;
  /** Institución emisora. Texto directo o key i18n. */
  institution: string;
  /** Rango o año, p.ej. '2021—2026' o '2023'. Formato libre (Space Mono). */
  year: string;
}

export const education: Education[] = [
  {
    id: "ies",
    title: "items.ies",
    institution: "Corporación Universitaria Comfacauca Unicomfacauca",
    year: "2021 - 2026",
  },
  {
    id: "ies-data",
    title: "items.ies-data",
    institution: "Corporación Universitaria Comfacauca Unicomfacauca",
    year: "2026",
  },
  {
    id: "english-level",
    title: "items.english-level",
    institution: "Servicio Nacional de Aprendizaje SENA",
    year: "2026",
  },
  {
    id: "sena-technical",
    title: "items.sena-technical",
    institution: "Servicio Nacional de Aprendizaje SENA",
    year: "2020",
  },
  {
    id: "c-mayor",
    title: "items.c-mayor",
    institution: "Institución Educativa Colegio Mayor San Marcos",
    year: "2019",
  }
];
