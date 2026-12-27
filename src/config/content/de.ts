import { en, type Content } from "./en";

export const de: Content = {
  media: "en",
  locale: "de_DE",
  title: "Cashdot: Ausgaben mit zweimal Tippen erfassen",
  description:
    "Tippe zweimal auf die Rückseite deines iPhones, beantworte vier kurze Fragen und deine Ausgabe ist gespeichert. Sieh den ganzen Monat in Punkten. Keine Anmeldung, keine Werbung, keine Bankverbindung.",
  skip: "Zum Inhalt",
  menu: "Hauptmenü",
  languages: "Sprache",
  ask: { question: "Auf Deutsch weitermachen?", yes: "Ja" },
  nav: [
    { label: "Der Monat", href: "#month" },
    { label: "Funktionen", href: "#features" },
    { label: "Einrichten", href: "#back-tap" },
    { label: "Preise", href: "#pricing" },
    { label: "Fragen", href: "#faq" },
  ],
  cta: { store: "Im App Store laden", soon: "Bald im App Store", how: "So funktioniert es" },
  hero: {
    ...en.hero,
    title: "Alles nur Kleinkram.\nBis Monatsende.",
    sub: "Ein Kaffee, ein Snack, ein Taxi. Einzeln fällt es kaum auf, doch es summiert sich. Notiere es in Cashdot und sieh, wohin dein Geld geht, bevor der Monat vorbei ist.",
    note: "Kostenlos nutzbar. Keine Anmeldung, keine Werbung.",
    demo: "Demo: Zweimal Tippen auf die Rückseite des iPhones öffnet vier Fragen, danach erscheint die Ausgabe in der App.",
  },
  month: {
    label: "Was Cashdot dir zeigt",
    dots: {
      title: ["Sieh den Monat in", "Punkten"],
      text: "Jeder Tag ist ein Punkt, der wächst, wenn sich Kleinigkeiten summieren. Tippe darauf, um den Tag zu sehen.",
      amounts: en.month.dots.amounts,
    },
    where: {
      title: ["Wo ist das Geld", "geblieben?"],
      text: "Hier ist die Antwort. Kategorien sind nach Größe sortiert und werden mit demselben Zeitpunkt im Vormonat verglichen.",
      percent: (n: number) => `${n}\u00a0%`,
      category: "für Freizeit",
    },
  },
  features: {
    title: "Alles andere hält sich zurück",
    pro: "Pro",
    items: [
      { clip: "add", title: "Zuerst der Betrag.", text: "Die Zifferntasten sind sofort bereit. Schreib „Flat white“ und die Kategorie Kaffee wird für dich gewählt.", align: "bottom", wide: true },
      { clip: "budget", title: "Setz dem Monat ein Limit.", text: "Sieh bei jedem Öffnen, was noch übrig ist, und nicht erst am Monatsende.", align: "bottom", pro: true },
      { clip: "search", title: "Finde jede Ausgabe.", text: "Suche in allen Monaten nach Titel oder Kategorie.", align: "top" },
      { clip: "dark", title: "Hell oder dunkel.", text: "Folge dem System oder wähle selbst.", align: "top", wide: true },
    ],
    facts: [
      { title: "20 Währungen", text: "Auch Euro und Franken. Die App selbst gibt es derzeit auf Englisch und Türkisch." },
      { title: "Eigene Kategorien", text: "Gib ihnen einen Namen, ein Symbol und eine Farbe.", pro: true },
      { title: "CSV-Export", text: "Nimm deine Ausgaben in jede Tabelle mit.", pro: true },
    ],
  },
  setup: {
    title: "Einmal einrichten.\nDann nur noch tippen.",
    intro: "„Auf Rückseite tippen“ ist in iOS eingebaut. In drei Schritten ist es mit Cashdot verbunden.",
    steps: [
      { title: "Kurzbefehl erstellen", text: "Öffne „Kurzbefehle“, erstelle einen neuen und füge „Log an expense“ von Cashdot hinzu. Lass die Felder leer." },
      { title: "Einstellung öffnen", text: "Gehe in den iPhone-Einstellungen zu „Bedienungshilfen“, „Tippen“ und dann „Auf Rückseite tippen“." },
      { title: "Doppeltippen wählen", text: "Wähle deinen neuen Kurzbefehl. Ab jetzt starten zwei Tipper die Fragen." },
    ],
    also: "Lieber anders? Lege denselben Kurzbefehl auf die Aktionstaste.",
  },
  pricing: {
    title: "Ausgaben erfassen bleibt kostenlos",
    sub: "Pro ist für alle, die vorausplanen. Monatlich oder einmalig.",
    plans: [
      { name: "Kostenlos", price: "$0", period: "", features: ["Unbegrenzte Ausgaben", "Auf Rückseite tippen", "Punktekalender", "Aufteilung nach Kategorien"] },
      { name: "Pro monatlich", price: "$4.99", period: "pro Monat", features: ["Alles aus Kostenlos", "Monatsbudget", "Sechs-Monats-Trend und Zahlungsarten", "Eigene Kategorien", "CSV-Export"] },
      { name: "Pro auf Dauer", price: "$24.99", period: "einmalig", tag: "Kein Abo", features: ["Alles aus Pro monatlich", "Eine Zahlung, keine Verlängerung"] },
    ],
    note: "US-Preise. Der App Store zeigt den Preis für dein Land. Die Zahlung läuft über Apple.",
  },
  faq: {
    title: "Fragen",
    contact: "Schreib uns",
    items: [
      { q: "Verbindet sich Cashdot mit meiner Bank?", a: "Nein. Du trägst jede Ausgabe selbst ein und musst keine Bankdaten teilen. Zweimal Tippen auf die Rückseite hält es kurz." },
      { q: "Brauche ich ein Konto?", a: "Nein. Cashdot fragt weder nach Name noch nach E-Mail oder Telefonnummer. Öffnen und loslegen." },
      { q: "Gibt es die App auf Deutsch?", a: "Noch nicht. Die App gibt es derzeit auf Englisch und Türkisch." },
      { q: "Auf welchen iPhones läuft es?", a: "Auf jedem iPhone mit iOS 18 oder neuer." },
      { q: "Funktioniert das Tippen mit Hülle?", a: "Mit den meisten Hüllen ja. Eine sehr dicke Hülle kann die Erkennung erschweren." },
      { q: "Kann ich das Monatsabo kündigen?", a: "Ja, jederzeit in deinen App-Store-Einstellungen. Die Dauerversion ist eine einmalige Zahlung und verlängert sich nie." },
    ],
  },
  end: { title: "Ein Monatsende\nohne Überraschung.", rights: "Alle Rechte vorbehalten.", privacy: "Datenschutz", contact: "Kontakt", footer: "Fußzeile" },
};
