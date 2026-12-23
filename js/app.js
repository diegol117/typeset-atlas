const STORAGE_KEYS = {
  theme: "atlas-parrafos-theme-v1",
  checklist: "atlas-parrafos-checklist-v1",
  lang: "atlas-parrafos-lang-v1",
};

const TRANSLATIONS = {
  en: {
    brand: "Typeset Atlas",
    navCriteria: "Criteria",
    navCompare: "Before/After",
    navChecklist: "Checklist",
    navEquiv: "LaTeX/Typst",
    navIndex: "Index (12)",
    idx01: "01 · Widows",
    idx02: "02 · Orphans",
    idx03: "03 · Short lines (runts)",
    idx04: "04 · Rivers",
    idx05: "05 · Stacked hyphens",
    idx06: "06 · First-line indent",
    idx07: "07 · Headings & floats",
    idx08: "08 · LaTeX / Typst",
    idx09: "09 · Microspacing",
    idx10: "10 · Rhythm (glue)",
    idx11: "11 · Print (gutter/bleed)",
    idx12: "12 · Final review",
    themePaper: "Editorial paper",
    themeDark: "Dark mode",
    heroEyebrow: "Editorial microtypography · Books & theses",
    heroTitle: "The invisible architecture of the <em>paragraph</em>.",
    heroCopy: "A modern, practical guide to <em>widows</em>, <em>orphans</em>, <em>runts</em>, <em>rivers</em>, indentation, pagination rules, <em>glue</em>, <em>gutter</em>, <em>bleed</em>, and editorial sign-off for academic manuscripts and printed editions.",
    metric1: "Key criteria",
    metric2: "Editorial focus",
    metric3: "Technical control",
    tabAll: "All",
    tabBreaks: "Breaks & cuts",
    tabRhythm: "Rhythm & color",
    tabStructure: "Structure",
    tabCode: "Automation",
    tabPrint: "Print & close",
    searchPlaceholder: "Search criterion, symptom, or fix...",
    catSaltos: "Breaks & cuts",
    catRitmo: "Rhythm & color",
    catEstructura: "Structure",
    catCodigo: "Automation",
    catImpresion: "Print & close",
    specimenLabel: "Visual specimen",
    metaImpact: "In theses & books",
    metaFix: "How to fix",
    c1Title: "Widows (<em>widows</em>)",
    c1Desc: "The last line of a paragraph isolated at the top of the next page or column.",
    c1Impact: "Breaks visual continuity across facing pages.",
    c1Fix: "Adjust leading/tracking or raise <code>\\widowpenalty</code>.",
    c2Title: "Orphans (<em>orphans</em>)",
    c2Desc: "The first line of a paragraph stranded at the bottom of a page or column.",
    c2Impact: "Weakens the visual anchor of the paragraph opening.",
    c2Fix: "Set <code>\\clubpenalty</code> in LaTeX or <code>orphans</code> in CSS/Typst.",
    c3Title: "Short final lines (<em>runts</em>)",
    c3Desc: "A paragraph ending with a single short word or syllable left alone.",
    c3Impact: "Creates unwanted gaps in texts with generous leading.",
    c3Fix: "Trim 1–2 words or use <code>looseness</code> carefully.",
    c4Title: "Rivers of white space (<em>rivers</em>)",
    c4Desc: "Chains of word spaces aligned diagonally or vertically in justified text.",
    c4Impact: "Common in narrow columns or wide typefaces.",
    c4Fix: "Enable <code>microtype</code>, tune measure, and check hyphenation.",
    c5Title: "Stacked hyphens",
    c5Desc: "Two or more consecutive hyphenated line endings in a row.",
    c5Impact: "Frequent with compound words and technical appendices.",
    c5Fix: "Raise <code>\\doublehyphendemerits</code> and add <code>\\hyphenation</code> exceptions.",
    c6Title: "First-line indent & transition",
    c6Desc: "Balance between first-line indentation and vertical paragraph spacing.",
    c6Impact: "Avoid combining large indent with large gap; first paragraph after a heading is usually flush left.",
    c6Fix: "Keep one consistent paragraph separation marker across the entire book.",
    c7Title: "Headings, citations & captions",
    c7Desc: "Subheadings, tables, and figure captions separated from their anchor across pages.",
    c7Impact: "A heading at the bottom without its paragraph hurts more than a <em>widow</em>.",
    c7Fix: "Use <code>needspace</code>, <code>longtable</code>/<code>tabularray</code>, and <code>break-after: avoid</code>.",
    c8Title: "Programmatic control in LaTeX & Typst",
    c8Desc: "Baseline rules to reduce defects before the final visual pass.",
    c8Rule: "Golden rule",
    c8RuleText: "Do not freeze manual tweaks until citations and figures are final.",
    c8Alt: "Typst / CSS Print",
    c8AltText: "Combine <code>orphans</code>, <code>widows</code>, and spread-by-spread review.",
    c9Title: "Microspacing & punctuation",
    c9Desc: "Fine orthotypographic details that prevent awkward line breaks.",
    c9Key: "Key checks",
    c9KeyText: "No double spaces or space before <code>?</code>, <code>!</code>, or closing quotes; consistent dashes (— / –) and quotation marks.",
    c9Ref: "References",
    c9RefText: "Bind <code>Fig. 1</code> or <code>p. 24</code> with <code>~</code> in LaTeX or <code>NBSP</code> in HTML/CSS.",
    c10Title: "Vertical rhythm & page balance",
    c10Desc: "Consistent typographic color across text blocks, equations, and endings.",
    c10Glue: "Elastic space (<em>glue</em>)",
    c10GlueText: "Let spacing between blocks flex before altering body leading.",
    c10Eq: "Display equations",
    c10EqText: "Check punctuation and keep each equation paired with its lead-in sentence.",
    c11Title: "Print, binding & spreads",
    c11Desc: "Physical constraints of the spine, guillotine, and imposition.",
    c11Gutter: "Gutter & parity",
    c11GutterText: "Compensate the spine with <em>gutter</em>; start chapters on recto pages with clean folios.",
    c11Bleed: "Trim & bleed",
    c11BleedText: "Provide <em>bleed</em> and safe zones for full-page backgrounds and figures.",
    c12Title: "Readability, notes & freeze",
    c12Desc: "Comfortable reading measure, footnote consistency, and editing order.",
    c12Width: "Measure & contrast",
    c12WidthText: "Aim for 60–80 characters per line and crisp contrast in tables.",
    c12Notes: "Notes & lock",
    c12NotesText: "Freeze <em>widows</em>, <em>orphans</em>, and <code>looseness</code> after locking citations.",
    copyBtn: "Copy",
    copiedBtn: "Copied",
    equivEyebrow: "Quick reference",
    equivTitle: "Equivalents: LaTeX, Typst & CSS Paged Media",
    thCriterion: "Criterion",
    rowWidows: "Widows (<em>widows</em>)",
    rowOrphans: "Orphans (<em>orphans</em>)",
    rowHyphens: "Stacked hyphens",
    rowGlue: "Expansion / <em>glue</em>",
    compEyebrow: "Practical examples · Thesis spreads",
    compTitle: "Before and after applying the criteria",
    compSub: "Two simulated spreads: Example 1 covers pagination & microspacing; Example 2 covers stacked hyphens, rivers, detached headings, dashes, and indentation.",
    modeBoth: "Side by side",
    modeBefore: "Before only",
    modeAfter: "After only",
    toggleMarks: "Highlight issues",
    ex1Heading: "Example 1 · Widows, orphans, runts & microspacing",
    ex1Pill: "Criteria 01, 02, 03, 09",
    ex1H: "2.4 Method stability",
    ex1BeforeP1: "In convergence tests, dispersion grows when the time step exceeds <mark class=\"mark-bad\">10</mark> <mark class=\"mark-bad\">mm</mark> in the initial sample <mark class=\"mark-bad\">?</mark>",
    ex1BeforeP2: "To prevent numerical coupling oscillations, the mesh was adjusted.",
    ex1Orphan: "However, experimental validation in",
    ex1BeforeP3: "<mark class=\"mark-bad\">nonlinear subdomains requires an</mark> additional review of boundary conditions.",
    ex1BeforeP4: "The results in <mark class=\"mark-bad\">Fig.</mark> <mark class=\"mark-bad\">1</mark> confirm the <mark class=\"mark-bad\">\"stable\"</mark> range.",
    ex1Runt: "yes.",
    ex1AuditBad1: "<strong>Orphan &amp; widow:</strong> the paragraph splits into one stranded line at each end.",
    ex1AuditBad2: "<strong>Punctuation &amp; units:</strong> space before <code>?</code>, breakable <code>10 mm</code>, straight quotes, and runt ending.",
    ex1AfterP1: "In convergence tests, dispersion grows when the time step exceeds <mark class=\"mark-good\">10&nbsp;mm</mark> in the initial sample<mark class=\"mark-good\">.</mark>",
    ex1AfterP2: "To prevent numerical coupling oscillations, the mesh was adjusted uniformly.",
    ex1AfterP3: "As shown in <mark class=\"mark-good\">Fig.&nbsp;1</mark>, the <mark class=\"mark-good\">“stable”</mark> regime remains consistent.",
    ex1AfterP4: "However, experimental validation in nonlinear subdomains requires an additional review.",
    ex1AfterP5: "The protocol on <mark class=\"mark-good\">p.&nbsp;24</mark> summarizes the parameters recommended for replication.",
    ex1AuditGood1: "<strong>Clean breaks:</strong> the paragraph opens intact on p. 43 with no <em>widows</em> or <em>orphans</em>.",
    ex1AuditGood2: "<strong>Microtypography:</strong> <code>10&nbsp;mm</code>, <code>Fig.&nbsp;1</code>, and <code>p.&nbsp;24</code> bound with <code>NBSP</code>; proper quotes.",
    ex2Heading: "Example 2 · Stacked hyphens, rivers, detached heading & indentation",
    ex2Pill: "Criteria 04, 05, 06, 07, 10",
    ex2H: "3.1 Final discussion",
    ex2BeforeP1: "The <mark class=\"mark-bad\">&nbsp;&nbsp;double-spaced</mark> calibration <mark class=\"mark-bad\">-</mark> used across narrow columns <mark class=\"mark-bad\">-</mark> creates visible white rivers inside the block.",
    ex2HStack1: "parameteri<mark class=\"mark-bad\">-</mark>",
    ex2HStack2: "zation&nbsp;con<mark class=\"mark-bad\">-</mark>",
    ex2HStack3: "trolling&nbsp;ex<mark class=\"mark-bad\">-</mark>",
    ex2HStack4: "periments.",
    ex2BeforeP2: "<mark class=\"mark-bad\">Indented opening</mark> separated from its heading, followed by an oversized vertical gap.",
    ex2BeforeP3: "<mark class=\"mark-bad\">Indent + large gap</mark> doubles the paragraph signal and breaks vertical rhythm.",
    ex2AuditBad1: "<strong>Stacked hyphens &amp; rivers:</strong> three consecutive hyphens and wide gaps from poor justification.",
    ex2AuditBad2: "<strong>Structure &amp; dashes:</strong> heading stranded on p. 68, wrong hyphen <code>-</code> for em-dash, and indent + large gap.",
    ex2AfterP1: "The <mark class=\"mark-good\">single-spaced</mark> calibration <mark class=\"mark-good\">—</mark>used across balanced columns<mark class=\"mark-good\">—</mark> keeps even typographic color throughout the block.",
    ex2AfterP2: "Proper hyphenation limits prevent stacked line endings and preserve comfortable reading flow across technical terms.",
    ex2AfterP3: "<mark class=\"mark-good\">Flush-left opening</mark> anchored directly beneath its heading for clear visual entry.",
    ex2AfterP4: "<mark class=\"mark-good\">Single marker:</mark> consistent first-line indent with no excessive gap between paragraphs.",
    ex2AuditGood1: "<strong>Even color:</strong> no stacked hyphens, no double spaces, and no white rivers.",
    ex2AuditGood2: "<strong>Anchored structure:</strong> heading moves with its paragraph to p. 69; proper em-dashes (<code>—</code>) and consistent indent.",
    badgeBad: "Before · Uncorrected",
    badgeGood: "After · Corrected",
    tagOrphan: "Orphan at bottom",
    tagDetached: "Detached heading",
    checkTitle: "Sign-off checklist before exporting the final PDF",
    ck1Title: "1. Facing spreads",
    ck1Desc: "Chapters on recto pages, <em>gutter</em> compensated, and clean folios.",
    ck2Title: "2. Tables, notes & floats",
    ck2Desc: "Repeated headers, anchored captions, and consistent notes.",
    ck3Title: "3. Equations, units & URLs",
    ck3Desc: "No overflows, <code>NBSP</code> on units, and clean line breaks.",
    ck4Title: "4. Final pass",
    ck4Desc: "No <em>widows</em>, <em>orphans</em>, or <em>runts</em> after locking citations.",
    footerCopy: "Typeset Atlas · Books & Theses",
  },
  es: {
    brand: "Atlas de Párrafos",
    navCriteria: "Criterios",
    navCompare: "Antes/Después",
    navChecklist: "Checklist",
    navEquiv: "LaTeX/Typst",
    navIndex: "Índice (12)",
    idx01: "01 · Viudas (widows)",
    idx02: "02 · Huérfanas (orphans)",
    idx03: "03 · Líneas cortas (runts)",
    idx04: "04 · Ríos (rivers)",
    idx05: "05 · Guiones apilados",
    idx06: "06 · Sangría inicial",
    idx07: "07 · Títulos y flotantes",
    idx08: "08 · LaTeX / Typst",
    idx09: "09 · Microespaciado",
    idx10: "10 · Ritmo (glue)",
    idx11: "11 · Impresión (gutter/bleed)",
    idx12: "12 · Revisión final",
    themePaper: "Papel editorial",
    themeDark: "Modo oscuro",
    heroEyebrow: "Microtipografía editorial · Libros y tesis",
    heroTitle: "La arquitectura invisible del <em>párrafo</em>.",
    heroCopy: "Guía moderna y práctica sobre <em>widows</em>, <em>orphans</em>, <em>runts</em>, <em>rivers</em>, sangrías, reglas de paginación, <em>glue</em>, <em>gutter</em>, <em>bleed</em> y cierre editorial para manuscritos académicos y ediciones impresas.",
    metric1: "Criterios clave",
    metric2: "Enfoque editorial",
    metric3: "Control técnico",
    tabAll: "Todos",
    tabBreaks: "Saltos y cortes",
    tabRhythm: "Ritmo y color",
    tabStructure: "Estructura",
    tabCode: "Automatización",
    tabPrint: "Impresión y cierre",
    searchPlaceholder: "Buscar criterio, síntoma o solución...",
    catSaltos: "Saltos y cortes",
    catRitmo: "Ritmo y color",
    catEstructura: "Estructura",
    catCodigo: "Automatización",
    catImpresion: "Impresión y cierre",
    specimenLabel: "Muestra visual",
    metaImpact: "En tesis y libros",
    metaFix: "Cómo resolverlo",
    c1Title: "Líneas viudas (<em>widows</em>)",
    c1Desc: "Última línea de un párrafo aislada en la parte superior de la página o columna siguiente.",
    c1Impact: "Rompe la continuidad entre páginas enfrentadas.",
    c1Fix: "Ajusta interlineado/tracking o sube <code>\\widowpenalty</code>.",
    c2Title: "Líneas huérfanas (<em>orphans</em>)",
    c2Desc: "Primera línea de un párrafo que arranca al final de una página o columna.",
    c2Impact: "Debilita el anclaje visual del inicio del párrafo.",
    c2Fix: "Controla <code>\\clubpenalty</code> en LaTeX o <code>orphans</code> en CSS/Typst.",
    c3Title: "Líneas cortas finales (<em>runts</em>)",
    c3Desc: "Remate de párrafo con una sola palabra o sílaba suelta.",
    c3Impact: "Añade «aire» innecesario en textos con interlineado amplio.",
    c3Fix: "Recorta 1–2 palabras o evalúa <code>looseness</code> en el cierre.",
    c4Title: "Ríos de blanco (<em>rivers</em>)",
    c4Desc: "Cadenas de espacios alineadas en diagonal o vertical dentro de un bloque justificado.",
    c4Impact: "Frecuentes en columnas estrechas o fuentes anchas.",
    c4Fix: "Activa <code>microtype</code>, revisa el ancho de línea y la partición silábica.",
    c5Title: "Guiones apilados",
    c5Desc: "Dos o más cortes silábicos consecutivos al final de líneas seguidas.",
    c5Impact: "Común en español con términos compuestos y anexos técnicos.",
    c5Fix: "Sube <code>\\doublehyphendemerits</code> y añade excepciones con <code>\\hyphenation</code>.",
    c6Title: "Sangría inicial y transición",
    c6Desc: "Equilibrio entre sangría de primera línea y espaciado vertical.",
    c6Impact: "Evita combinar sangría y espacio grande; el primer párrafo tras título suele ir sin sangría.",
    c6Fix: "Mantén un único marcador de separación coherente en toda la obra.",
    c7Title: "Encabezados, citas y pies anclados",
    c7Desc: "Subtítulos, tablas y pies de figura que pierden su ancla al cambiar de página.",
    c7Impact: "Un título al pie sin su párrafo penaliza más que una <em>widow</em>.",
    c7Fix: "Usa <code>needspace</code>, <code>longtable</code>/<code>tabularray</code> y <code>break-after: avoid</code>.",
    c8Title: "Control programático en LaTeX y Typst",
    c8Desc: "Ajustes base para reducir defectos antes de la inspección visual final.",
    c8Rule: "Regla de oro",
    c8RuleText: "No congeles ajustes manuales hasta cerrar citas y figuras.",
    c8Alt: "Typst / CSS Print",
    c8AltText: "Combina <code>orphans</code>, <code>widows</code> y revisión de pliegos.",
    c9Title: "Microespaciado y puntuación",
    c9Desc: "Detalles finos de ortotipografía que evitan cortes incómodos.",
    c9Key: "Consideraciones clave",
    c9KeyText: "Sin dobles espacios ni espacio antes de <code>?</code>, <code>!</code> o <code>»</code>; rayas (— / –) y comillas «» coherentes.",
    c9Ref: "Referencias",
    c9RefText: "Une <code>Fig. 1</code> o <code>p. 24</code> con <code>~</code> en LaTeX o <code>NBSP</code> en HTML/CSS.",
    c10Title: "Ritmo vertical y equilibrio de página",
    c10Desc: "Coherencia del color tipográfico entre bloques, ecuaciones y cierres.",
    c10Glue: "Colas y espacios (<em>glue</em>)",
    c10GlueText: "Deja que cedan los espacios entre bloques antes que el interlineado.",
    c10Eq: "Ecuaciones en bloque",
    c10EqText: "Cuida la puntuación y evita aislar la ecuación de su frase introductoria.",
    c11Title: "Impresión, encuadernación y pliegos",
    c11Desc: "Restricciones físicas del lomo, la guillotina y la imposición.",
    c11Gutter: "Medianil y paridad",
    c11GutterText: "Compensa el lomo con <em>gutter</em>; capítulos en impar y folios limpios.",
    c11Bleed: "Sangrado al corte",
    c11BleedText: "Prevé demasía (<em>bleed</em>) y zonas seguras en fondos y figuras.",
    c12Title: "Legibilidad, notas y congelado",
    c12Desc: "Criterios de lectura cómoda, coherencia de notas y orden de edición.",
    c12Width: "Ancho y contraste",
    c12WidthText: "Mantén 60–80 caracteres por línea y contraste suficiente en tablas.",
    c12Notes: "Notas y control",
    c12NotesText: "Congela <em>widows</em>, <em>orphans</em> y <code>looseness</code> tras cerrar citas.",
    copyBtn: "Copiar",
    copiedBtn: "Copiado",
    equivEyebrow: "Referencia rápida",
    equivTitle: "Equivalencias: LaTeX, Typst y CSS Paged Media",
    thCriterion: "Criterio",
    rowWidows: "Viudas (<em>widows</em>)",
    rowOrphans: "Huérfanas (<em>orphans</em>)",
    rowHyphens: "Guiones apilados",
    rowGlue: "Expansión / <em>glue</em>",
    compEyebrow: "Ejemplos prácticos · Pliegos de tesis",
    compTitle: "Antes y después de aplicar los criterios",
    compSub: "Dos pliegos simulados: el Ejemplo 1 cubre paginación y microespaciado; el Ejemplo 2 cubre guiones apilados, ríos, títulos sueltos, rayas y sangrías.",
    modeBoth: "Lado a lado",
    modeBefore: "Solo antes",
    modeAfter: "Solo después",
    toggleMarks: "Resaltar fallos",
    ex1Heading: "Ejemplo 1 · Viudas, huérfanas, runts y microespaciado",
    ex1Pill: "Criterios 01, 02, 03, 09",
    ex1H: "2.4 Estabilidad del método",
    ex1BeforeP1: "En los ensayos de convergencia se observó que la dispersión crece cuando el paso temporal supera los <mark class=\"mark-bad\">10</mark> <mark class=\"mark-bad\">mm</mark> en la muestra inicial <mark class=\"mark-bad\">?</mark>",
    ex1BeforeP2: "Para evitar oscilaciones en el acoplamiento numérico se ajustó el mallado.",
    ex1Orphan: "Sin embargo, la validación experimental en",
    ex1BeforeP3: "<mark class=\"mark-bad\">subdominios no lineales exige una</mark> revisión adicional de las condiciones de frontera.",
    ex1BeforeP4: "Los resultados de <mark class=\"mark-bad\">Fig.</mark> <mark class=\"mark-bad\">1</mark> confirman el rango <mark class=\"mark-bad\">\"estable\"</mark>.",
    ex1Runt: "sí.",
    ex1AuditBad1: "<strong>Huérfana y viuda:</strong> el párrafo se parte en una línea en cada extremo.",
    ex1AuditBad2: "<strong>Puntuación y unidades:</strong> espacio antes de <code>?</code>, <code>10 mm</code> separable, comillas rectas y <em>runt</em> final.",
    ex1AfterP1: "En los ensayos de convergencia se observó que la dispersión crece cuando el paso temporal supera los <mark class=\"mark-good\">10&nbsp;mm</mark> en la muestra inicial<mark class=\"mark-good\">.</mark>",
    ex1AfterP2: "Para evitar oscilaciones en el acoplamiento numérico se ajustó el mallado de forma uniforme.",
    ex1AfterP3: "Como muestra <mark class=\"mark-good\">Fig.&nbsp;1</mark>, el régimen <mark class=\"mark-good\">«estable»</mark> se mantiene sin variaciones abruptas.",
    ex1AfterP4: "Sin embargo, la validación experimental en subdominios no lineales exige una revisión adicional.",
    ex1AfterP5: "El protocolo de la <mark class=\"mark-good\">p.&nbsp;24</mark> resume los parámetros recomendados para replicar el ensayo.",
    ex1AuditGood1: "<strong>Saltos limpios:</strong> el párrafo abre completo en p. 43 sin <em>widows</em> ni <em>orphans</em>.",
    ex1AuditGood2: "<strong>Microtipografía:</strong> <code>10&nbsp;mm</code>, <code>Fig.&nbsp;1</code> y <code>p.&nbsp;24</code> unidos; comillas <code>«»</code>.",
    ex2Heading: "Ejemplo 2 · Guiones apilados, ríos, título suelto y sangría",
    ex2Pill: "Criterios 04, 05, 06, 07, 10",
    ex2H: "3.1 Discusión final",
    ex2BeforeP1: "La calibración <mark class=\"mark-bad\">&nbsp;&nbsp;a doble espacio</mark> <mark class=\"mark-bad\">-</mark> en columnas estrechas <mark class=\"mark-bad\">-</mark> genera ríos blancos visibles dentro del bloque.",
    ex2HStack1: "parametri<mark class=\"mark-bad\">-</mark>",
    ex2HStack2: "zación&nbsp;con<mark class=\"mark-bad\">-</mark>",
    ex2HStack3: "trolando&nbsp;ex<mark class=\"mark-bad\">-</mark>",
    ex2HStack4: "perimentos.",
    ex2BeforeP2: "<mark class=\"mark-bad\">Apertura con sangría</mark> separada de su título, seguida de un salto vertical excesivo.",
    ex2BeforeP3: "<mark class=\"mark-bad\">Sangría + hueco grande</mark> duplica la señal de párrafo y rompe el ritmo vertical.",
    ex2AuditBad1: "<strong>Guiones apilados y ríos:</strong> tres cortes consecutivos y espacios amplios por mala justificación.",
    ex2AuditBad2: "<strong>Estructura y rayas:</strong> título aislado en p. 68, guion <code>-</code> en lugar de raya y sangría + hueco grande.",
    ex2AfterP1: "La calibración <mark class=\"mark-good\">a espacio simple</mark> <mark class=\"mark-good\">—</mark>en columnas equilibradas<mark class=\"mark-good\">—</mark> mantiene un color tipográfico uniforme en todo el bloque.",
    ex2AfterP2: "Los límites de partición evitan guiones apilados y conservan una lectura cómoda en términos técnicos.",
    ex2AfterP3: "<mark class=\"mark-good\">Inicio sin sangría</mark> anclado bajo su encabezado para una entrada visual limpia.",
    ex2AfterP4: "<mark class=\"mark-good\">Marcador único:</mark> sangría coherente de primera línea sin exceso de espacio entre párrafos.",
    ex2AuditGood1: "<strong>Color uniforme:</strong> sin guiones apilados, sin dobles espacios ni ríos blancos.",
    ex2AuditGood2: "<strong>Estructura anclada:</strong> el título pasa con su párrafo a p. 69; rayas (<code>—</code>) y sangría coherentes.",
    badgeBad: "Antes · Sin corregir",
    badgeGood: "Después · Corregido",
    tagOrphan: "Huérfana al pie",
    tagDetached: "Título separado",
    checkTitle: "Lista de cierre antes de exportar el PDF final",
    ck1Title: "1. Pliegos enfrentados",
    ck1Desc: "Capítulos en impar, <em>gutter</em> compensado y folios limpios.",
    ck2Title: "2. Tablas, notas y flotantes",
    ck2Desc: "Cabeceras repetidas, pies anclados y notas coherentes.",
    ck3Title: "3. Ecuaciones, unidades y URLs",
    ck3Desc: "Sin desbordes, <code>NBSP</code> en unidades y cortes limpios.",
    ck4Title: "4. Última pasada",
    ck4Desc: "Sin <em>widows</em>, <em>orphans</em> ni <em>runts</em> tras cerrar citas.",
    footerCopy: "Atlas de Párrafos · Edición y Tesis",
  },
};

const liveStatus = document.getElementById("liveStatus");
const announce = (msg) => {
  if (liveStatus) liveStatus.textContent = msg;
};

// 1. Language toggle (default: English 'en')
const langEnBtn = document.getElementById("langEn");
const langEsBtn = document.getElementById("langEs");

function applyLanguage(lang, persist = false) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (dict[key]) el.innerHTML = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key]) el.setAttribute("placeholder", dict[key]);
  });

  langEnBtn?.classList.toggle("active", lang === "en");
  langEsBtn?.classList.toggle("active", lang === "es");
  langEnBtn?.setAttribute("aria-pressed", String(lang === "en"));
  langEsBtn?.setAttribute("aria-pressed", String(lang === "es"));

  const isPaper = document.documentElement.dataset.theme === "paper";
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.textContent = isPaper ? dict.themeDark : dict.themePaper;
  }

  if (persist) {
    try { localStorage.setItem(STORAGE_KEYS.lang, lang); } catch (_) {}
  }
}

const savedLang = (() => {
  try { return localStorage.getItem(STORAGE_KEYS.lang); } catch (_) { return null; }
})();
applyLanguage(savedLang === "es" ? "es" : "en", false);

langEnBtn?.addEventListener("click", () => {
  applyLanguage("en", true);
  announce("Language switched to English");
});
langEsBtn?.addEventListener("click", () => {
  applyLanguage("es", true);
  announce("Idioma cambiado a Español");
});

// 2. Smooth scroll WITHOUT adding #hash to URL
document.querySelectorAll("[data-scroll-target]").forEach((link) => {
  link.addEventListener("click", (e) => {
    const targetId = link.dataset.scrollTarget;
    const target = targetId ? document.getElementById(targetId) : null;
    if (!target) return;

    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });

    // Close index menu if open
    const indexMenu = document.querySelector(".index-menu");
    if (indexMenu) indexMenu.open = false;

    // Ensure URL stays clean without #
    if (window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  });
});

// 3. Theme toggle (Dark / Editorial paper)
const themeToggle = document.getElementById("themeToggle");
const mediaQuery = window.matchMedia("(prefers-color-scheme: light)");

function applyTheme(theme, persist = false) {
  document.documentElement.dataset.theme = theme;
  const isPaper = theme === "paper";
  const lang = document.documentElement.lang === "es" ? "es" : "en";
  const dict = TRANSLATIONS[lang];
  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(isPaper));
    themeToggle.textContent = isPaper ? dict.themeDark : dict.themePaper;
  }
  const metaTheme = document.getElementById("metaThemeColor");
  if (metaTheme) {
    metaTheme.setAttribute("content", isPaper ? "#f6f2e9" : "#090b10");
  }
  if (persist) {
    try { localStorage.setItem(STORAGE_KEYS.theme, theme); } catch (_) {}
  }
}

const savedTheme = (() => {
  try { return localStorage.getItem(STORAGE_KEYS.theme); } catch (_) { return null; }
})();
applyTheme(savedTheme || (mediaQuery.matches ? "paper" : "dark"), false);

themeToggle?.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "paper" ? "dark" : "paper";
  applyTheme(next, true);
});

// 4. Copy buttons
document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const target = document.getElementById(btn.dataset.copyTarget || "");
    const text = target?.textContent?.trim();
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }

    const lang = document.documentElement.lang === "es" ? "es" : "en";
    const prev = TRANSLATIONS[lang].copyBtn;
    btn.textContent = TRANSLATIONS[lang].copiedBtn;
    setTimeout(() => { btn.textContent = prev; }, 1600);
  });
});

// 5. Persistent checklist
const checkboxes = document.querySelectorAll('input[type="checkbox"][data-check-id]');
let checkState = {};
try {
  checkState = JSON.parse(localStorage.getItem(STORAGE_KEYS.checklist) || "{}");
} catch (_) {}

checkboxes.forEach((cb) => {
  const id = cb.dataset.checkId;
  if (id && typeof checkState[id] === "boolean") cb.checked = checkState[id];
  cb.addEventListener("change", () => {
    checkState[id] = cb.checked;
    try { localStorage.setItem(STORAGE_KEYS.checklist, JSON.stringify(checkState)); } catch (_) {}
  });
});

// 6. Criteria filter & search
const tabs = document.querySelectorAll(".tab");
const cards = document.querySelectorAll(".card");
const searchInput = document.getElementById("searchInput");

let activeFilter = "all";
let query = "";

function applyFilter() {
  const q = query.trim().toLowerCase();
  cards.forEach((card) => {
    const matchCat = activeFilter === "all" || card.dataset.category === activeFilter;
    const matchText = !q || card.textContent.toLowerCase().includes(q);
    card.classList.toggle("hidden", !(matchCat && matchText));
  });
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    activeFilter = tab.dataset.filter;
    applyFilter();
  });
});

searchInput?.addEventListener("input", (e) => {
  query = e.target.value;
  applyFilter();
});

// 7. Before / After view modes (applies to BOTH examples)
const btnBoth = document.getElementById("btnBoth");
const btnBefore = document.getElementById("btnBefore");
const btnAfter = document.getElementById("btnAfter");
const btnMarks = document.getElementById("btnMarks");
const compareGrids = document.querySelectorAll(".compare-grid");
const beforeSheets = document.querySelectorAll(".sheet-before");
const afterSheets = document.querySelectorAll(".sheet-after");

function setMode(mode) {
  [btnBoth, btnBefore, btnAfter].forEach((b) => b?.classList.remove("active"));
  compareGrids.forEach((g) => g.classList.toggle("single-view", mode !== "both"));

  if (mode === "both") {
    btnBoth?.classList.add("active");
    beforeSheets.forEach((s) => s.classList.remove("hidden"));
    afterSheets.forEach((s) => s.classList.remove("hidden"));
  } else if (mode === "before") {
    btnBefore?.classList.add("active");
    beforeSheets.forEach((s) => s.classList.remove("hidden"));
    afterSheets.forEach((s) => s.classList.add("hidden"));
  } else {
    btnAfter?.classList.add("active");
    beforeSheets.forEach((s) => s.classList.add("hidden"));
    afterSheets.forEach((s) => s.classList.remove("hidden"));
  }
}

btnBoth?.addEventListener("click", () => setMode("both"));
btnBefore?.addEventListener("click", () => setMode("before"));
btnAfter?.addEventListener("click", () => setMode("after"));

btnMarks?.addEventListener("click", () => {
  const pressed = btnMarks.getAttribute("aria-pressed") === "true";
  const next = !pressed;
  btnMarks.setAttribute("aria-pressed", String(next));
  document.body.classList.toggle("no-marks", !next);
});

// 8. Register Service Worker for PWA offline support
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
