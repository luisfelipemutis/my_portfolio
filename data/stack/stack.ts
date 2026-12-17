/**
 * Fuente de verdad de la sección Stack (RFC-12).
 *
 * El CONTENIDO (lista de techs, categorías y roles) es dato real del proyecto,
 * NO la lista mockup del template. Los contadores del rail se derivan de este
 * array con `countByCategory`, nunca se escriben a mano.
 */

/** Categorías del skillwall (orden = numeración 01–04 del rail). */
export type Category = 'frontend' | 'backend' | 'datos' | 'tooling'

/**
 * Tier tipográfico de cada tech (decisión estética, redistribuible):
 * 1 = grande (~70px), 2 = medio (~46px), 3 = chico (~34px).
 */
export type Tier = 1 | 2 | 3

export interface Tech {
  /** Nombre visible en el skillwall. */
  name: string
  /** Categoría para el aislamiento por hover del rail. */
  category: Category
  /** Tamaño tipográfico (ver `Tier`). */
  tier: Tier
  /** Rol corto que aparece en el `<sup>` al hacer hover. */
  role: string
}

/** Orden de las categorías en el rail (define su numeración 01–04). */
export const CATEGORY_ORDER: Category[] = [
  'frontend',
  'backend',
  'datos',
  'tooling',
]

/** Tecnologías, herramientas y prácticas mencionadas en el CV de Luis Felipe Mutis. */
export const techs: Tech[] = [
  { name: 'Java', category: 'backend', tier: 1, role: 'JVM' },
  { name: 'Portainer', category: 'tooling', tier: 3, role: 'CONTAINERS' },
  { name: 'Microservices', category: 'backend', tier: 2, role: 'ARCH' },
  { name: 'PostgreSQL', category: 'datos', tier: 1, role: 'SQL' },
  { name: 'Angular', category: 'frontend', tier: 2, role: 'FRAMEWORK' },
  { name: 'OpenCode', category: 'tooling', tier: 3, role: 'AI AGENT' },
  { name: 'Spring Boot', category: 'backend', tier: 1, role: 'FRAMEWORK' },
  { name: 'SQLite', category: 'datos', tier: 2, role: 'MOBILE DB' },
  { name: 'JUnit', category: 'tooling', tier: 2, role: 'TEST' },
  { name: 'Git', category: 'tooling', tier: 3, role: 'VCS' },
  { name: 'Node.js', category: 'backend', tier: 1, role: 'RUNTIME' },
  { name: 'REST', category: 'backend', tier: 2, role: 'API' },
  { name: 'Power BI', category: 'datos', tier: 2, role: 'BI' },
  { name: 'Kibana', category: 'tooling', tier: 3, role: 'MONITORING' },
  { name: 'Android (Java)', category: 'frontend', tier: 1, role: 'MOBILE' },
  { name: 'SOLID', category: 'tooling', tier: 2, role: 'PRINCIPLES' },
  { name: 'JavaScript', category: 'frontend', tier: 2, role: 'WEB' },
  { name: 'Polygon', category: 'backend', tier: 3, role: 'BLOCKCHAIN' },
  { name: 'MySQL', category: 'datos', tier: 1, role: 'SQL' },
  { name: 'Postman', category: 'tooling', tier: 2, role: 'API TEST' },
  { name: 'ObjectBox', category: 'datos', tier: 2, role: 'MOBILE DB' },
  { name: 'Smart Contracts', category: 'backend', tier: 2, role: 'BLOCKCHAIN' },
  { name: 'Bitbucket Pipelines', category: 'tooling', tier: 2, role: 'CI/CD' },
  { name: 'Ext JS', category: 'frontend', tier: 2, role: 'FRAMEWORK' },
  { name: 'Mockito', category: 'tooling', tier: 2, role: 'TEST' },
  { name: 'SOAP', category: 'backend', tier: 2, role: 'API' },
  { name: 'MetaMask', category: 'tooling', tier: 3, role: 'WEB3' },
  { name: 'SoapUI', category: 'tooling', tier: 2, role: 'API TEST' },
];

/** Cantidad real de techs por categoría (para los contadores del rail). */
export function countByCategory(category: Category): number {
  return techs.filter((tech) => tech.category === category).length
}
