# Portafolio de Andrés Flórez

Portafolio en React y TypeScript, disponible en español e inglés.

## Desarrollo local

Con Node.js 20:

```sh
npm ci
npm start
```

`npm run build` sincroniza los datos públicos de GitHub y genera el sitio estático en `build/`. Si GitHub no responde, el build usa la copia de `src/data/github.json` y el avatar guardado en `public/images/`. Para pedir una actualización explícita y detectar errores de sincronización, ejecuta `npm run sync:github`.

## Editar el contenido

- **Perfil de GitHub.** La sincronización lee el usuario, la URL del perfil, el avatar y la biografía pública de `andresflopaez1255`. La portada carga el avatar desde GitHub y usa la copia local si la imagen no responde. El nombre profesional y el texto de presentación alternativo se editan en `src/components/Main.tsx` y `src/translations.ts`.
- **Proyectos.** Elige y ordena los destacados en `src/data/projects.json`. Para conectar un repositorio público de tu cuenta, agrega su nombre exacto en `repository`. El sitio toma de GitHub el enlace, la descripción pública cuando existe, el lenguaje principal para proyectos sin stack declarado y el sitio web si lo configuraste en GitHub. Las descripciones de respaldo están en español e inglés. Si el código es privado y el proyecto tiene un sitio público, usa `website` sin agregar `repository`. Los proyectos de cliente pueden usar un enlace de tienda o quedar sin enlace.
- **Portadas.** Guarda las capturas optimizadas en `public/images/projects/` y actualiza `cover` con la ruta relativa a `public/`.
- **Experiencia.** Edita los cargos, fechas y textos bilingües en `src/data/experience.json`, en el orden en que se deben mostrar.

Después de cambiar la selección, ejecuta `npm run sync:github` y versiona la copia actualizada junto con cualquier cambio de imágenes. La sincronización usa la API pública de GitHub durante el build, sin credenciales. Los cambios en los datos de repositorios y en la biografía aparecen en el siguiente despliegue. Los cambios de avatar aparecen después de que GitHub actualiza la imagen que sirve.

## Demos de proyectos

Las portadas se pueden ampliar desde cada tarjeta. Para añadir una grabación, guarda un MP4 en `public/images/projects/demos/` y agrega un objeto `demo` al proyecto con la ruta `video` y los campos bilingües `description` y `captions`. Usa archivos WebVTT para los subtítulos. El reproductor carga el video cuando se abre la demo.

La demo de Recipes App V2 es un extracto de su [grabación original en GitHub](https://github.com/andresflopaez1255/recipes_appv2/blob/main/demo_app.gif).

Para una demo interactiva, guarda el enlace público de Appetize en `interactiveDemoUrl` dentro del proyecto. La ficha muestra **Ver demo** y abre el emulador en una pestaña aparte.

## Preparar un repositorio para el portafolio

1. En GitHub, abre el engranaje de **About** y escribe una descripción breve que explique qué hace la aplicación. Usa **Website** para una demo pública o página del proyecto. El portafolio usa esos campos al volver a compilar.
2. Añade al README de cada app un resumen, el stack, cómo ejecutarla y una sección de capturas. Puedes guardar los archivos en `docs/media/` dentro del repositorio de esa app y enlazarlos con rutas relativas. Por ejemplo:

   ```markdown
   ## Vista previa

   ![Inicio y categorías](docs/media/inicio.webp)
   ![Detalle de una receta](docs/media/detalle.webp)

   [Ver recorrido de la app](docs/media/demo.mp4)
   ```

3. Para mostrar una portada o un video **dentro del portafolio**, usa el campo `cover` o `demo` de `src/data/projects.json` y guarda los archivos en `public/images/projects/`. Actualmente, cada ficha muestra una portada ampliable y admite un video y un enlace a una demo interactiva opcionales. Las capturas adicionales del README se pueden consultar desde el enlace **Ver código** de la ficha.
