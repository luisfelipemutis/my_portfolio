/**
 * Desafío del case study. Ambos campos son KEYS i18n (namespace `projects`),
 * resueltas por el consumidor con `t(...)`. `headline` reutiliza la key de
 * `description`; `body` apunta a la explicación del desafío.
 */
interface CaseStudyChallenge {
  headline: string; // key i18n (reusa `items.<slug>.description`)
  body: string; // key i18n (`items.<slug>.challengeBody`)
}

/** Métrica de resultado del case study (contenido, no diseño). */
interface CaseStudyResult {
  value: string;
  label: string;
}

/**
 * Case study de un proyecto (consumido por RFC-11 y RFC-16).
 *
 * `built` NO es un array embebido acá: es la KEY i18n del array de bloques
 * `{ title, description }`, que el consumidor lee con `t.raw(built)` en
 * next-intl. Se mantiene como key (y no como array de texto plano) para no
 * hardcodear textos ni duplicar traducciones dentro de este archivo de datos.
 */
interface CaseStudy {
  challenge: CaseStudyChallenge;
  built: string; // key i18n → `t.raw()` devuelve Array<{ title; description }>
  results?: CaseStudyResult[];
}

/**
 * Modelo de un proyecto del portfolio.
 *
 * Los campos de texto guardan KEYS i18n (namespace `projects`), no texto
 * literal, para respetar el bajo acoplamiento: el contenido vive en
 * `messages/*.json`.
 */
export interface Project {
  slug: string;
  title: string; // key i18n (compat: `items.<slug>.title`)
  description: string; // key i18n (compat: `items.<slug>.description`)
  lede: string; // key i18n del subtítulo corto del case study
  category: string; // key i18n propia por proyecto (`items.<slug>.category`)
  year: number;
  role: string; // key i18n (`items.<slug>.role`)
  client: string; // key i18n (`items.<slug>.client`)
  stack: string[]; // tecnologías mostradas en el proyecto
  image: string;
  gallery?: string[];
  links: { gitHub?: string; web?: string };
  caseStudy: CaseStudy;
}

export const projects: Project[] = [
  {
    slug: "hotel-analytics",
    title: "items.hotelAnalytics.title",
    description: "items.hotelAnalytics.description",
    lede: "items.hotelAnalytics.lede",
    category: "items.hotelAnalytics.category",
    year: 2026,
    role: "items.hotelAnalytics.role",
    client: "items.hotelAnalytics.client",
    stack: ["Python", "Pandas", "MySQL", "Apache Airflow", "Docker", "Power BI"],
    image: "/imgs/projects/hotel-data-analytics/hero.png",
    gallery: [
      "/imgs/projects/hotel-data-analytics/gallery1.png",
      "/imgs/projects/hotel-data-analytics/gallery2.png",
      "/imgs/projects/hotel-data-analytics/gallery3.png",
      "/imgs/projects/hotel-data-analytics/gallery4.png"
    ],
    links: {
      gitHub: "https://github.com/luisfelipemutis/proyecto_analitica_hotel",
    },
    caseStudy: {
      challenge: {
        headline: "items.hotelAnalytics.description",
        body: "items.hotelAnalytics.challengeBody",
      },
      built: "items.hotelAnalytics.built",
    },
  },
  {
    slug: "university-microcredits",
    title: "items.microcredits.title",
    description: "items.microcredits.description",
    lede: "items.microcredits.lede",
    category: "items.microcredits.category",
    year: 2025,
    role: "items.microcredits.role",
    client: "items.microcredits.client",
    stack: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript", "MVC", "XAMPP"],
    image: "/imgs/projects/university-microcredits/hero.png",
    gallery: [
      "/imgs/projects/university-microcredits/gallery1.png",
      "/imgs/projects/university-microcredits/gallery2.png",
      "/imgs/projects/university-microcredits/gallery3.png",
    ],
    links: {
      gitHub: "https://github.com/luisfelipemutis/microcreditos",
    },
    caseStudy: {
      challenge: {
        headline: "items.microcredits.description",
        body: "items.microcredits.challengeBody",
      },
      built: "items.microcredits.built",
    },
  },
  {
    slug: "movie-explorer-tmdb",
    title: "items.movieExplorer.title",
    description: "items.movieExplorer.description",
    lede: "items.movieExplorer.lede",
    category: "items.movieExplorer.category",
    year: 2026,
    role: "items.movieExplorer.role",
    client: "items.movieExplorer.client",
    stack: ["Angular 14", "TypeScript", "RxJS", "TMDB API", "Bootstrap", "Swiper", "Jasmine", "Karma"],
    image: "/imgs/projects/movie-explorer/hero.png",
    gallery: [
      "/imgs/projects/movie-explorer/gallery1.png",
      "/imgs/projects/movie-explorer/gallery2.png",
    ],
    links: {
      gitHub: "https://github.com/luisfelipemutis/MovieApp",
    },
    caseStudy: {
      challenge: {
        headline: "items.movieExplorer.description",
        body: "items.movieExplorer.challengeBody",
      },
      built: "items.movieExplorer.built",
    },
  },
  {
    slug: "rick-and-morty-api",
    title: "items.rickAndMorty.title",
    description: "items.rickAndMorty.description",
    lede: "items.rickAndMorty.lede",
    category: "items.rickAndMorty.category",
    year: 2026,
    role: "items.rickAndMorty.role",
    client: "items.rickAndMorty.client",
    stack: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Node.js", "Express", "MySQL", "JWT"],
    image: "/imgs/projects/rick-and-morty/hero.png",
    gallery: [
      "/imgs/projects/rick-and-morty/gallery1.png",
      "/imgs/projects/rick-and-morty/gallery2.png",
      "/imgs/projects/rick-and-morty/gallery3.png",
    ],
    links: {
      gitHub: "https://github.com/luisfelipemutis/WebApi_RickAndMorty",
    },
    caseStudy: {
      challenge: {
        headline: "items.rickAndMorty.description",
        body: "items.rickAndMorty.challengeBody",
      },
      built: "items.rickAndMorty.built",
    },
  },

];

/**
 * Busca un proyecto por su `slug` (RFC-16). Devuelve `undefined` si no existe,
 * para que el consumidor (la page) resuelva el 404 con `notFound()`.
 */
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
