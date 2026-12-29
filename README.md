# Núria Ruiz Font · Portfolio

Portfolio personal de **Núria Ruiz Font**, desarrolladora web y diseñadora UI/UX. Publicado en [nuriaruizfont.com](https://nuriaruizfont.com).

Hecho con **React** y **Vite**, sin más dependencias. Al construirla, el contenido se escribe también en el HTML, para que buscadores y redes lo lean sin ejecutar JavaScript.

## Verlo en local

Hace falta [Node.js](https://nodejs.org) (versión LTS). La primera vez:

```bash
npm install
```

Y para trabajar:

```bash
npm run dev
```

Abre la dirección que aparece en la terminal (`http://localhost:5173`). Los cambios se ven al guardar.

Para ver la versión final, tal como se publica:

```bash
npm run build
npm run preview
```

## Páginas e idiomas

| | Castellano | Catalán | Inglés |
|---|---|---|---|
| Inicio | `/` | `/ca/` | `/en/` |
| Proyectos | `/proyectos` | `/ca/projectes` | `/en/projects` |
| Currículum | `/curriculum` | `/ca/curriculum` | `/en/cv` |

Las direcciones están en `src/routes.js`. Los enlaces antiguos con `#` (`/#curriculum`, `/#proyecto-talauto`...) llevan a la página nueva.

## Estructura

```
.
├── index.html              # Plantilla de todas las páginas
├── src/
│   ├── App.jsx             # Cabecera, página abierta y cursor
│   ├── routes.js           # Direcciones de cada página en cada idioma
│   ├── head.js             # Título y datos para buscadores y redes
│   ├── texts/              # Todos los textos: es.js, ca.js y en.js
│   ├── pages/              # Inicio, Proyectos y Currículum
│   ├── components/         # Piezas: tarjetas, capturas, titulares, manos ASCII...
│   ├── hooks/              # Navegación, scroll y movimiento
│   ├── data/               # Lo que no se traduce: enlaces, tecnologías y capturas
│   ├── ascii.js            # Letras grandes, bloques y asterisco hechos con caracteres
│   ├── inicio.css          # Estilo de la portada (años 90 y ASCII)
│   └── styles.css          # Estilo común y del resto de páginas
├── public/                 # Se publica tal cual
│   ├── assets/             # Imágenes y CV en PDF
│   ├── hiring-day/         # Demo del Hiring Day (HTML independiente)
│   └── 404.html            # Página que no existe
└── scripts/prerender.js    # Escribe el HTML de cada página y el mapa del sitio
```

## Actualizar contenido

- **Textos:** `src/texts/es.js`, `ca.js` y `en.js`. Los tres tienen la misma forma: si añades o quitas algo en uno, hazlo también en los otros (si falta algo, `npm run build` avisa).
- **Proyectos:** los datos en `src/data/projects.js` y los textos en `src/texts/`, con el mismo `slug`. Cada proyecto usa tres imágenes de `public/assets/img/` con ese `slug`.
- **CV:** sustituye los PDF de `public/assets/cv/` manteniendo el nombre: `Nuria-Ruiz-Font-CV.pdf` (castellano), `-ca.pdf` y `-en.pdf`.
- **Capturas:** reemplaza las de `public/assets/img/` manteniendo el nombre.

## Publicar

Cada cambio en `main` se construye y se publica solo (`.github/workflows/deploy.yml`). En **Settings › Pages**, la opción **Source** tiene que ser **GitHub Actions**.

## Herramientas de Claude Code

El proyecto incluye skills de diseño y los servidores de Figma y Playwright para Claude Code. Qué son y cómo se usan: [`.claude/LEEME.md`](.claude/LEEME.md). No se publican con la web.

## Contacto

- Email: [nuriaruizfont@gmail.com](mailto:nuriaruizfont@gmail.com)
- LinkedIn: [linkedin.com/in/nuriaruizfont](https://www.linkedin.com/in/nuriaruizfont/)
