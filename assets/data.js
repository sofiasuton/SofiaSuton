/* =========================================================
   DATOS DEL PORTFOLIO — editá acá para agregar o cambiar cosas
   ========================================================= */

// Las rutas que empiezan con "img/" o "pdf/" son archivos que están dentro del repo.
// Las demás todavía se cargan desde Base44 (estas dos carpetas):
const IMG = "https://media.base44.com/images/public/69fdf376bdd9b01b29ae43c0/";
const PDF = "https://media.base44.com/files/public/69fdf376bdd9b01b29ae43c0/";

const PHOTO = "img/sofia-recibida.webp";
const WHATSAPP = "https://wa.me/5491123300347";
const EMAIL = "sofiansuton@gmail.com";

// Formulario: creá un formulario gratis en https://formspree.io y pegá acá el ID (ej: "xyzabcd").
// Si queda vacío, el formulario abre WhatsApp con el mensaje armado.
const FORMSPREE_ID = "";
const WEB3FORMS_KEY = ""; // clave de web3forms.com: con esto el formulario manda los mensajes a tu mail

// CV para descargar (PDF dentro de la carpeta pdf/). Si queda vacío, el botón no aparece.
const CV = { es: "pdf/cv-sofia-suton-es.pdf", en: "pdf/cv-sofia-suton-en.pdf", he: "pdf/cv-sofia-suton-he.pdf" };

/* ---------- PROYECTOS ----------
   grupo: Apps | Publicidad | Branding | Editorial | Redes | Otros
   images: galería (la primera es la portada si no hay "cover")
   pdf: opcional, se abre en un visor
   link: opcional, botón "Ir a la página"                       */
const PROJECTS = [
  {id:"safa", hero:"img/safa-mockup.webp", sections:[{"t": {"es": "La app", "en": "The app", "he": "האפליקציה"}, "cols": 3, "imgs": ["img/safa-levels.webp", "img/safa-lessons.webp", "img/safa-rtl.webp"], "d": {"es": "El camino de niveles, las lecciones con quiz y la misma app en español y en hebreo (RTL).", "en": "The level path, lessons with quizzes, and the same app in Spanish and in Hebrew (RTL).", "he": "מסלול השלבים, שיעורים עם חידונים, ואותה אפליקציה בספרדית ובעברית (RTL)."}}, {"t": {"es": "Identidad", "en": "Identity", "he": "זהות"}, "cols": 2, "imgs": ["img/safa-mockup.webp", "img/safa-logo.webp"]}], cover:"img/safa-mockup.webp", tipo:"cliente", title:"SAFA", cat:"App · Hebreo", grupo:"Apps", tools:["Figma","React"], link:"https://safa-app.base44.app/",
   images:["img/safa-mockup.webp","img/safa-levels.webp","img/safa-lessons.webp","img/safa-rtl.webp","img/safa-logo.webp"],
   desc:"Diseño UX/UI de una aplicación móvil para aprender hebreo. 500 niveles organizados en islas, cada una con sus lecciones y quizzes con audio. La app funciona en español y en hebreo, con la interfaz completa de derecha a izquierda (RTL)."},

  {id:"cocaCola", inFolder:true, tipo:"academico", title:"Coca-Cola", cat:"Publicidad", grupo:"Publicidad", tools:["Photoshop","Illustrator"],
   images:["img/cocacola.webp"],
   desc:"Campaña publicitaria para Coca-Cola que fusiona iconografía de la marca con composiciones visuales modernas y alta carga emocional."},

  {id:"nike", inFolder:true, tipo:"academico", title:"Nike", cat:"Publicidad", grupo:"Publicidad", tools:["Photoshop","Illustrator"],
   images:["img/nike-1.webp","img/nike-2.webp"],
   desc:"Piezas de publicidad para Nike inspiradas en la cultura del deporte urbano. Composición dinámica, tipografía bold y fotografía de alto impacto."},

  {id:"squidGame", inFolder:true, tipo:"academico", title:"El Juego del Calamar", cat:"Publicidad", grupo:"Publicidad", tools:["Photoshop","Illustrator"],
   images:["img/juego-del-calamar.webp"],
   desc:"Poster publicitario inspirado en El Juego del Calamar. Composición de alta tensión visual con los elementos iconográficos de la serie."},

  {id:"planetB", inFolder:true, tipo:"academico", title:"No Hay Planeta B", cat:"Publicidad social", grupo:"Publicidad", tools:["Illustrator"],
   images:["img/no-hay-planeta-b.webp"],
   desc:"Campaña de concientización ambiental con ilustración vectorial y mensajes directos sobre el cuidado del planeta. Diseño con impacto social."},

  {id:"standUp", cover:"img/standup-mockup.webp", tipo:"cliente", title:"Stand Up — Asaf Yosef Molcho", cat:"Flyer · Story & Feed", grupo:"Publicidad", tools:["Photoshop","Figma"],
   images:["img/standup-mockup.webp","img/standup-feed.webp","img/standup-story.webp","img/standup-hoy-samoa.webp","img/standup-janucah.webp"],
   desc:"Flyer con las fechas de stand up de noviembre y diciembre 2026, adaptado a dos formatos: post para el feed (4:5) e historia de Instagram (9:16). Tipografía condensada de alto impacto y acento naranja sobre fondo negro. Incluye la historia del día del show (\"Hoy nos vemos acá\") para Samoa Bar, con foto de Asaf en escena. También la historia en hebreo para el show de Janucá en Beit Jabad (9/12), con la menorá como detalle en dorado."},

  {id:"greysAnatomy", inFolder:true, tipo:"academico", title:"Grey's Anatomy", cat:"Flyer & Poster", grupo:"Publicidad", tools:["Photoshop"],
   images:["img/greys-1.webp","img/greys-2.webp"],
   desc:"Diseño de flyer y poster para Grey's Anatomy combinando fotografía médica con tipografía editorial y paleta de colores fría y dramática."},

  {id:"sueter7", featured:1, tipo:"cliente", title:"Sueter 7 — Proyecto Final", cat:"Branding · Web · Campaña", grupo:"Branding", tools:["Illustrator","Photoshop","Figma"],
   link:"https://sueter7-villa-quien.vercel.app/", pdf:"pdf/sueter7-manual-de-marca.pdf",
   images:["img/sueter7-1.webp","img/sueter7-2.webp","img/sueter7-3.webp","img/sueter7-4.webp","img/sueter7-5.webp","img/sueter7-6.webp","img/sueter7-7.webp","img/sueter7-8.webp","img/sueter7-9.webp","img/sueter7-10.webp","img/sueter7-11.webp","img/sueter7-12.webp","img/sueter7-13.webp","img/sueter7-14.webp","img/sueter7-15.webp","img/sueter7-16.webp","img/sueter7-17.webp","img/sueter7-18.webp","img/sueter7-19.webp","img/sueter7-20.webp","img/sueter7-21.webp","img/sueter7-22.webp","img/sueter7-23.webp","img/sueter7-24.webp","img/sueter7-25.webp","img/sueter7-26.webp","img/sueter7-27.webp"],
   desc:"Proyecto final de Diseño Gráfico: identidad visual completa para Sueter 7, banda de Guernica. Bajo el concepto \"Lo íntimo se vuelve colectivo\", el manual abarca logo y versiones, paleta, tipografía, recursos gráficos, fotografía e ilustración, la web del disco, catálogo de merch, posteos e historias, campaña del disco, afiches de vía pública y experiencias de realidad aumentada. Trabajo en equipo con Martín Knoll, Sofía Romero y Sofía Reinoso."},

  {id:"logos", title:"Logos", cat:"Branding · Carpeta", grupo:"Branding", tools:["Illustrator","Photoshop","Figma"], images:[],
   folder:["logoSueter7", "logoBarracas", "logoCruda", "logoLumina", "logoNarom", "logoDamePizza", "logoVorka", "logoSofiaCampos", "logoMindy", "logoSafa", "logoVamo", "logoTalcual"], cover:"img/logos-cover.webp",
   desc:"Una selección de los logos que diseñé para clientes, proyectos de la facultad y conceptos propios. Cada uno muestra su versión principal y cómo vive dentro de su sistema de marca."},
  {id:"open25", cover:"img/open25-mockup.webp", title:"Open 25", cat:"App · UX/UI & Design System", grupo:"Branding", tools:["Figma","Illustrator"],
   images:["img/open25-mockup.webp","img/open25-portada.webp","img/open25-app-hero.webp","img/open25-app-onboarding.webp","img/open25-app-compra.webp","img/open25-app-checkout.webp","img/open25-app-pedido.webp"], pdf:"pdf/open25-design-system.pdf",
   desc:"Del sistema de diseño a la app: primero armé el design system de Open 25 Drugstores y después diseñé con él la app de delivery, con el flujo completo de inicio de sesión, registro, home por pasillos, buscador, carrito, checkout, pago con tarjeta, seguimiento del pedido y perfil, con fotos reales de los productos."},

  {id:"vorka", hero:"img/vorka-mockup.webp", sections:[{"t": {"es": "Manual de marca", "en": "Brand guide", "he": "ספר מותג"}, "cols": 2, "wide": [0], "imgs": ["img/vorka-m01.webp", "img/vorka-m02.webp", "img/vorka-m03.webp", "img/vorka-m04.webp", "img/vorka-m05.webp", "img/vorka-m06.webp"], "d": {"es": "Logotipo y versiones, área de resguardo, paleta monocromática, tipografías y usos incorrectos.", "en": "Logo and versions, clear space, monochrome palette, typefaces and misuse.", "he": "לוגו וגרסאות, שטח מוגן, פלטה מונוכרומטית, גופנים ושימושים אסורים."}}, {"t": {"es": "Aplicaciones", "en": "Applications", "he": "יישומים"}, "cols": 2, "wide": [4], "imgs": ["img/vorka-m08.webp", "img/vorka-m09.webp", "img/vorka-m10.webp", "img/vorka-m11.webp", "img/vorka-m12.webp"], "d": {"es": "Remeras, banner de oficina, Instagram y el feed en el celular.", "en": "T-shirts, office banner, Instagram and the feed on a phone.", "he": "חולצות, באנר משרדי, אינסטגרם והפיד בטלפון."}}, {"t": {"es": "Posteos", "en": "Posts", "he": "פוסטים"}, "cols": 3, "imgs": ["img/vorka-post-1.webp", "img/vorka-post-2.webp", "img/vorka-post-3.webp", "img/vorka-post-4.webp", "img/vorka-post-5.webp", "img/vorka-post-6.webp"], "d": {"es": "Tips de marca, carruseles y piezas de posicionamiento para el feed.", "en": "Brand tips, carousels and positioning pieces for the feed.", "he": "טיפים למיתוג, קרוסלות ופריטי מיצוב לפיד."}}], cover:"img/vorka-mockup.webp", title:"Vorka Digital Agency", cat:"Branding & Identidad", grupo:"Branding", tools:["Illustrator","Photoshop"],
   images:["img/vorka-m01.webp", "img/vorka-m02.webp", "img/vorka-m03.webp", "img/vorka-m04.webp", "img/vorka-m05.webp", "img/vorka-m06.webp", "img/vorka-m08.webp", "img/vorka-m09.webp", "img/vorka-m10.webp", "img/vorka-m11.webp", "img/vorka-m12.webp", "img/vorka-post-1.webp", "img/vorka-post-2.webp", "img/vorka-post-3.webp", "img/vorka-post-4.webp", "img/vorka-post-5.webp", "img/vorka-post-6.webp"], pdf:"pdf/vorka-manual-de-marca.pdf",
   desc:"Identidad visual y manual de marca para Vorka, agencia digital. Logotipo con tipografía texturizada y la estrella como símbolo, paleta monocromática (negro, grafito y hueso), tipografías Archivo y Lato, reglas de uso y aplicaciones: remeras, banner de oficina, feed de Instagram y posteos."},

  {id:"lumina", tipo:"cliente", cover:"img/lumina-m01.webp", title:"Lúmina", cat:"Packaging & Branding", grupo:"Branding", tools:["Illustrator","Photoshop"],
   images:["img/lumina-m01.webp","img/lumina-m02.webp","img/lumina-m03.webp","img/lumina-m04.webp","img/lumina-m05.webp","img/lumina-m06.webp","img/lumina-m07.webp","img/lumina-m08.webp","img/lumina-m09.webp","img/lumina-m10.webp","img/lumina-m11.webp","img/lumina-m12.webp","img/lumina-m13.webp","img/lumina-m14.webp","img/lumina-m15.webp"], pdf:"pdf/lumina-manual-de-marca.pdf",
   desc:"Identidad visual, manual de marca y packaging para Lúmina, marca de cuidado solar: autobronceante, protector solar y post solar. Un sol naciente que abraza el nombre, base arena con un color por línea, tipografía editorial y aplicaciones en envases, cajas, neceser y tote bags. «La luz que te cuida.»"},

  {id:"damePizza", hero:"img/dame-pizza-pack.webp", sections:[{"t": {"es": "Manual de marca", "en": "Brand guide", "he": "ספר מותג"}, "cols": 2, "imgs": ["img/dame-pizza-m01.webp", "img/dame-pizza-m02.webp", "img/dame-pizza-m03.webp", "img/dame-pizza-m04.webp", "img/dame-pizza-m05.webp", "img/dame-pizza-m06.webp", "img/dame-pizza-m07.webp", "img/dame-pizza-m08.webp", "img/dame-pizza-m09.webp"], "wide": [0], "d": {"es": "Concepto, logotipo y versiones, área de resguardo, paleta, tipografía, elementos gráficos y usos incorrectos.", "en": "Concept, logo and versions, clear space, palette, typography, graphic elements and don'ts.", "he": "קונספט, לוגו וגרסאות, שטח מוגן, פלטה, טיפוגרפיה, אלמנטים גרפיים ושימושים אסורים."}}, {"t": {"es": "Aplicaciones", "en": "Applications", "he": "יישומים"}, "cols": 2, "imgs": ["img/dame-pizza-pack.webp", "img/dame-pizza-merch.webp", "img/dame-pizza-stat.webp", "img/dame-pizza-social.webp", "img/dame-pizza-store.webp"], "wide": [0], "d": {"es": "Packaging, uniforme y merch, menú y papelería, redes sociales y el frente del local.", "en": "Packaging, uniform and merch, menu and stationery, social media and the storefront.", "he": "אריזות, מדים ומרצ'נדייז, תפריט ונייר מכתבים, רשתות חברתיות וחזית החנות."}}, {"t": {"es": "Piezas originales", "en": "Original pieces", "he": "העבודות המקוריות"}, "cols": 3, "imgs": ["img/dame-pizza-1.webp", "img/dame-pizza-2.webp", "img/dame-pizza-3.webp", "img/dame-pizza-4.webp", "img/dame-pizza-mockup.webp"]}], cover:"img/dame-pizza-pack.webp", title:"Dame Pizza", cat:"Branding & Packaging", grupo:"Branding", tools:["Illustrator","Photoshop","Figma"],
   images:["img/dame-pizza-pack.webp", "img/dame-pizza-m01.webp", "img/dame-pizza-m02.webp", "img/dame-pizza-m03.webp", "img/dame-pizza-m04.webp", "img/dame-pizza-m05.webp", "img/dame-pizza-m06.webp", "img/dame-pizza-m07.webp", "img/dame-pizza-m08.webp", "img/dame-pizza-m09.webp", "img/dame-pizza-merch.webp", "img/dame-pizza-stat.webp", "img/dame-pizza-social.webp", "img/dame-pizza-store.webp", "img/dame-pizza-1.webp", "img/dame-pizza-2.webp", "img/dame-pizza-mockup.webp", "img/dame-pizza-3.webp", "img/dame-pizza-4.webp"],
   desc:"Identidad completa para Dame Pizza, una pizzería al corte: personaje, logotipo y manual de marca con versiones, área de resguardo, paleta, tipografía, elementos gráficos y usos incorrectos. Aplicada en packaging (cajas, vaso y bolsa), uniforme y merch, menú y papelería, redes sociales y el frente del local. Estética rústica, casual y amistosa para una marca joven."},

  {id:"narom", hero:"img/narom-13.webp", sections:[{"t": {"es": "Manual de marca", "en": "Brand book", "he": "ספר מותג"}, "cols": 2, "imgs": ["img/narom-1.webp", "img/narom-2.webp", "img/narom-3.webp", "img/narom-4.webp", "img/narom-5.webp"], "wide": [0], "d": {"es": "Introducción, contenidos, misión y visión, y los conceptos de la marca: detallista, armonioso y delicado.", "en": "Introduction, contents, mission and vision, and the brand concepts: detailed, harmonious and delicate.", "he": "מבוא, תוכן, חזון ומשימה, וערכי המותג: מוקפד, הרמוני ועדין."}}, {"t": {"es": "Logo y personaje", "en": "Logo & character", "he": "לוגו ודמות"}, "cols": 2, "imgs": ["img/narom-6.webp", "img/narom-7.webp", "img/narom-8.webp"], "wide": [2], "d": {"es": "Versiones circulares, variantes de color del logotipo y el personaje ilustrado.", "en": "Circular versions, wordmark color variants and the illustrated character.", "he": "גרסאות עגולות, וריאציות צבע ללוגו והדמות המאוירת."}}, {"t": {"es": "Color y tipografía", "en": "Color & typography", "he": "צבע וטיפוגרפיה"}, "cols": 2, "imgs": ["img/narom-9.webp", "img/narom-10.webp", "img/narom-11.webp"], "wide": [2]}, {"t": {"es": "Aplicaciones", "en": "Applications", "he": "יישומים"}, "cols": 2, "imgs": ["img/narom-13.webp", "img/narom-12.webp", "img/narom-14.webp"], "wide": [0], "d": {"es": "Packaging, papelería y señalética, estilo fotográfico y piezas para redes.", "en": "Packaging, stationery and signage, photo style and social pieces.", "he": "אריזות, נייר מכתבים ושילוט, סגנון צילום ופריטים לרשתות."}}], title:"Narom", cat:"Packaging & Branding", grupo:"Branding", tools:["Illustrator"],
   cover:"img/narom-13.webp",
   images:["img/narom-1.webp","img/narom-2.webp","img/narom-3.webp","img/narom-4.webp","img/narom-5.webp","img/narom-6.webp","img/narom-7.webp","img/narom-8.webp","img/narom-9.webp","img/narom-10.webp","img/narom-11.webp","img/narom-12.webp","img/narom-13.webp","img/narom-14.webp"],
   desc:"Diseño de identidad y packaging para Narom. Etiquetas, paleta de colores y manual de marca que comunican frescura y naturalidad."},

  {id:"cafeteria", hero:"none", sections:[{"t": {"es": "Interfaz", "en": "Interface", "he": "ממשק"}, "cols": 1, "imgs": ["img/cafeteria-mockup.webp"]}, {"t": {"es": "Sistema de diseño", "en": "Design system", "he": "מערכת עיצוב"}, "cols": 1, "imgs": ["img/cafeteria-design-system.webp"], "d": {"es": "Colores, tipografías y componentes de la interfaz.", "en": "Interface colors, typefaces and components.", "he": "צבעים, גופנים ורכיבי ממשק."}}], cover:"img/cafeteria-mockup.webp", title:"Cafetería", cat:"UI Design & Branding", grupo:"Branding", tools:["Figma"],
   images:["img/cafeteria-mockup.webp","img/cafeteria-design-system.webp"], pdf:"pdf/cafeteria-pantallas.pdf",
   desc:"Sistema de diseño y prototipo de interfaz para una cafetería: menú digital, flujos de pedido y componentes UI cohesivos con la identidad visual del local."},

  {id:"mindy", title:"Mindy", cat:"Branding & Presentación", grupo:"Branding", tools:["Illustrator","Photoshop"],
   images:["img/mindy-portada.webp"], pdf:"pdf/mindy.pdf",
   desc:"Presentación de marca para Mindy, un spa de bienestar. Diseño editorial minimalista con paleta beige y tipografías serif que transmiten calma y serenidad."},

  {id:"barracas", hero:"img/barracas-5.webp", sections:[{"t": {"es": "Proceso y concepto", "en": "Process & concept", "he": "תהליך וקונספט"}, "cols": 3, "imgs": ["img/barracas-2.webp", "img/barracas-3.webp", "img/barracas-4.webp"], "d": {"es": "Construcción de la B modular, moodboard y partido conceptual (convergencia, fusión, indisociable), paleta y elementos gráficos.", "en": "Building the modular B, moodboard and concept (convergence, fusion, inseparable), palette and graphic elements.", "he": "בניית ה-B המודולרית, לוח השראה וקונספט (התכנסות, היתוך, בלתי נפרד), פלטה ואלמנטים גרפיים."}}, {"t": {"es": "Manual de marca", "en": "Brand book", "he": "ספר מותג"}, "cols": 2, "wide": [10], "imgs": ["img/barracas-m01.webp", "img/barracas-m02.webp", "img/barracas-m03.webp", "img/barracas-m04.webp", "img/barracas-m05.webp", "img/barracas-m06.webp", "img/barracas-m07.webp", "img/barracas-m08.webp", "img/barracas-m09.webp", "img/barracas-m10.webp", "img/barracas-m11.webp"], "d": {"es": "Marca, reducción mínima, perímetro libre, variables, positivo y negativo, color, tipografía, usos no permitidos y aplicaciones.", "en": "Logo, minimum size, clear space, variants, positive and negative, color, typography, misuse and applications.", "he": "לוגו, גודל מינימלי, שטח מוגן, וריאציות, חיובי ושלילי, צבע, טיפוגרפיה, שימושים אסורים ויישומים."}}, {"t": {"es": "Aplicaciones", "en": "Applications", "he": "יישומים"}, "cols": 2, "imgs": ["img/barracas-5.webp", "img/barracas-6.webp"], "d": {"es": "Merchandising y piezas gráficas para eventos de diseño urbano.", "en": "Merchandise and graphic pieces for urban design events.", "he": "מרצ'נדייז ופריטים גרפיים לאירועי עיצוב עירוני."}}], featured:3, cover:"img/barracas-5.webp", title:"Barracas — Manual de Marca", cat:"Branding & Identidad", grupo:"Branding", tools:["Illustrator","Photoshop"],
   images:["img/barracas-1.webp", "img/barracas-2.webp", "img/barracas-3.webp", "img/barracas-4.webp", "img/barracas-5.webp", "img/barracas-6.webp", "img/barracas-m01.webp", "img/barracas-m02.webp", "img/barracas-m03.webp", "img/barracas-m04.webp", "img/barracas-m05.webp", "img/barracas-m06.webp", "img/barracas-m07.webp", "img/barracas-m08.webp", "img/barracas-m09.webp", "img/barracas-m10.webp", "img/barracas-m11.webp"], pdf:"pdf/barracas-manual-de-marca.pdf",
   desc:"Identidad visual completa para el barrio de Barracas. Incluye diseño de logotipo con la letra \"B\" modular y colorida, manual de marca, afiches para eventos de diseño urbano y línea de merchandising aplicada."},

  {id:"vamo", tipo:"personal", cover:"img/vamo-01.webp", title:"Vamo — App", cat:"UX/UI · App", grupo:"Apps", tools:["Figma","Illustrator"],
   images:["img/vamo-01.webp","img/vamo-02.webp","img/vamo-03.webp","img/vamo-04.webp","img/vamo-05.webp","img/vamo-06.webp","img/vamo-07.webp","img/vamo-08.webp","img/vamo-09.webp","img/vamo-10.webp","img/vamo-11.webp","img/vamo-12.webp","img/vamo-13.webp","img/vamo-14.webp","img/vamo-15.webp"], pdf:"pdf/vamo.pdf",
   desc:"Concepto de app que junta Uber, Cabify, DiDi e InDrive en una sola pantalla: cargás el destino una vez, comparás cuánto sale y cuánto tarda cada una, y pedís la que más te conviene con un toque. Incluye investigación del problema, mercado, flujo en tres pasos, pantallas, cálculo de precios, modelo de negocio e identidad visual."},

  {id:"talcual", tipo:"personal", cover:"img/talcual-01.webp", title:"Tal Cual — App", cat:"UX/UI · App", grupo:"Apps", tools:["Figma","Illustrator"],
   images:["img/talcual-01.webp","img/talcual-02.webp","img/talcual-03.webp","img/talcual-04.webp","img/talcual-05.webp","img/talcual-06.webp","img/talcual-07.webp","img/talcual-08.webp","img/talcual-09.webp","img/talcual-10.webp","img/talcual-11.webp","img/talcual-12.webp","img/talcual-13.webp","img/talcual-14.webp","img/talcual-15.webp","img/talcual-16.webp","img/talcual-17.webp","img/talcual-18.webp"], pdf:"pdf/tal-cual.pdf",
   desc:"Concepto de app para quienes se mudan de país: le sacás una foto a un producto y Tal Cual te dice cómo se llama en tu nuevo país (de \"crema de leche\" en Buenos Aires a \"nata para montar\" en Madrid). Incluye investigación del problema, propuesta de valor, flujo en tres pasos, pantallas, modelo de negocio, identidad visual y piezas para redes."},

  {id:"cruda", cover:"img/cruda-ig-mockup.webp", phone:{handle:"cruda.cafe", name:"Cruda", bio:"Café de especialidad\nRío de Janeiro 455, CABA · 9 a 19 hs", avatar:"img/cruda-avatar.webp", posts:15, followers:"2.384", following:"312", feed:["img/cruda-feed-01.webp","img/cruda-feed-02.webp","img/cruda-feed-03.webp","img/cruda-feed-04.webp","img/cruda-feed-05.webp","img/cruda-feed-06.webp","img/cruda-feed-07.webp","img/cruda-feed-08.webp","img/cruda-feed-09.webp","img/cruda-feed-10.webp","img/cruda-feed-11.webp","img/cruda-feed-12.webp","img/cruda-feed-13.webp","img/cruda-feed-14.webp","img/cruda-feed-15.webp"]}, title:"Cruda", cat:"Branding & Identidad", grupo:"Branding", tools:["Illustrator","Photoshop"],
   images:["img/cruda-flyer-A5.webp","img/cruda-menu-del-dia-A4.webp","img/cruda-folleto-triptico-exterior.webp","img/cruda-folleto-triptico-interior.webp","img/cruda-1.webp","img/cruda-post.webp","img/cruda-2.webp","img/cruda-3.webp","img/cruda-4.webp","img/cruda-5.webp","img/cruda-6.webp"],
   desc:"Identidad visual completa para Cruda, una cafetería de especialidad. Incluye diseño de logotipo, paleta cromática en tonos crudos y tierra, packaging, stickers, merchandising y menú impreso."},

  {id:"sofiacampos", cover:"img/sofia-campos-cover.webp", featured:4, title:"Sofía Campos", cat:"Branding & Identidad", grupo:"Branding", tools:["Illustrator","Photoshop"],
   images:["img/sofia-campos-1.webp","img/sofia-campos-2.webp","img/sofia-campos-3.webp","img/sofia-campos-4.webp","img/sofia-campos-5.webp","img/sofia-campos-6.webp","img/sofia-campos-7.webp"],
   desc:"Identidad visual completa para Sofía Campos, cantautora argentina. Incluye elementos gráficos, paleta, merch oficial, recursos para redes, afiches de tour y página web."},

  {id:"infografia", cover:"img/infografia-mockup.webp", tipo:"academico", title:"Infografía — Flo-Jo", cat:"Infografía", grupo:"Otros", tools:["Illustrator","Photoshop"],
   images:["img/infografia-mockup.webp","img/infografia-flo-jo.webp"],
   desc:"Infografía sobre Florence Griffith-Joyner, la mujer más rápida de la historia. Datos biográficos, récords mundiales y análisis de su técnica atlética."},

  {id:"otHayim", cover:"img/ot-hayim-mockup.webp", tipo:"cliente", title:"Ot Hayim — אות חיים", cat:"Diseño social & editorial", grupo:"Otros", tools:["Illustrator","Photoshop"],
   images:["img/ot-hayim-mockup.webp","img/ot-hayim.webp"],
   desc:"Proyecto conmemorativo donde diseñadores voluntarios colaboran con familias en duelo para crear tipografías digitales basadas en la letra real de sus seres queridos perdidos el 7 de octubre. Una Huella Digital."},

  {id:"revista", cover:"img/revista-mockup.webp", tipo:"academico", title:"Revista — National Geographic Viajes", cat:"Diseño editorial", grupo:"Editorial", tools:["Illustrator","Photoshop"],
   flip:["img/revista-p01.webp","img/revista-p02.webp","img/revista-p03.webp","img/revista-p04.webp","img/revista-p05.webp","img/revista-p06.webp","img/revista-p07.webp","img/revista-p08.webp","img/revista-p09.webp","img/revista-p10.webp","img/revista-p11.webp","img/revista-p12.webp","img/revista-p13.webp","img/revista-p14.webp","img/revista-p15.webp","img/revista-p16.webp"], images:["img/revista-1.webp","img/revista-2.webp","img/revista-3.webp","img/revista-4.webp","img/revista-5.webp","img/revista-6.webp","img/revista-7.webp","img/revista-8.webp","img/revista-9.webp"],
   desc:"Diseño editorial completo de una edición especial de National Geographic Viajes sobre Israel. Portada, índice, artículos interiores y contratapa con tipografía, fotografía y layout editorial."},

  {id:"studioSweatersCatalog", tipo:"cliente", inFolder:true, title:"Studio Sweaters — Catálogo", cat:"Diseño editorial", grupo:"Editorial", tools:["Illustrator","Photoshop"],
   images:["img/catalogo-studio-sweaters.webp"], pdf:"pdf/catalogo-studio-sweaters.pdf",
   desc:"Catálogo editorial para Studio Sweaters, marca de indumentaria de invierno. Diseño cálido y elegante que presenta la nueva colección de sweaters, ruanas y chalecos."},

  {id:"zapatosCatalog", inFolder:true, title:"Catálogo de Calzado", cat:"Diseño editorial", grupo:"Editorial", tools:["Illustrator","Photoshop"],
   images:["img/catalogo-calzado.webp"], pdf:"pdf/catalogo-calzado.pdf",
   desc:"Catálogo de producto para una tienda de calzado. Diseño en tonos rosados con presentación limpia y ordenada de sandalias, zapatillas y crocs con precios y talles."},

  {id:"cosmeticaCatalog", inFolder:true, title:"Catálogo Cosmética", cat:"Diseño editorial", grupo:"Editorial", tools:["Illustrator","Photoshop"],
   images:["img/catalogo-cosmetica.webp"], pdf:"pdf/catalogo-cosmetica.pdf",
   desc:"Catálogo interactivo multimarca para una distribuidora de cosmética premium (Pupa, Filorga y Orlane). Diseño sofisticado con fotografía de producto."},

  {id:"elementosGraficos", inFolder:true, title:"Elementos Gráficos en Tendencia", cat:"Contenido educativo", grupo:"Redes", tools:["Illustrator","Photoshop"],
   images:["img/elementos-graficos-1.webp","img/elementos-graficos-2.webp","img/elementos-graficos-3.webp","img/elementos-graficos-4.webp","img/elementos-graficos-5.webp","img/elementos-graficos-6.webp"],
   desc:"Carrusel educativo sobre los elementos gráficos más usados en tendencia: canasto con productos, carpetas y hojas, facturas o recibos, calendarios y nostalgia tecnológica."},

  {id:"graphicDesignTrends", inFolder:true, title:"2026 Graphic Design Trends", cat:"Contenido educativo", grupo:"Redes", tools:["Photoshop","Illustrator"],
   images:["img/design-trends-1.webp","img/design-trends-2.webp","img/design-trends-3.webp","img/design-trends-4.webp","img/design-trends-5.webp"],
   desc:"Guía visual de las principales tendencias de diseño gráfico para 2026: medios mixtos, fragmented glass effect, regreso a los clásicos y ukiyo-e."},

  {id:"modasActuales", inFolder:true, title:"Modas Actuales en Diseño Gráfico", cat:"Contenido educativo", grupo:"Redes", tools:["Photoshop","Illustrator"],
   images:["img/modas-actuales-1.webp","img/modas-actuales-2.webp","img/modas-actuales-3.webp","img/modas-actuales-4.webp","img/modas-actuales-5.webp"],
   desc:"Exploración de las modas visuales actuales: scrapbook digital, desktop core, midcentury modern editorial e internet nostalgia."},

  {id:"habilidades", inFolder:true, title:"Habilidades que Todo Diseñador Necesita", cat:"Contenido educativo", grupo:"Redes", tools:["Photoshop","Illustrator"],
   images:["img/habilidades-1.webp","img/habilidades-2.webp","img/habilidades-3.webp","img/habilidades-4.webp","img/habilidades-5.webp","img/habilidades-6.webp"],
   desc:"Carrusel sobre las habilidades esenciales del diseñador moderno: automatización con IA, ingeniería de prompts, pensamiento estratégico, análisis de datos y herramientas de IA."},
  /* ---------- OR CORTINAS ----------
     Completá con los archivos: logo/foto de perfil, posteos del feed, historias y el PDF del manual. */
  {id:"orCortinas", featured:2, tipo:"cliente", title:"Or Cortinas", cat:"Branding & Redes Sociales", grupo:"Branding", tools:["Illustrator","Canva"], cover:"img/orc-portada.webp",
   images:["img/orc-12.webp","img/orc-12b.webp","img/orc-12c.webp","img/orc-13.webp","img/orc-13b.webp","img/orc-13c.webp","img/orc-13d.webp","img/orc-01.webp","img/orc-02.webp","img/orc-04.webp","img/orc-11.webp","img/orc-15.webp","img/orc-17.webp","img/orc-20.webp","img/orc-24.webp","img/orc-26.webp","img/orc-30.webp"],
   pdf:"",               // manual de marca, ej: "pdf/or-cortinas-manual.pdf"
   phone:{handle:"or.cortinas", name:"Or Cortinas", bio:"Cortinas a medida · CABA · envíos a todo el país", avatar:"img/orc-avatar.webp", feed:["img/orc-30.webp","img/orc-29.webp","img/orc-28.webp","img/orc-27.webp","img/orc-26.webp","img/orc-25.webp","img/orc-24.webp","img/orc-23.webp","img/orc-22.webp","img/orc-21.webp","img/orc-20.webp","img/orc-19.webp","img/orc-18.webp","img/orc-17.webp","img/orc-16.webp","img/orc-15.webp","img/orc-14.webp","img/orc-13.webp","img/orc-12.webp","img/orc-11.webp","img/orc-10.webp","img/orc-09.webp","img/orc-08.webp","img/orc-07.webp","img/orc-06.webp","img/orc-05.webp","img/orc-04.webp","img/orc-03.webp","img/orc-02.webp","img/orc-01.webp"]},
   stories:["img/orc-historia-01.webp","img/orc-historia-02.webp","img/orc-historia-03.webp","img/orc-historia-04.webp","img/orc-historia-05.webp","img/orc-historia-06.webp","img/orc-historia-07.webp","img/orc-historia-08.webp","img/orc-historia-09.webp","img/orc-historia-10.webp","img/orc-historia-11.webp"],
   desc:"Identidad visual y comunicación en Instagram para Or Cortinas, emprendimiento de cortinas a medida. \"Or\" significa luz en hebreo: la marca gira en torno a cómo la luz entra en cada ambiente. Incluye manual de marca, plan de contenido, feed, carruseles, reels e historias destacadas."},

  {id:"orCortinas3D", cover:"img/3d-reels-mockup.webp", tipo:"cliente", title:"Or Cortinas — Modelado 3D", cat:"Modelado 3D · Blender", grupo:"3D", tools:["Blender"],
   images:["img/3d-reels-mockup.webp",],
   videos:["video/3d-luz-costados.mp4","video/3d-lavar-lino.mp4","video/3d-3-medidas.mp4"],
   desc:"Reels animados en Blender para el Instagram de Or Cortinas: ambientes, ventanas, cortinas y un lavarropas modelados en 3D para explicar de forma simple por qué entra luz por los costados de un blackout, cómo lavar una cortina de lino sin que encoja y las 3 medidas que hay que saber antes de encargar una cortina. Formato vertical 9:16."},

  /* ---------- NESHAMÁ SHELI ---------- */
  {id:"neshama", tipo:"cliente", title:"Neshamá Sheli", cat:"Redes Sociales · Instagram", grupo:"Redes", tools:["Canva","Figma","Photoshop"], cover:"img/neshama-portada.webp",
   images:["img/neshama-cunio-1.webp","img/neshama-cunio-2.webp","img/neshama-cunio-3.webp","img/neshama-bibas.webp","img/neshama-despues.webp","img/neshama-simjat-tora.webp","img/neshama-tzedaka.webp","img/neshama-mezuza.webp","img/neshama-salemttino.webp","img/neshama-iair-horn.webp"],
   phone:{handle:"neshama.latam", name:"Neshamá Shelí", bio:"Comunidad\nUn espacio para conectar 🤍\n✨ Somos Shiru y Sofi", avatar:"img/neshama-avatar.webp", posts:60, followers:"3.241", following:"2.427",
          feed:["img/neshama-feed-01.webp","img/neshama-feed-02.webp","img/neshama-feed-03.webp","img/neshama-feed-04.webp","img/neshama-feed-05.webp","img/neshama-feed-06.webp","img/neshama-feed-07.webp","img/neshama-feed-08.webp","img/neshama-feed-09.webp","img/neshama-feed-10.webp","img/neshama-salemttino.webp","img/neshama-feed-12.webp","img/neshama-bibas.webp","img/neshama-feed-14.webp","img/neshama-cunio-1.webp","img/neshama-feed-16.webp","img/neshama-feed-17.webp","img/neshama-feed-18.webp","img/neshama-feed-19.webp","img/neshama-feed-20.webp","img/neshama-feed-21.webp"]},
   stories:["img/neshama-iair-horn.webp"],
   desc:"Comunidad judía en Instagram (@neshama.latam) que creamos y llevamos adelante con Shiru: diseño de carruseles, posteos, historias y reels. Series de historias del 7 de octubre (hermanos Cunio, familia Bibas, a tres años), parashá de la semana, explicaciones sobre tzedaká o mezuzá, coberturas en vivo y sorteos con marcas. Más de 3.200 seguidores y 32 mil visualizaciones en los últimos 30 días (noviembre 2026)."},
  /* ---------- CARPETAS (agrupan proyectos; los de adentro llevan inFolder:true) ---------- */
  {id:"conceptosPublicidad", tipo:"academico", title:"Conceptos publicitarios", cat:"Publicidad · Carpeta", grupo:"Publicidad", tools:["Photoshop","Illustrator"], images:[],
   folder:["squidGame","greysAnatomy","cocaCola","nike","planetB"], cover:"img/conceptos-cover.webp",
   desc:"Piezas publicitarias conceptuales hechas en la facultad, sobre marcas y series reales. No son encargos de esas marcas."},
  {id:"catalogos", tipo:"cliente", title:"Catálogos", cat:"Diseño editorial · Carpeta", grupo:"Editorial", tools:["Illustrator","Photoshop"], images:[],
   folder:["studioSweatersCatalog","zapatosCatalog","cosmeticaCatalog"],
   desc:"Catálogos editoriales de producto: indumentaria, calzado y cosmética premium."},
  {id:"redesContenido", cover:"img/redes-contenido-hero.webp", hero:"img/redes-contenido-hero.webp", sections:[{"t": {"es": "Elementos gráficos en tendencia", "en": "Trending graphic elements", "he": "אלמנטים גרפיים בטרנד"}, "cols": 3, "imgs": ["img/elementos-graficos-1.webp", "img/elementos-graficos-2.webp", "img/elementos-graficos-3.webp", "img/elementos-graficos-4.webp", "img/elementos-graficos-5.webp", "img/elementos-graficos-6.webp"], "d": {"es": "Carrusel educativo sobre los elementos gráficos más usados en tendencia: canasto con productos, carpetas y hojas, facturas o recibos, calendarios y nostalgia tecnológica.", "en": "Carousel about trending graphic elements: product baskets, folders and sheets, receipts, calendars and tech nostalgia.", "he": "קרוסלה על אלמנטים גרפיים בטרנד: סלי מוצרים, תיקיות ודפים, קבלות, לוחות שנה ונוסטלגיה טכנולוגית."}}, {"t": {"es": "2026 Graphic Design Trends", "en": "2026 Graphic Design Trends", "he": "2026 Graphic Design Trends"}, "cols": 3, "imgs": ["img/design-trends-1.webp", "img/design-trends-2.webp", "img/design-trends-3.webp", "img/design-trends-4.webp", "img/design-trends-5.webp"], "d": {"es": "Guía visual de las principales tendencias de diseño gráfico para 2026: medios mixtos, fragmented glass effect, regreso a los clásicos y ukiyo-e.", "en": "Visual guide to the main graphic design trends for 2026: mixed media, fragmented glass effect, return to the classics and ukiyo-e.", "he": "מדריך חזותי לטרנדים המרכזיים בעיצוב גרפי ל-2026: מדיה מעורבת, אפקט זכוכית שבורה, חזרה לקלאסיקה ואוקיו-אה."}}, {"t": {"es": "Modas actuales en diseño gráfico", "en": "Current trends in graphic design", "he": "אופנות עכשוויות בעיצוב גרפי"}, "cols": 3, "imgs": ["img/modas-actuales-1.webp", "img/modas-actuales-2.webp", "img/modas-actuales-3.webp", "img/modas-actuales-4.webp", "img/modas-actuales-5.webp"], "d": {"es": "Exploración de las modas visuales actuales: scrapbook digital, desktop core, midcentury modern editorial e internet nostalgia.", "en": "A look at current visual trends: digital scrapbook, desktop core, mid-century modern editorial and internet nostalgia.", "he": "מבט על אופנות חזותיות עכשוויות: סקרפבוק דיגיטלי, דסקטופ קור, עיצוב עריכתי מיד-סנצ'רי ונוסטלגיית אינטרנט."}}, {"t": {"es": "Habilidades que todo diseñador necesita", "en": "Skills every designer needs", "he": "כישורים שכל מעצב צריך"}, "cols": 3, "imgs": ["img/habilidades-1.webp", "img/habilidades-2.webp", "img/habilidades-3.webp", "img/habilidades-4.webp", "img/habilidades-5.webp", "img/habilidades-6.webp"], "d": {"es": "Carrusel sobre las habilidades esenciales del diseñador moderno: automatización con IA, ingeniería de prompts, pensamiento estratégico, análisis de datos y herramientas de IA.", "en": "Carousel about the essential skills of the modern designer: AI automation, prompt engineering, strategic thinking, data analysis and AI tools.", "he": "קרוסלה על הכישורים החיוניים של המעצב המודרני: אוטומציה עם AI, הנדסת פרומפטים, חשיבה אסטרטגית, ניתוח נתונים וכלי AI."}}], tipo:"cliente", title:"Contenido para redes", cat:"Redes Sociales · Carruseles", grupo:"Redes", tools:["Photoshop","Illustrator"], images:["img/redes-contenido-hero.webp", "img/elementos-graficos-1.webp", "img/elementos-graficos-2.webp", "img/elementos-graficos-3.webp", "img/elementos-graficos-4.webp", "img/elementos-graficos-5.webp", "img/elementos-graficos-6.webp", "img/design-trends-1.webp", "img/design-trends-2.webp", "img/design-trends-3.webp", "img/design-trends-4.webp", "img/design-trends-5.webp", "img/modas-actuales-1.webp", "img/modas-actuales-2.webp", "img/modas-actuales-3.webp", "img/modas-actuales-4.webp", "img/modas-actuales-5.webp", "img/habilidades-1.webp", "img/habilidades-2.webp", "img/habilidades-3.webp", "img/habilidades-4.webp", "img/habilidades-5.webp", "img/habilidades-6.webp"],
   desc:"Carruseles educativos para Instagram sobre tendencias, herramientas y elementos gráficos del diseño contemporáneo."},
  {id:"logoSueter7", inFolder:true, ref:"sueter7", tipo:"cliente", title:"Sueter 7", cat:"Logo", grupo:"Branding", tools:["Illustrator", "Photoshop"], cover:"img/logo-sueter7-v.webp",
   images:["img/logo-sueter7.webp", "img/sueter7-4.webp"],
   desc:"Logotipo para Sueter 7, banda de Guernica: letras pixeladas que remiten al ruido y al ensayo, con el 7 en rojo como acento. Se acompaña de un sello corto S.7."},
  {id:"logoBarracas", inFolder:true, ref:"barracas", title:"Barracas", cat:"Logo", grupo:"Branding", tools:["Illustrator"], cover:"img/logo-barracas-v.webp",
   images:["img/logo-barracas.webp", "img/barracas-1.webp"],
   desc:"Isotipo construido con bloques de color superpuestos que forman la B, junto a un logotipo en naranja de trazo grueso."},
  {id:"logoCruda", inFolder:true, ref:"cruda", title:"Cruda", cat:"Logo", grupo:"Branding", tools:["Illustrator"], cover:"img/logo-cruda-v.webp",
   images:["img/logo-cruda.webp", "img/cruda-1.webp"],
   desc:"Logotipo serif de alto contraste para un café de especialidad: cálido, simple y con aire editorial."},
  {id:"logoLumina", inFolder:true, ref:"lumina", tipo:"cliente", title:"Lúmina", cat:"Logo", grupo:"Branding", tools:["Illustrator"], cover:"img/logo-lumina-v.webp",
   images:["img/logo-lumina.webp", "img/lumina-m01.webp"],
   desc:"Logo con un sol de rayos irregulares que abraza el nombre, pensado para packaging y piezas impresas."},
  {id:"logoNarom", inFolder:true, ref:"narom", title:"Narom", cat:"Logo", grupo:"Branding", tools:["Illustrator"], cover:"img/logo-narom-v.webp",
   images:["img/logo-narom.webp", "img/narom-1.webp", "img/narom-7.webp"],
   desc:"Logotipo donde la O se convierte en un grano de café, con letras de formas orgánicas. Incluye versión circular."},
  {id:"logoDamePizza", inFolder:true, ref:"damePizza", title:"Dame Pizza", cat:"Logo", grupo:"Branding", tools:["Illustrator"], cover:"img/logo-damepizza-v.webp",
   images:["img/logo-damepizza.webp", "img/dame-pizza-2.webp"],
   desc:"Personaje ilustrado (una porción de pizza con onda retro) y logotipo con las Z en caja, en rojo sobre blanco y en negativo."},
  {id:"logoVorka", inFolder:true, ref:"vorka", title:"Vorka", cat:"Logo", grupo:"Branding", tools:["Illustrator"], cover:"img/logo-vorka-v.webp",
   images:["img/logo-vorka.webp", "img/vorka-m02.webp"],
   desc:"Logotipo de trazo texturado para una agencia digital, con una estrella que corta la A como gesto de movimiento."},
  {id:"logoSofiaCampos", inFolder:true, ref:"sofiacampos", title:"Sofía Campos", cat:"Logo", grupo:"Branding", tools:["Illustrator"], cover:"img/logo-sofiacampos-v.webp",
   images:["img/logo-sofiacampos.webp", "img/sofia-campos-1.webp"],
   desc:"Logotipo manuscrito en rojo, espontáneo y cercano, pensado para vivir sobre papel y merchandising."},
  {id:"logoMindy", inFolder:true, ref:"mindy", title:"Mindy", cat:"Logo", grupo:"Branding", tools:["Illustrator", "Photoshop"], cover:"img/logo-mindy-v.webp",
   images:["img/logo-mindy.webp"],
   desc:"Logotipo de serif espaciada con un isotipo de pétalos, para una marca de bienestar: \"Una pausa necesaria\"."},
  {id:"logoSafa", inFolder:true, ref:"safa", tipo:"cliente", title:"SAFA", cat:"Logo", grupo:"Branding", tools:["Figma", "Illustrator"], cover:"img/logo-safa-v.webp",
   images:["img/logo-safa.webp", "img/safa-logo.webp"],
   desc:"Ícono de app con degradé violeta a celeste y tipografía redondeada, legible en tamaños chicos."},
  {id:"logoVamo", inFolder:true, ref:"vamo", tipo:"personal", title:"Vamo", cat:"Logo", grupo:"Branding", tools:["Figma", "Illustrator"], cover:"img/logo-vamo-v.webp",
   images:["img/logo-vamo.webp", "img/vamo-14.webp"],
   desc:"Logo en píldora con un punto azul que marca \"estás acá\", pensado para una app de movilidad."},
  {id:"logoTalcual", inFolder:true, ref:"talcual", tipo:"personal", title:"Tal Cual", cat:"Logo", grupo:"Branding", tools:["Figma", "Illustrator"], cover:"img/logo-talcual-v.webp",
   images:["img/logo-talcual.webp", "img/talcual-14.webp"],
   desc:"Isotipo de globos de diálogo apilados y logotipo en minúscula, directo y amigable."},
];

const WEBS = [ // [nombre, link, captura en img/webs/]
  ["Sueter 7","https://sueter7-villa-quien.vercel.app/","sueter7"],["Cuzzi Interior Design","https://cuzzi-interior-design.netlify.app/","cuzzi"],["Merlon FL","https://merlonfl.com/","merlon"],["South Star Metal","https://southstarmetalllc.com/","southstar"],["Apnat Foods","https://apnatfoodsllc.com/","apnat"],
  ["GAP Digital IT","https://www.gapdigitalit.com/","gap"],["Five Digital FL","https://www.fivedigitalfl.com/","five"],["Cargo Agro FL","https://www.cargoagrofl.com/","cargo"],
  ["Jota Tex FL","https://www.jotatexfl.com/","jota"],["Balbrick FL","https://www.balbrickfl.com/","balbrick"],["Nomi Grano","https://www.nomigrano.com/","nomigrano"],
  ["Ali Estate LLC","https://www.aliestatellc.com/","aliestate"],["Roland Estate","https://rolandestate.com/","roland"],["RSC World Logistics","https://rscworldlogistics.com/","rsc"]
];
// Sin conexión al 1/12/2026 (no se muestran): Farm Flow FL (farmflowfl.com, error de certificado), SEO MKT LLC (seomktllc.com), Nomi Shipping (nomishipping.com)

const TOOLS = ["Photoshop","Illustrator","Figma","Canva","CapCut","After Effects","Premiere Pro","InDesign","Lightroom","Blender"];
const DISCIPLINES = ["UX Research","UI Design","Branding","Visual Identity","Motion Graphics","Editorial Design","Advertising","Social Media"];
