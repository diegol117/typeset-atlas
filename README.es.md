# Typeset Atlas (Atlas de Párrafos)

> **Guía interactiva de microtipografía editorial para libros y tesis en LaTeX, Typst y CSS Paged Media.**

[Ver sitio en vivo](https://diegol117.github.io/typeset-atlas/) · [Read in English](./README.md)

**Typeset Atlas** es una referencia interactiva sin dependencias externas y una Aplicación Web Progresiva (PWA) instalable, diseñada para ayudar a autores, investigadores y maquetadores a detectar y corregir los defectos más comunes de paginación y microtipografía antes de exportar el PDF final para imprenta o entrega académica.

---

## Qué problema resuelve

Las tesis académicas y los libros extensos suelen presentar fallos sutiles de composición —viudas (*widows*), huérfanas (*orphans*), líneas cortas (*runts*), ríos de blanco (*rivers*), guiones apilados, títulos desanclados y medianiles sin compensar— que degradan la legibilidad y el acabado editorial. Typeset Atlas reúne muestras visuales, pliegos simulados de antes/después y reglas directas para LaTeX, Typst y CSS Paged Media en un entorno rápido y usable sin conexión.

## Funcionalidades principales

- **12 criterios editoriales clave:** Organizados en *Saltos y cortes*, *Ritmo y color*, *Estructura*, *Automatización* e *Impresión y cierre*, cada uno con muestra visual, impacto en libros/tesis y solución concreta.
- **Ejemplos interactivos de Antes y Después:** Dos pliegos simulados de tesis que muestran correcciones reales de viudas, huérfanas, *runts*, espacios de no separación (`NBSP`), ríos, guiones apilados, encabezados sueltos, rayas y sangrías, con modos *Lado a lado*, *Solo antes*, *Solo después* y botón para *Resaltar fallos*.
- **Tabla de equivalencias (LaTeX, Typst y CSS Paged Media):** Referencia rápida junto con un bloque base de LaTeX (`microtype`, `\widowpenalty`, `\clubpenalty`, `\doublehyphendemerits`) listo para copiar en un clic.
- **Checklist persistente de cierre:** Guarda tu progreso de revisión previa al PDF final mediante `localStorage`.
- **Filtros por categoría y buscador en tiempo real:** Encuentra criterios por síntoma, término técnico o comando.
- **Bilingüe (EN / ES) y tema dual:** Cambio instantáneo entre inglés y español, y entre *Modo oscuro* y *Papel editorial* con detección automática de preferencia del sistema.
- **App instalable (PWA) con modo offline:** Funciona como aplicación independiente de escritorio o móvil gracias al manifiesto web y al Service Worker.
- **Optimizado para impresión:** Hoja de estilos `@media print` limpia para imprimir la propia guía.

## Estructura del proyecto

```text
typeset-atlas/
├── index.html              # Marcado semántico, metadatos SEO, JSON-LD y enlaces PWA
├── manifest.webmanifest    # Manifiesto de aplicación web para instalación en navegador
├── sw.js                   # Service Worker para caché offline en GitHub Pages
├── robots.txt              # Reglas para motores de búsqueda
├── sitemap.xml             # Mapa del sitio para indexación
├── assets/
│   ├── favicon.svg         # Favicon vectorial SVG del calderón (¶)
│   ├── icon-192.png        # Icono PWA (192x192)
│   ├── icon-512.png        # Icono PWA (512x512)
│   └── og-preview.png      # Vista previa para redes sociales (1200x630)
├── css/
│   └── styles.css          # Estilos responsivos, temas y reglas de impresión
├── js/
│   └── app.js              # Internacionalización, filtros, persistencia y registro del SW
├── README.md               # Documentación en inglés
├── README.es.md            # Documentación en español
└── LICENSE                 # Licencia MIT
```

## Ejecución en local

No requiere compiladores ni gestores de paquetes. Solo levanta un servidor HTTP estático local (necesario para probar el Service Worker y la instalación PWA):

```bash
git clone https://github.com/diegol117/typeset-atlas.git
cd typeset-atlas
python3 -m http.server 8080
```

Luego abre `http://localhost:8080` en tu navegador.

## Despliegue en GitHub Pages

1. Sube el repositorio a GitHub con el nombre `typeset-atlas`.
2. Entra en **Settings → Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch**, elige la rama `main` y la carpeta `/ (root)`, y guarda.
4. El sitio quedará publicado en `https://diegol117.github.io/typeset-atlas/`.

## Instalación como app del navegador (PWA)

- **Escritorio (Chrome / Edge / Brave):** Abre el sitio publicado y pulsa el icono de **Instalar** en la barra de direcciones.
- **Móvil (Android / iOS):** Abre el sitio en Chrome o Safari y selecciona **Añadir a la pantalla de inicio**.

## Autor

**Diego Linares** — [Sitio web](https://diegol117.github.io/) · [GitHub](https://github.com/diegol117) · [LinkedIn](https://www.linkedin.com/in/diegolinares117/)

## Licencia

Licencia MIT. Consulta [LICENSE](./LICENSE) para más detalles.
