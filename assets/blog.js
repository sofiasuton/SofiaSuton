/* =========================================================
   BLOG — cada nota tiene título, resumen y contenido en es / en / he.
   Formato del contenido: **negrita**, listas con "- " o "1. ",
   párrafos separados por una línea en blanco.
   ========================================================= */
const POSTS = [
{id:9, cat:"reflexion", cover:"img/blog/9.webp", featured:true, tags:["Diseño","Reflexión","Comunicación Visual"], readTime:"5 min",
 date:{es:"Junio 2026",en:"June 2026",he:"יוני 2026"},
 title:{es:"Lo que la guerra me enseñó sobre diseño",en:"What War Taught Me About Design",he:"מה שהמלחמה לימדה אותי על עיצוב"},
 excerpt:{es:"Vivir una guerra en Israel cambió por completo mi manera de entender esta profesión. En situaciones límite, la comunicación deja de ser un complemento y se convierte en una necesidad.",
   en:"Living through a war in Israel completely changed my understanding of this profession. In extreme situations, communication stops being a complement and becomes a necessity.",
   he:"לחיות מלחמה בישראל שינה לחלוטין את הבנתי את המקצוע הזה. במצבי קצה, תקשורת הופכת מתוספת לצורך."},
 content:{es:`Durante mucho tiempo pensé que el diseño era, principalmente, una herramienta para comunicar ideas de forma atractiva. Sin embargo, una experiencia personal cambió por completo mi manera de entender esta profesión: vivir una guerra en Israel.

En situaciones de normalidad, solemos tener tiempo para analizar, comparar y procesar información. Pero cuando la incertidumbre forma parte del día a día, cada segundo cuenta. En ese contexto, la comunicación deja de ser un complemento y se convierte en una necesidad.

Mientras vivía allí, observé cómo la información debía ser clara, rápida y fácil de comprender. Las alertas, las indicaciones de seguridad y los mensajes oficiales tenían un objetivo muy concreto: llegar a las personas de la manera más efectiva posible. No había espacio para confusiones ni interpretaciones ambiguas.

Como estudiante de Diseño Gráfico Digital, esa experiencia me hizo reflexionar sobre el verdadero impacto de nuestro trabajo. Detrás de cada pieza gráfica hay una persona que necesita entender un mensaje. Y muchas veces, el éxito de un diseño no se mide por lo innovador que sea, sino por lo fácil que resulta comprenderlo.

Aprendí a valorar aún más conceptos como la jerarquía visual, la legibilidad, la organización de la información y la accesibilidad. Elementos que solemos estudiar en el aula, pero que en situaciones reales pueden marcar una diferencia significativa.

También entendí que el diseño tiene una dimensión humana mucho más profunda de la que imaginaba. No se trata únicamente de crear piezas visuales atractivas, sino de facilitar la comunicación entre las personas, especialmente cuando más lo necesitan.

Hoy, cada proyecto que realizo está influenciado por esa experiencia. Intento diseñar pensando no solo en cómo se ve una pieza, sino también en cómo se entiende, cómo se percibe y cómo puede ayudar a quien la recibe.

Porque después de vivir una situación así, confirmé algo que considero fundamental: el diseño no es solo una cuestión estética. Es, ante todo, una herramienta para conectar, informar y acompañar a las personas.`,
 en:`For a long time I thought that design was, primarily, a tool for communicating ideas in an attractive way. However, a personal experience completely changed my understanding of this profession: living through a war in Israel.

In normal situations, we usually have time to analyze, compare, and process information. But when uncertainty is part of daily life, every second counts. In that context, communication stops being a complement and becomes a necessity.

While living there, I observed how information needed to be clear, fast, and easy to understand. Alerts, safety instructions, and official messages had a very concrete goal: reaching people as effectively as possible. There was no room for confusion or ambiguous interpretations.

As a Digital Graphic Design student, that experience made me reflect on the true impact of our work. Behind every graphic piece there is a person who needs to understand a message. And many times, the success of a design is not measured by how innovative it is, but by how easy it is to understand.

I learned to value even more concepts like visual hierarchy, legibility, information organization, and accessibility — elements we usually study in the classroom, but that in real situations can make a significant difference.

I also understood that design has a much deeper human dimension than I imagined. It is not just about creating visually attractive pieces, but about facilitating communication between people, especially when they need it most.

Today, every project I do is influenced by that experience. I try to design thinking not only about how a piece looks, but also about how it is understood, how it is perceived, and how it can help whoever receives it.

Because after living through a situation like that, I confirmed something I consider fundamental: design is not just an aesthetic matter. It is, above all, a tool to connect, inform, and accompany people.`,
 he:`במשך זמן רב חשבתי שעיצוב הוא, בעיקר, כלי לתקשורת רעיונות בצורה אטרקטיבית. אולם, חוויה אישית שינתה לחלוטין את הבנתי את המקצוע הזה: לחיות מלחמה בישראל.

במצבים נורמליים, בדרך כלל יש לנו זמן לנתח, להשוות ולעבד מידע. אבל כאשר אי-ודאות היא חלק מהחיים היומיומיים, כל שנייה חשובה. בהקשר הזה, תקשורת הופכת מתוספת לצורך.

בזמן שחיתי שם, צפיתי כיצד המידע היה צריך להיות ברור, מהיר וקל להבנה. התראות, הנחיות בטיחות והודעות רשמיות היו להן מטרה מוגדרת מאוד: להגיע לאנשים בצורה היעילה ביותר. לא היה מקום לבלבול או לפרשנויות מעורפלות.

כסטודנטית לעיצוב גרפי דיגיטלי, החוויה הזו גרמה לי לחשוב על ההשפעה האמיתית של עבודתנו. מאחורי כל יצירה גרפית יש אדם שצריך להבין מסר. ולעתים קרובות, הצלחת עיצוב לא נמדדת בכמה הוא חדשני, אלא בכמה קל להבינו.

למדתי להעריך עוד יותר מושגים כמו היררכיה ויזואלית, קריאות, ארגון מידע ונגישות. אלמנטים שאנו לומדים בדרך כלל בכיתה, אך במצבים אמיתיים יכולים לעשות הבדל משמעותי.

הבנתי גם שלעיצוב יש ממד אנושי הרבה יותר עמוק ממה שדמיינתי. לא מדובר רק ביצירת יצירות ויזואליות אטרקטיביות, אלא בהנחלת תקשורת בין אנשים, במיוחד כשהם זקוקים לה ביותר.

כיום, כל פרויקט שאני מבצעת מושפע מהחוויה ההיא. אני מנסה לעצב תוך כדי חשיבה לא רק על איך נראית יצירה, אלא גם על איך היא מובנת, איך היא נתפסת ואיך היא יכולה לעזור למי שמקבל אותה.

כי לאחר שחיתי מצב כזה, אישרתי משהו שאני רואה כיסודי: עיצוב אינו עניין אסתטי בלבד. הוא, קודם כל, כלי לחיבור, ליידוע וללוות אנשים.`}},

{id:1, cat:"uxui", cover:"img/blog/1.webp", featured:true, tags:["Design Systems","UI","Figma"], readTime:"7 min",
 date:{es:"Mayo 2026",en:"May 2026",he:"מאי 2026"},
 title:{es:"Cómo estructurar un Design System escalable",en:"How to Structure a Scalable Design System",he:"כיצד לבנות Design System שניתן להרחבה"},
 excerpt:{es:"Un Design System no es solo una librería de componentes. Es un lenguaje compartido entre diseñadores y desarrolladores que reduce la fricción, acelera la producción y garantiza coherencia visual en cada touchpoint del producto.",
   en:"A Design System is not just a component library. It is a shared language between designers and developers that reduces friction, accelerates production, and ensures visual consistency across every product touchpoint.",
   he:"Design System הוא לא רק ספריית קומפוננטות. הוא שפה משותפת בין מעצבים ומפתחים שמפחיתה חיכוך, מאיצה ייצור ומבטיחה עקביות ויזואלית בכל נקודת מגע במוצר."},
 content:{es:`Un Design System bien construido es la columna vertebral de cualquier producto digital maduro. Va mucho más allá de una librería de componentes: es la fuente única de verdad que une al equipo de diseño con el de desarrollo.

**¿Por qué importa?**

Cuando cada diseñador toma sus propias decisiones de espaciado, color o tipografía, el producto fragmenta su identidad. El usuario percibe inconsistencias, la confianza se erosiona y el equipo pierde tiempo resolviendo ambigüedades que ya deberían estar resueltas.

**Principios clave**

1. **Tokens primero** — Define los valores base (colores, tipografía, espaciado) como tokens antes de construir cualquier componente. Esto permite theming y dark mode sin reescribir nada.
2. **Componentes atómicos** — Sigue la metodología Atomic Design: átomos → moléculas → organismos. Un botón es un átomo. Un formulario de login es un organismo.
3. **Documentación viva** — El Design System muere si no se actualiza. Usa Storybook o Zeroheight para mantener la documentación sincronizada con el código real.
4. **Versionado** — Trata el Design System como un producto con versiones. Usa Semantic Versioning (major.minor.patch) para comunicar cambios al equipo.

**Herramientas recomendadas**

- Figma (Variables + Auto Layout 4.0)
- Tokens Studio para exportar a CSS/JSON
- Storybook para documentación de componentes
- GitHub para control de versiones

El objetivo final no es tener el Design System más completo, sino el más útil. Empieza pequeño, itera rápido.`,
 en:`A well-built Design System is the backbone of any mature digital product. It goes far beyond a component library: it is the single source of truth that unites the design and development teams.

**Why does it matter?**

When each designer makes their own spacing, color, or typography decisions, the product fragments its identity. Users perceive inconsistencies, trust erodes, and the team wastes time resolving ambiguities that should already be settled.

**Key principles**

1. **Tokens first** — Define base values (colors, typography, spacing) as tokens before building any component. This enables theming and dark mode without rewriting anything.
2. **Atomic components** — Follow Atomic Design methodology: atoms → molecules → organisms. A button is an atom. A login form is an organism.
3. **Living documentation** — The Design System dies if it's not updated. Use Storybook or Zeroheight to keep documentation in sync with real code.
4. **Versioning** — Treat the Design System as a versioned product. Use Semantic Versioning (major.minor.patch) to communicate changes to the team.

**Recommended tools**

- Figma (Variables + Auto Layout 4.0)
- Tokens Studio for CSS/JSON export
- Storybook for component documentation
- GitHub for version control

The ultimate goal is not to have the most complete Design System, but the most useful one. Start small, iterate fast.`,
 he:`Design System שנבנה היטב הוא עמוד השדרה של כל מוצר דיגיטלי בוגר. הוא הרבה מעבר לספריית קומפוננטות: הוא מקור האמת היחיד שמאחד את צוותי העיצוב והפיתוח.

**למה זה חשוב?**

כאשר כל מעצב מקבל החלטות משלו לגבי ריווח, צבע או טיפוגרפיה, המוצר מפצל את זהותו. המשתמשים תופסים חוסר עקביות, האמון נשחק והצוות מבזבז זמן בפתרון אי-בהירויות שכבר היו צריכות להיפתר.

**עקרונות מפתח**

1. **טוקנים קודם** — הגדר ערכי בסיס (צבעים, טיפוגרפיה, ריווח) כטוקנים לפני בניית כל קומפוננטה.
2. **קומפוננטות אטומיות** — פעל לפי מתודולוגיית Atomic Design: אטומים → מולקולות → אורגניזמים.
3. **תיעוד חי** — ה-Design System מת אם לא מעדכנים אותו.
4. **גרסאות** — התייחס ל-Design System כמוצר עם גרסאות.

**כלים מומלצים**

- Figma (Variables + Auto Layout 4.0)
- Tokens Studio לייצוא CSS/JSON
- Storybook לתיעוד קומפוננטות
- GitHub לניהול גרסאות

המטרה הסופית היא לא להיות ה-Design System המלא ביותר, אלא השימושי ביותר.`}},

{id:3, cat:"branding", cover:"img/blog/3.webp", featured:true, tags:["Branding","Identidad Visual","Estrategia"], readTime:"9 min",
 date:{es:"Marzo 2026",en:"March 2026",he:"מרץ 2026"},
 title:{es:"Branding para startups: identidad visual desde cero",en:"Branding for Startups: Visual Identity From Scratch",he:"מיתוג לסטארטאפים: זהות ויזואלית מאפס"},
 excerpt:{es:"Construir una identidad de marca sin presupuesto para un estudio de diseño completo es posible. El proceso estratégico para definir posicionamiento, personalidad y sistema visual desde la primera sesión.",
   en:"Building a brand identity without budget for a full design studio is possible. The strategic process for defining positioning, personality, and visual system from the first session.",
   he:"בניית זהות מותג ללא תקציב לסטודיו עיצוב מלא היא אפשרית. התהליך האסטרטגי להגדרת מיצוב, אישיות ומערכת ויזואלית מהפגישה הראשונה."},
 content:{es:`El branding no es el logo. Es la suma de todas las percepciones que tiene una persona sobre tu marca. El logo es apenas la punta del iceberg.

**Fase 1: Estrategia de marca**

Antes de abrir Illustrator, necesitás responder:

- ¿A quién le hablás? (audiencia ideal)
- ¿Qué problema resolvés de forma única? (propuesta de valor)
- ¿Cómo querés que te perciban? (personalidad de marca)
- ¿Qué palabras NO querés que usen para describirte?

**Fase 2: Moodboard y dirección visual**

Con la estrategia clara, construí un moodboard que capture la esencia visual de la marca.

**Fase 3: Sistema visual**

Un sistema visual mínimo viable incluye:

- Logotipo principal + variantes
- Paleta cromática
- Tipografía
- Recursos gráficos

**Fase 4: Brand Guidelines**

Documentá todo en un brand book. No tiene que ser un PDF de 80 páginas.`,
 en:`Branding is not the logo. It is the sum of all the perceptions a person has about your brand.

**Phase 1: Brand strategy**

Before opening Illustrator, you need to answer:

- Who are you talking to? (ideal audience)
- What problem do you solve uniquely? (value proposition)
- How do you want to be perceived? (brand personality)

**Phase 2: Moodboard and visual direction**

With a clear strategy, build a moodboard that captures the visual essence of the brand.

**Phase 3: Visual system**

A minimum viable visual system includes:

- Main logo + variants
- Color palette
- Typography
- Graphic resources

**Phase 4: Brand Guidelines**

Document everything in a brand book.`,
 he:`מיתוג הוא לא הלוגו. הוא סכום כל התפיסות שיש לאדם לגבי המותג שלך.

**שלב 1: אסטרטגיית מותג**

לפני פתיחת Illustrator, עליך לענות:

- עם מי אתה מדבר?
- איזה בעיה אתה פותר בצורה ייחודית?
- איך אתה רוצה שיתפסו אותך?

**שלב 2: Moodboard וכיוון ויזואלי**

עם אסטרטגיה ברורה, בנה moodboard שלוכד את המהות הויזואלית של המותג.

**שלב 3: מערכת ויזואלית**

מערכת ויזואלית מינימלית כוללת: לוגו, פלטת צבעים, טיפוגרפיה, משאבים גרפיים.

**שלב 4: Brand Guidelines**

תעד הכל ב-brand book.`}},

{id:6, cat:"diseno", cover:"img/blog/6.webp", tags:["UX","UI","Estrategia"], readTime:"5 min",
 date:{es:"Mayo 2026",en:"May 2026",he:"מאי 2026"},
 title:{es:"Diseño inclusivo: la estética al servicio de la función",en:"Inclusive Design: Aesthetics in Service of Function",he:"עיצוב אינקלוסיבי: אסתטיקה בשירות הפונקציה"},
 excerpt:{es:"La accesibilidad no es un gesto ético; es una decisión de negocio. Una interfaz accesible amplía el mercado total direccionable y mejora el SEO. El diseño inclusivo es, simplemente, buen diseño.",
   en:"Accessibility is not an ethical gesture; it is a business decision. An accessible interface expands the total addressable market and improves SEO. Inclusive design is, simply, good design.",
   he:"נגישות אינה מחווה אתית; היא החלטה עסקית."},
 content:{es:`Existe la creencia errónea de que diseñar para la accesibilidad hace que las interfaces sean aburridas. La realidad es que el diseño inclusivo es, simplemente, buen diseño.

**La empatía como motor de conversión**

La accesibilidad amplía el mercado total direccionable y mejora el SEO.

**Puntos críticos de control**

**Ratio de contraste:** Asegurar que el texto sea legible sobre fondos cromáticos.

**Jerarquía tipográfica:** Usar el tamaño y el peso para guiar el ojo de manera lógica.

**Áreas de interacción:** Diseñar botones y enlaces fáciles de accionar en todos los dispositivos.`,
 en:`There is a mistaken belief that designing for accessibility makes interfaces boring. The reality is that inclusive design is, simply, good design.

**Empathy as a conversion driver**

An accessible interface expands the total addressable market and improves SEO.

**Critical control points**

**Contrast ratio:** Ensure text is readable on chromatic backgrounds.

**Typographic hierarchy:** Use size and weight to guide the eye logically.

**Interaction areas:** Design buttons and links easy to activate on all devices.`,
 he:`קיימת אמונה שגויה שעיצוב לנגישות גורם לממשקים להיות משעממים. המציאות היא שעיצוב אינקלוסיבי הוא, פשוט, עיצוב טוב.

**אמפתיה כמנוע המרות**

ממשק נגיש מרחיב את השוק הכולל ומשפר SEO.

**נקודות בקרה קריטיות**

**יחס ניגודיות:** הבטח שהטקסט קריא על רקעים כרומטיים.

**היררכיה טיפוגרפית:** השתמש בגודל ובמשקל להנחיית העין.

**אזורי אינטראקציה:** עצב כפתורים וקישורים שקל להפעיל בכל המכשירים.`}},

];

const BLOG_CATS = {
  es: { diseno: "Diseño", branding: "Branding", uxui: "UX/UI", reflexion: "Reflexión" },
  en: { diseno: "Design", branding: "Branding", uxui: "UX/UI", reflexion: "Reflection" },
  he: { diseno: "עיצוב", branding: "מיתוג", uxui: "UX/UI", reflexion: "הרהורים" }
};
