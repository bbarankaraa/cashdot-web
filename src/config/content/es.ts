import { en, type Content } from "./en";

export const es: Content = {
  media: "en",
  locale: "es_ES",
  title: "Cashdot: anota tus gastos con dos toques",
  description:
    "Toca dos veces la parte trasera de tu iPhone, responde cuatro preguntas rápidas y tu gasto queda guardado. Mira todo el mes en puntos. Sin registro, sin anuncios y sin conexión con tu banco.",
  skip: "Ir al contenido",
  menu: "Menú principal",
  languages: "Idioma",
  ask: { question: "¿Continuamos en español?", yes: "Sí" },
  nav: [
    { label: "El mes", href: "#month" },
    { label: "Funciones", href: "#features" },
    { label: "Tocar atrás", href: "#back-tap" },
    { label: "Precios", href: "#pricing" },
    { label: "Preguntas", href: "#faq" },
  ],
  cta: { store: "Descargar en el App Store", soon: "Muy pronto en el App Store", how: "Cómo funciona" },
  hero: {
    ...en.hero,
    title: "Eran gastos pequeños.\nHasta fin de mes.",
    sub: "Un café, algo de picar, un taxi. Uno por uno casi no se notan, pero se van sumando. Anótalos en Cashdot y mira adónde va tu dinero antes de que acabe el mes.",
    note: "Uso gratuito. Sin registro y sin anuncios.",
    demo: "Demostración: dos toques en la parte trasera del iPhone abren cuatro preguntas y el gasto aparece en la app.",
  },
  month: {
    label: "Lo que te muestra Cashdot",
    dots: {
      title: ["Mira el mes en", "puntos"],
      text: "Cada día es un punto que crece a medida que se suman los gastos pequeños. Toca uno para ver ese día.",
      amounts: en.month.dots.amounts,
    },
    where: {
      title: ["¿En qué se fue", "el dinero?"],
      text: "Aquí está la respuesta. Las categorías van de mayor a menor y se comparan con el mismo momento del mes anterior.",
      percent: (n: number) => `${n}\u00a0%`,
      category: "se fue en ocio",
    },
  },
  features: {
    title: "Lo demás no estorba",
    pro: "Pro",
    items: [
      { clip: "add", title: "Primero, el importe.", text: "El teclado numérico está listo al abrir. Escribe «Flat white» y se elige la categoría de café por ti.", align: "bottom", wide: true },
      { clip: "budget", title: "Ponle un límite al mes.", text: "Mira cuánto te queda cada vez que abres la app, no cuando ya acabó el mes.", align: "bottom", pro: true },
      { clip: "search", title: "Encuentra cualquier gasto.", text: "Busca por título o categoría en todos los meses.", align: "top" },
      { clip: "dark", title: "Claro u oscuro.", text: "Sigue al sistema o elige tu estilo.", align: "top", wide: true },
    ],
    facts: [
      { title: "20 monedas", text: "Incluidos el euro y el peso mexicano. Por ahora la app está en inglés y turco." },
      { title: "Tus propias categorías", text: "Ponles nombre y elige un icono y un color.", pro: true },
      { title: "Exportación CSV", text: "Lleva tus gastos a cualquier hoja de cálculo.", pro: true },
    ],
  },
  setup: {
    title: "Configúralo una vez.\nDespués, solo toca.",
    intro: "Tocar atrás viene incluido en iOS. Conéctalo a Cashdot en tres pasos.",
    steps: [
      { title: "Crea un atajo", text: "Abre Atajos, crea uno nuevo y añade «Log an expense» de Cashdot. Deja los campos vacíos." },
      { title: "Abre Tocar atrás", text: "En Ajustes del iPhone, ve a Accesibilidad, Tocar y luego Tocar atrás." },
      { title: "Elige Doble toque", text: "Selecciona tu nuevo atajo. Desde ahora, dos toques abren las preguntas." },
    ],
    also: "¿Prefieres otra forma? Asigna el mismo atajo al botón de acción.",
  },
  pricing: {
    title: "Anotar gastos siempre es gratis",
    sub: "Pro es para quien quiere planificar. Paga cada mes o una sola vez.",
    plans: [
      { name: "Gratis", price: "$0", period: "", features: ["Gastos ilimitados", "Tocar atrás", "Calendario de puntos", "Desglose por categorías"] },
      { name: "Pro mensual", price: "$4.99", period: "al mes", features: ["Todo lo de Gratis", "Presupuesto mensual", "Tendencia de seis meses y formas de pago", "Tus propias categorías", "Exportación CSV"] },
      { name: "Pro de por vida", price: "$24.99", period: "una vez", tag: "Sin suscripción", features: ["Todo lo de Pro mensual", "Un solo pago, sin renovaciones"] },
    ],
    note: "Precios en dólares para EE. UU. El App Store muestra el precio de tu país. Apple gestiona los pagos.",
  },
  faq: {
    title: "Preguntas",
    contact: "Escríbenos",
    items: [
      { q: "¿Cashdot se conecta a mi banco?", a: "No. Anotas cada gasto tú, así que no tienes que compartir tu acceso bancario. Con dos toques en la parte trasera es rápido." },
      { q: "¿Necesito una cuenta?", a: "No. Cashdot no te pide nombre, correo ni teléfono. Ábrela y empieza." },
      { q: "¿La app está en español?", a: "Todavía no. Por ahora está en inglés y turco." },
      { q: "¿En qué iPhone funciona?", a: "En cualquier iPhone con iOS 18 o posterior." },
      { q: "¿Funciona con funda?", a: "Sí, con la mayoría. Una funda muy gruesa puede dificultar que se detecten los toques." },
      { q: "¿Puedo cancelar el plan mensual?", a: "Sí, cuando quieras, en los ajustes del App Store. La opción de por vida es un solo pago y nunca se renueva." },
    ],
  },
  end: { title: "Un fin de mes\nsin sorpresas.", rights: "Todos los derechos reservados.", privacy: "Privacidad", contact: "Contacto", footer: "Pie de página" },
};
