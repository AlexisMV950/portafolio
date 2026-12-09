# Portafolio profesional · Alexis Antonio Mosqueda Vargas

Portafolio web individual de un estudiante de **Ingeniería en Informática** del Instituto Tecnológico Superior de Irapuato (ITESI). Presenta mis proyectos, mis habilidades, mi formación y un formulario de contacto, con un estilo neón oscuro.

Proyecto de la unidad 3 de la materia *Desarrollo de Apps Web*.

## Capturas

| Inicio (escritorio) | Inicio (celular) |
|---|---|
| ![Inicio en escritorio](docs/captura-inicio-escritorio.webp) | ![Inicio en celular](docs/captura-inicio-movil.webp) |

| Proyectos | Habilidades |
|---|---|
| ![Proyectos](docs/captura-proyectos.webp) | ![Habilidades](docs/captura-habilidades.webp) |

## Qué incluye

- **Inicio:** nombre, especialización, propuesta de valor, botón para descargar el CV en PDF y un esquema con mis cuatro áreas de trabajo.
- **Proyectos:** cinco tarjetas con captura o diagrama, problema, mi parte real, tecnologías, filtros por tipo y una vista detallada (arquitectura, retos de interfaz y resultados) para Hotel Nébula y Códex 616.
- **Habilidades:** agrupadas por área, sin barras de porcentaje.
- **Trayectoria y formación:** línea de tiempo vertical.
- **Contacto:** formulario con validación en JavaScript que abre el cliente de correo (`mailto`).

## Tecnologías

HTML5, CSS3 y JavaScript puros, sin frameworks ni librerías. Tipografías de Google Fonts (Chakra Petch y Poppins) e íconos SVG locales.

## Estructura de carpetas

```text
├── index.html
├── css/styles.css
├── js/main.js
├── assets/
│   ├── img/      capturas en WebP, favicon y diagramas SVG
│   └── icons/    íconos SVG (Devicon y propios)
├── docs/         CV en PDF y capturas de este README
└── README.md
```

## Cómo ejecutarlo en local

Abre `index.html` en el navegador. Para probarlo como en producción, desde esta carpeta:

```bash
python -m http.server 8000
```

y entra a `http://localhost:8000`.

## Cómo publicarlo en GitHub Pages

1. Sube el proyecto a un repositorio público de GitHub.
2. En el repositorio entra a **Settings → Pages**.
3. En **Build and deployment**, elige **Deploy from a branch**, la rama `main` y la carpeta `/ (root)`.
4. Guarda. En uno o dos minutos el sitio estará en `https://TU_USUARIO.github.io/NOMBRE_DEL_REPOSITORIO/`.

Todas las rutas son relativas, por lo que funciona en una subcarpeta de GitHub Pages.

## Compatibilidad con los portafolios del equipo

- Todo el HTML visible está dentro de `<div class="amv">`; todo el CSS empieza con `.amv` y las variables se definen en ese contenedor, no en `:root`.
- Las únicas reglas fuera del contenedor son `html { scroll-behavior; scroll-padding-top }` y `body { margin; background }`.
- Los estados globales usan el prefijo: `amv-js`, `amv-reveal` y `amv-modal-open`.
- Todo el JavaScript está en una función autoejecutable, sin variables globales.

## Accesibilidad y rendimiento

HTML semántico, enlace para saltar al contenido, foco visible, etiquetas en los campos, `alt` en las imágenes, imágenes WebP de menos de 60 KB y respeto a `prefers-reduced-motion`.

## Pendientes

- Reemplazar «Repositorio: aún sin publicar» por los enlaces reales cuando existan los repositorios.
- Revisar los textos de «Retos de interfaz» de las vistas detalladas y ajustarlos con lo que realmente se vivió en cada proyecto.
- Agregar mis enlaces de GitHub y LinkedIn cuando los tenga.

## Créditos

Íconos de tecnologías: [Devicon](https://devicon.dev/), licencia MIT. Las capturas de los proyectos Hotel Nébula, Mala Fama y Códex 616 son de trabajos hechos en equipo.
