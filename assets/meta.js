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
  safa:          { year: "2026", areas: ["web"], hice: ["UX/UI y desarrollo de la app", "UX/UI and app build", "UX/UI ופיתוח האפליקציה"] },
  masTrabajos: { areas: ["branding"] },
  conceptosPublicidad: { year: "2025", areas: ["publicidad"], hice: ["5 piezas de campaña gráfica", "5 print campaign pieces", "5 עבודות קמפיין"], nota: BRANDS_NOTE },
  cocaCola:      { year: "2025", areas: ["publicidad"], nota: BRANDS_NOTE },
  nike:          { year: "2025", areas: ["publicidad"], nota: BRANDS_NOTE },
  squidGame:     { year: "2025", areas: ["publicidad"], nota: BRANDS_NOTE },
  planetB:       { year: "2025", areas: ["publicidad"] },
  greysAnatomy:  { year: "2025", areas: ["publicidad"], nota: BRANDS_NOTE },
  standUp:       { year: "2026", areas: ["publicidad", "redes"], hice: ["Flyers para story y feed", "Story and feed flyers", "פליירים לסטורי ולפיד"] },
  sueter7:       { year: "2026", areas: ["branding", "web", "publicidad"], hice: ["Identidad, manual, web y campaña", "Identity, guidelines, web and campaign", "זהות, ספר מותג, אתר וקמפיין"] },
  open25:        { year: "2024", areas: ["branding", "web"], hice: ["Identidad + design system", "Identity + design system", "זהות + מערכת עיצוב"] },
  vorka:         { year: "2024", areas: ["branding", "redes"], hice: ["Identidad + manual de marca", "Identity + brand guidelines", "זהות + ספר מותג"] },
  lumina:        { year: "2025", areas: ["branding", "packaging"], hice: ["Identidad, manual y packaging", "Identity, guidelines and packaging", "זהות, ספר מותג ואריזות"] },
  damePizza:     { year: "2025", areas: ["branding", "packaging"], hice: ["Identidad, manual de marca y packaging", "Identity, brand guide and packaging", "זהות, ספר מותג ואריזות"] },
  narom:         { year: "2025", areas: ["branding", "packaging"], hice: ["Identidad + packaging", "Identity + packaging", "זהות + אריזות"] },
  cafeteria:     { year: "2025", areas: ["web", "branding"], hice: ["App de pedidos + design system", "Ordering app + design system", "אפליקציית הזמנות + מערכת עיצוב"] },
  mindy:         { year: "2026", areas: ["branding"], hice: ["Identidad + presentación de marca", "Identity + brand presentation", "זהות + מצגת מותג"] },
  barracas:      { year: "2026", areas: ["branding"], hice: ["Identidad + manual de marca", "Identity + brand guidelines", "זהות + ספר מותג"] },
  vamo:          { year: "2026", areas: ["web", "branding"], hice: ["Concepto, UX/UI e identidad", "Concept, UX/UI and identity", "קונספט, UX/UI וזהות"] },
  talcual:       { year: "2026", areas: ["web", "branding", "redes"], hice: ["Concepto, UX/UI e identidad", "Concept, UX/UI and identity", "קונספט, UX/UI וזהות"] },
  cruda:         { year: "2026", areas: ["branding", "packaging", "redes", "editorial"], hice: ["Identidad, redes e impresos", "Identity, social and print", "זהות, רשתות ודפוס"] },
  sofiacampos:   { areas: ["branding"], hice: ["Identidad + merchandising", "Identity + merchandise", "זהות + מרצ׳נדייז"] },
  infografia:    { year: "2025", areas: ["editorial"], hice: ["Infografía", "Infographic", "אינפוגרפיקה"] },
  otHayim:       { year: "2025", areas: ["editorial"], hice: ["Pieza editorial solidaria", "Editorial piece for a nonprofit", "עבודה עריכתית לעמותה"] },
  revista:       { year: "2026", areas: ["editorial"], hice: ["Diseño de revista completa", "Full magazine design", "עיצוב מגזין מלא"] },
  catalogos:     { year: "2025", areas: ["editorial"], hice: ["3 catálogos de producto", "3 product catalogs", "3 קטלוגים"] },
  studioSweatersCatalog: { year: "2025", areas: ["editorial"] }, zapatosCatalog: { year: "2025", areas: ["editorial"] }, cosmeticaCatalog: { year: "2025", areas: ["editorial"] },
  logos:         { areas: ["branding"], hice: ["12 logos e identidades", "12 logos and identities", "12 לוגואים וזהויות"] },
  logoSueter7: { year: "2026", areas: ["branding"] },
  logoBarracas: { year: "2026", areas: ["branding"] },
  logoCruda: { year: "2026", areas: ["branding"] },
  logoLumina: { year: "2025", areas: ["branding"] },
  logoNarom: { year: "2025", areas: ["branding"] },
  logoDamePizza: { year: "2025", areas: ["branding"] },
  logoVorka: { year: "2024", areas: ["branding"] },
  logoSofiaCampos: { areas: ["branding"] },
  logoMindy: { year: "2026", areas: ["branding"] },
  logoSafa: { year: "2026", areas: ["branding"] },
  logoVamo: { year: "2026", areas: ["branding"] },
  logoTalcual: { year: "2026", areas: ["branding"] },
  redesContenido:{ year: "2025", areas: ["redes"], hice: ["4 carruseles educativos", "4 educational carousels", "4 קרוסלות תוכן"] },
  elementosGraficos: { year: "2025", areas: ["redes"] }, graphicDesignTrends: { year: "2025", areas: ["redes"] }, modasActuales: { year: "2025", areas: ["redes"] }, habilidades: { year: "2025", areas: ["redes"] },
  orCortinas:    { year: "2026", areas: ["branding", "redes"], hice: ["Identidad + redes sociales", "Identity + social media", "זהות + רשתות חברתיות"] },
  orCortinas3D:  { year: "2026", areas: ["3d"], hice: ["Modelado y animación en Blender", "Blender modeling and animation", "מידול ואנימציה בבלנדר"] },
  neshama:       { year: "2026", areas: ["redes"], hice: ["Contenido y gestión de Instagram", "Instagram content and management", "תוכן וניהול אינסטגרם"] }
};
PROJECTS.forEach(p => Object.assign(p, META[p.id] || { areas: [] }));
