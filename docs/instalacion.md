# Instalación para el equipo

Guía para que cualquiera del equipo (Morfe, Rafnel) tenga el proyecto y las skills del agente listas en su computadora.

## 1. Clonar el repo

```bash
git clone https://github.com/morfemartin/Affine-Animation.git
cd Affine-Animation
```

El repo es privado: hace falta que Morfe te invite como colaborador en GitHub (Settings → Collaborators).

## 2. Skills del agente (ya vienen en el repo)

Las 14 skills oficiales de Remotion están guardadas en el repo, así que **no hay que instalar nada aparte**:

- `.agents/skills/`: las skills en sí (las lee cualquier agente compatible: Claude Code, Codex, Cursor y otros).
- `.claude/skills/`: enlaces a las mismas carpetas para Claude Code.
- `skills-lock.json`: la versión exacta instalada.

Al abrir Claude Code dentro de la carpeta del repo, las skills aparecen solas. Prueba escribiendo `/remotion-best-practices`.

En Windows, si `.claude/skills/` aparece como archivos de texto en vez de carpetas, activa los enlaces simbólicos antes de clonar (`git config --global core.symlinks true`, con el modo desarrollador de Windows encendido) o vuelve a instalarlas:

```bash
npx skills add remotion-dev/skills -y
```

Para actualizarlas: `npx skills update`.

| Skill | Para qué |
| --- | --- |
| remotion-best-practices | Punto de entrada: dirige a las demás. |
| remotion-markup | Animación, tiempos y efectos. |
| remotion-render | Exportar MP4, imágenes fijas o timeline. |
| remotion-studio | Vista previa en el navegador. |
| remotion-captions | Subtítulos animados. |
| remotion-interactivity | Capas editables en Studio. |
| remotion-elements | Componentes listos (títulos, fondos, gráficos). |
| remotion-docs | Buscar en la documentación de Remotion. |
| remotion-create, -multimedia, -maps, -saas, -upgrade, -license | Casos más específicos. |

## 3. Proyecto de video

Requiere Node 20 o superior.

```bash
cd video
npm install
npm run studio   # vista previa en el navegador
npm run render   # render del trailer 16:9 a video/out/
```

## 4. Captura de la UI de AFFiNE (próximamente)

La captura con Playwright se añadirá en `capture/`. Ver las fichas de [funciones/](funciones/README.md).
