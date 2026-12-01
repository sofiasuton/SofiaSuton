/* Áreas (para filtros y categoría), qué hice (línea debajo del título), año y notas.
   Para cambiar el año de un proyecto: year:"2025". Si queda vacío, no se muestra. */
const AREAS = {
  es: { branding: "Branding", web: "Web & UI", redes: "Redes", packaging: "Packaging", editorial: "Editorial", publicidad: "Publicidad", "3d": "3D" },
  en: { branding: "Branding", web: "Web & UI", redes: "Social media", packaging: "Packaging", editorial: "Editorial", publicidad: "Advertising", "3d": "3D" },
  he: { branding: "מיתוג", web: "אתרים וממשק", redes: "רשתות חברתיות", packaging: "אריזות", editorial: "עריכה", publicidad: "פרסום", "3d": "תלת־ממד" }
};
const AREA_ORDER = ["branding", "web", "redes", "packaging", "editorial", "publicidad", "3d"];
const DESTACADOS = ["sueter7", "orCortinas", "barracas"]; // casos grandes arriba en Proyectos (sumar "narom" cuando esté listo)
const BRANDS_NOTE = ["Ejercicio académico, sin relación con las marcas mencionadas.", "Academic exercise, not affiliated with the brands shown.", "תרגיל אקדמי, ללא קשר למותגים המוצגים."];
const META = {
  safa:          { areas: ["web"], hice: ["UX/UI y desarrollo de la app", "UX/UI and app build", "UX/UI ופיתוח האפליקציה"] },
  conceptosPublicidad: { areas: ["publicidad"], hice: ["5 piezas de campaña gráfica", "5 print campaign pieces", "5 עבודות קמפיין"], nota: BRANDS_NOTE },
  cocaCola:      { areas: ["publicidad"], nota: BRANDS_NOTE },
  nike:          { areas: ["publicidad"], nota: BRANDS_NOTE },
  squidGame:     { areas: ["publicidad"], nota: BRANDS_NOTE },
  planetB:       { areas: ["publicidad"] },
  greysAnatomy:  { areas: ["publicidad"], nota: BRANDS_NOTE },
  standUp:       { areas: ["publicidad", "redes"], hice: ["Flyers para story y feed", "Story and feed flyers", "פליירים לסטורי ולפיד"] },
  sueter7:       { areas: ["branding", "web", "publicidad"], year: "2026", hice: ["Identidad, manual, web y campaña", "Identity, guidelines, web and campaign", "זהות, ספר מותג, אתר וקמפיין"] },
  open25:        { areas: ["branding", "web"], hice: ["Identidad + design system", "Identity + design system", "זהות + מערכת עיצוב"] },
  vorka:         { areas: ["branding"], hice: ["Identidad visual + aplicaciones", "Visual identity + applications", "זהות חזותית + יישומים"] },
  lumina:        { areas: ["branding", "packaging"], hice: ["Identidad + packaging", "Identity + packaging", "זהות + אריזות"] },
  damePizza:     { areas: ["branding", "packaging"], hice: ["Identidad + packaging", "Identity + packaging", "זהות + אריזות"] },
  narom:         { areas: ["branding", "packaging"], hice: ["Identidad + packaging", "Identity + packaging", "זהות + אריזות"] },
  cafeteria:     { areas: ["web", "branding"], hice: ["App de pedidos + design system", "Ordering app + design system", "אפליקציית הזמנות + מערכת עיצוב"] },
  mindy:         { areas: ["branding"], hice: ["Identidad + presentación de marca", "Identity + brand presentation", "זהות + מצגת מותג"] },
  barracas:      { areas: ["branding"], hice: ["Identidad + manual de marca", "Identity + brand guidelines", "זהות + ספר מותג"] },
  cruda:         { areas: ["branding", "packaging"], hice: ["Identidad + aplicaciones", "Identity + applications", "זהות + יישומים"] },
  sofiacampos:   { areas: ["branding"], hice: ["Identidad + merchandising", "Identity + merchandise", "זהות + מרצ׳נדייז"] },
  infografia:    { areas: ["editorial"], hice: ["Infografía", "Infographic", "אינפוגרפיקה"] },
  otHayim:       { areas: ["editorial"], hice: ["Pieza editorial solidaria", "Editorial piece for a nonprofit", "עבודה עריכתית לעמותה"] },
  revista:       { areas: ["editorial"], hice: ["Diseño de revista completa", "Full magazine design", "עיצוב מגזין מלא"] },
  catalogos:     { areas: ["editorial"], hice: ["3 catálogos de producto", "3 product catalogs", "3 קטלוגים"] },
  studioSweatersCatalog: { areas: ["editorial"] }, zapatosCatalog: { areas: ["editorial"] }, cosmeticaCatalog: { areas: ["editorial"] },
  redesContenido:{ areas: ["redes"], hice: ["4 carruseles educativos", "4 educational carousels", "4 קרוסלות תוכן"] },
  elementosGraficos: { areas: ["redes"] }, graphicDesignTrends: { areas: ["redes"] }, modasActuales: { areas: ["redes"] }, habilidades: { areas: ["redes"] },
  orCortinas:    { areas: ["branding", "redes"], year: "2026", hice: ["Identidad + redes sociales", "Identity + social media", "זהות + רשתות חברתיות"] },
  orCortinas3D:  { areas: ["3d"], hice: ["Modelado y animación en Blender", "Blender modeling and animation", "מידול ואנימציה בבלנדר"] },
  neshama:       { areas: ["redes"], hice: ["Contenido y gestión de Instagram", "Instagram content and management", "תוכן וניהול אינסטגרם"] }
};
PROJECTS.forEach(p => Object.assign(p, META[p.id] || { areas: [] }));
