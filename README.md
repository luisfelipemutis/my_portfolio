# Portafolio — Luis Felipe Mutis

Portafolio personal bilingüe desarrollado con Next.js para presentar la experiencia, las tecnologías, los proyectos y la formación. Incluye una página principal y casos de estudio individuales, disponibles en español e inglés.

## Contenido

- [Funcionalidades](#funcionalidades)
- [Tecnologías](#tecnologías)
- [Requisitos](#requisitos)
- [Ejecución local](#ejecución-local)
- [Comandos disponibles](#comandos-disponibles)
- [Rutas e internacionalización](#rutas-e-internacionalización)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Actualización del contenido](#actualización-del-contenido)
- [Configuración de dependencias](#configuración-de-dependencias)

## Funcionalidades

- Presentación personal, experiencia y resumen de tecnologías.
- Sección «Sobre mí» con retrato ASCII interactivo y opción para mostrar la fotografía.
- Lista de tecnologías y herramientas, organizada por categorías.
- Carrusel de proyectos con vista de detalles y enlaces a los repositorios o sitios disponibles.
- Casos de estudio con descripción, tecnologías, desafío y galería de imágenes.
- Formación, certificaciones e información de contacto.
- Navegación en español e inglés, temas claro y oscuro, y diseño adaptable a diferentes pantallas.
- Animaciones y efectos visuales que consideran la preferencia de movimiento reducido del sistema.
- Descarga del currículum según el idioma seleccionado y reloj con la zona horaria de Colombia.

La información se almacena en archivos locales del proyecto. No se requiere una base de datos ni una API propia; los enlaces de contacto utilizan el correo y las redes configuradas.

## Tecnologías

| Tecnología | Uso |
| --- | --- |
| [Next.js 16](https://nextjs.org/) | Framework, App Router y generación de páginas |
| [React 19](https://react.dev/) | Componentes e interfaz interactiva |
| [TypeScript](https://www.typescriptlang.org/) | Tipado del código y de los datos |
| [Tailwind CSS 4](https://tailwindcss.com/) y CSS | Estilos, diseño adaptable y variables de tema |
| [next-intl](https://next-intl.dev/) | Traducciones y rutas por idioma |
| [next-themes](https://github.com/pacocoursey/next-themes) | Selección y persistencia del tema visual |
| [Framer Motion](https://motion.dev/) | Animaciones y transiciones |
| [React Icons](https://react-icons.github.io/react-icons/) | Iconos de la interfaz |
| [hamburger-react](https://hamburger-react.netlify.app/) | Control del menú móvil |
| [clsx](https://github.com/lukeed/clsx) | Composición condicional de clases CSS |
| `next/font` | Fuentes Space Grotesk y Space Mono |
| ESLint | Análisis estático del código |

## Requisitos

- Node.js **20.17 o superior en la rama 20**, o **22.9 o superior**.
- npm **11.19 o superior**, para aplicar la configuración de instalación definida en el proyecto.
- Conexión a Internet para instalar las dependencias y obtener las fuentes utilizadas por `next/font`.

## Ejecución local

Desde una terminal, sitúate en la raíz del proyecto e instala las dependencias registradas en `package-lock.json`:

```bash
npm ci
```

Inicia el servidor de desarrollo:

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). También puedes acceder directamente a [http://localhost:3000/es](http://localhost:3000/es) o [http://localhost:3000/en](http://localhost:3000/en).

Para detener el servidor, presiona `Ctrl+C` en la terminal. No se requieren variables de entorno para la configuración actual.

## Comandos disponibles

| Comando | Descripción |
| --- | --- |
| `npm ci` | Instala las versiones registradas en el archivo de bloqueo. |
| `npm run dev` | Inicia el servidor de desarrollo con Webpack. |
| `npm run build` | Genera la compilación optimizada y ejecuta la comprobación de TypeScript. |
| `npm start` | Inicia el servidor de producción local; requiere ejecutar antes `npm run build`. |
| `npm run lint` | Analiza el código con ESLint. |

## Rutas e internacionalización

La configuración de idiomas está en `i18n/routing.ts`: español (`es`) es el idioma predeterminado e inglés (`en`) es la segunda opción. `proxy.ts` aplica el enrutamiento localizado y `i18n/request.ts` carga los mensajes correspondientes.

| Ruta | Contenido |
| --- | --- |
| `/es` | Página principal en español. |
| `/en` | Página principal en inglés. |
| `/{locale}/proyectos/{slug}` | Caso de estudio del proyecto indicado. |

Los identificadores de proyecto disponibles son `hotel-analytics`, `university-microcredits`, `movie-explorer-tmdb` y `rick-and-morty-api`. Por ejemplo, `/es/proyectos/hotel-analytics` abre el caso de analítica hotelera en español. Las rutas de casos se generan a partir del catálogo de proyectos; un identificador inexistente muestra la página 404.

Los textos traducibles se encuentran en `messages/es.json` y `messages/en.json`. Las dos versiones deben mantener las mismas claves y variables de interpolación.

## Estructura del proyecto

```text
app/
├── [locale]/
│   ├── layout.tsx                 # Fuentes, proveedores y metadatos localizados
│   ├── page.tsx                   # Composición de la página principal
│   └── proyectos/[slug]/page.tsx  # Ruta de casos de estudio
├── globals.css                    # Variables de tema y estilos globales
├── icon.svg                       # Icono de la aplicación
└── layout.tsx                     # Layout raíz
components/
├── commons/                       # Componentes compartidos
├── layout/                        # Barra de navegación
├── sections/                      # Secciones y casos de estudio
└── ui/                            # Controles, efectos y proveedores visuales
data/
├── contact/                       # Correo, ubicación y redes
├── education/                     # Estudios y certificaciones
├── projects/                      # Catálogo y datos de proyectos
└── stack/                         # Tecnologías y categorías
hooks/                             # Hooks reutilizables
i18n/                              # Configuración de idiomas y navegación
lib/                               # Iconos y utilidades de animación
messages/                          # Textos en español e inglés
public/
├── cv/                            # Currículums PDF por idioma
└── imgs/                          # Fotografías, referencia de diseño y proyectos
proxy.ts                           # Enrutamiento localizado
next.config.ts                     # Configuración de Next.js y next-intl
package.json                       # Dependencias y comandos
package-lock.json                  # Versiones bloqueadas para npm
.npmrc                             # Políticas de instalación de npm
```

## Actualización del contenido

### Proyectos

El catálogo está en `data/projects/projects.ts`. El orden del arreglo determina el orden del carrusel y la navegación entre casos. Cada proyecto define su `slug`, año, tecnologías, imágenes, enlaces y claves de traducción.

Para agregar o editar un proyecto:

1. Actualiza su entrada en `data/projects/projects.ts` con un `slug` único y rutas de imágenes válidas.
2. Agrega o modifica sus textos en `projects.items` de `messages/es.json` y `messages/en.json`. Las claves usadas por el catálogo son relativas al espacio de nombres `projects`.
3. Define los bloques del caso de estudio en la propiedad `built` de ambos archivos de mensajes. Cada bloque contiene `title` y `description`.
4. Guarda la portada y las imágenes de galería en `public/imgs/projects/` y referencia sus rutas desde el catálogo.
5. Ejecuta `npm run lint` y `npm run build` para comprobar los cambios.

### Otros datos

- **Tecnologías:** modifica `data/stack/stack.ts`; el total mostrado se deriva de esa lista.
- **Formación:** edita `data/education/education.ts` y las claves correspondientes en `education.items` de ambos archivos de mensajes.
- **Contacto:** modifica `data/contact/contact.ts`. Las redes con URL vacía no se muestran.
- **Fotografías y currículums:** actualiza los archivos de `public/imgs/` y `public/cv/`, manteniendo sus rutas o ajustando las referencias en los componentes.
- **Tema y colores:** las variables utilizadas por los temas claro y oscuro están en `app/globals.css`.

`public/imgs/Design.png` conserva el diseño original como referencia histórica; no se utiliza en la interfaz actual.

## Configuración de dependencias

El proyecto utiliza npm y `package-lock.json`. `npm ci` instala las versiones bloqueadas sin modificar ese archivo. La configuración de `.npmrc` exige una antigüedad mínima de siete días al resolver versiones nuevas y rechaza scripts de instalación no revisados; el campo `allowScripts` de `package.json` define cuáles están permitidos o bloqueados.
