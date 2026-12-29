# Herramientas de diseño para Claude Code

Solo funcionan al abrir Claude Code dentro de este proyecto. No forman parte de la web: nada de esta carpeta se publica en nuriaruizfont.com.

## Qué hay

| Herramienta | Origen | Versión | Licencia |
|---|---|---|---|
| 14 skills de Emil Kowalski (animación, gestos, móvil, detalles) | [emilkowalski/skills](https://github.com/emilkowalski/skills) | commit `3ee2f06` | MIT |
| Impeccable (`/impeccable`) | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 4.13.22, commit `814eac1` | Apache 2.0 |
| Taste Skill (`/design-taste-frontend`) | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 2.6.0, paquete compacto | MIT |
| Unslop (`/unslop`), de Damir Sokolovsky ([@heydamir](https://x.com/heydamir)) | [heydamir/unslop](https://github.com/heydamir/unslop) | commit `86c7e48` | CC BY 4.0 |
| Playwright MCP | [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) | 0.0.88 | Apache 2.0 |
| Figma MCP | [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) | servicio de Figma | condiciones de Figma |

Las licencias están en `licencias/`. Playwright y Figma se configuran en `.mcp.json`, en la raíz del proyecto.

## Cómo se usan

Escribe en Claude Code, por ejemplo:

- `/impeccable critique la página de Proyectos`: revisión de diseño con puntuación.
- `/impeccable audit`: accesibilidad, rendimiento y adaptación a pantallas.
- `/improve-animations review`: revisa las animaciones que ya hay.
- `/mobile-native`: detalles que fallan en el móvil.
- `/ask-emil`: te dice cuál de las skills de Emil te conviene.
- `/design-taste-frontend`: propuestas de diseño nuevas.
- `/unslop la página de Proyectos`: busca lo que hace que una web parezca hecha con IA y lo corrige.

## Qué se ha cambiado o dejado fuera

- **Emil:** sin `animate-expo` (React Native), `write-swift` (apps de iPhone) ni `ask-sonner` (una librería que esta web no usa).
- **Impeccable:** sin los controles automáticos en cada edición ni sus agentes auxiliares. La estadística anónima está desactivada en `.impeccable/config.json`. La primera vez descarga su programa desde GitHub a la carpeta de usuario (`.impeccable`) y comprueba que es el original.
- **Taste:** solo se activa si se escribe su nombre (`disable-model-invocation`), para que no proponga un estilo nuevo en cambios pequeños. Es la versión compacta, sin control automático.
- **Unslop:** también se activa solo si se escribe su nombre; es el único cambio sobre el original. Su vídeo opcional necesita Playwright y ffmpeg, que no están instalados en el proyecto.
- **Playwright:** se abre con un perfil vacío, sin tus sesiones ni contraseñas. `mcp/playwright.mjs` lo arranca en Windows y en la nube.

## Quitar algo

Borra su carpeta de `skills/`, o su entrada en `.mcp.json`.
