import { en, type Content } from "./en";

export const fr: Content = {
  media: "en",
  locale: "fr_FR",
  title: "Cashdot : notez vos dépenses en deux touches",
  description:
    "Touchez deux fois le dos de votre iPhone, répondez à quatre questions rapides et votre dépense est enregistrée. Voyez tout le mois en points. Sans inscription, sans publicité, sans connexion bancaire.",
  skip: "Aller au contenu",
  menu: "Menu principal",
  languages: "Langue",
  ask: { question: "On continue en français\u00a0?", yes: "Oui" },
  nav: [
    { label: "Le mois", href: "#month" },
    { label: "Fonctions", href: "#features" },
    { label: "Configurer", href: "#back-tap" },
    { label: "Tarifs", href: "#pricing" },
    { label: "Questions", href: "#faq" },
  ],
  cta: { store: "Télécharger dans l’App Store", soon: "Bientôt dans l’App Store", how: "Comment ça marche" },
  hero: {
    ...en.hero,
    title: "De petites dépenses.\nUne grosse surprise.",
    sub: "Un café, un en-cas, un taxi. Une par une, on les remarque à peine, mais elles s’additionnent. Notez-les dans Cashdot et voyez où va votre argent avant la fin du mois.",
    note: "Utilisation gratuite. Sans inscription ni publicité.",
    demo: "Démonstration : deux touches au dos de l’iPhone ouvrent quatre questions, puis la dépense apparaît dans l’app.",
  },
  month: {
    label: "Ce que Cashdot vous montre",
    dots: {
      title: ["Voyez le mois en", "points"],
      text: "Chaque jour est un point qui grandit quand les petites dépenses s’accumulent. Touchez-le pour voir ce jour.",
      amounts: en.month.dots.amounts,
    },
    where: {
      title: ["Où est passé", "l’argent\u00a0?"],
      text: "Voici la réponse. Les catégories sont classées de la plus grande à la plus petite et comparées au même moment du mois dernier.",
      percent: (n: number) => `${n}\u00a0%`,
      category: "pour les loisirs",
    },
  },
  features: {
    title: "Le reste sait se faire discret",
    pro: "Pro",
    items: [
      { clip: "add", title: "Le montant d’abord.", text: "Le pavé numérique est prêt dès l’ouverture. Écrivez «\u00a0Flat white\u00a0» et la catégorie café est choisie pour vous.", align: "bottom", wide: true },
      { clip: "budget", title: "Fixez une limite au mois.", text: "Voyez ce qu’il reste à chaque ouverture de l’app, pas une fois le mois terminé.", align: "bottom", pro: true },
      { clip: "search", title: "Retrouvez chaque dépense.", text: "Cherchez par titre ou catégorie dans tous les mois.", align: "top" },
      { clip: "dark", title: "Clair ou sombre.", text: "Suivez le système ou choisissez votre style.", align: "top", wide: true },
    ],
    facts: [
      { title: "20 devises", text: "Dont l’euro et le franc suisse. L’app est pour l’instant en anglais et en turc." },
      { title: "Vos propres catégories", text: "Donnez-leur un nom, une icône et une couleur.", pro: true },
      { title: "Export CSV", text: "Emportez vos dépenses dans n’importe quel tableur.", pro: true },
    ],
  },
  setup: {
    title: "Un seul réglage.\nEnsuite, touchez.",
    intro: "«\u00a0Toucher le dos de l’appareil\u00a0» fait partie d’iOS. Reliez-le à Cashdot en trois étapes.",
    steps: [
      { title: "Créez un raccourci", text: "Ouvrez Raccourcis, créez-en un nouveau et ajoutez «\u00a0Log an expense\u00a0» de Cashdot. Laissez les champs vides." },
      { title: "Ouvrez le réglage", text: "Dans Réglages, allez dans Accessibilité, Toucher, puis Toucher le dos de l’appareil." },
      { title: "Choisissez Toucher deux fois", text: "Sélectionnez votre nouveau raccourci. Deux touches lancent désormais les questions." },
    ],
    also: "Vous préférez autre chose\u00a0? Associez le même raccourci au bouton Action.",
  },
  pricing: {
    title: "Noter ses dépenses reste gratuit",
    sub: "Pro aide à anticiper. Payez chaque mois ou une seule fois.",
    plans: [
      { name: "Gratuit", price: "$0", period: "", features: ["Dépenses illimitées", "Toucher le dos de l’appareil", "Calendrier de points", "Répartition par catégorie"] },
      { name: "Pro mensuel", price: "$4.99", period: "par mois", features: ["Tout le contenu gratuit", "Budget mensuel", "Tendance sur six mois et modes de paiement", "Vos propres catégories", "Export CSV"] },
      { name: "Pro à vie", price: "$24.99", period: "une fois", tag: "Sans abonnement", features: ["Tout le contenu de Pro mensuel", "Un seul paiement, aucun renouvellement"] },
    ],
    note: "Prix américains. L’App Store affiche le prix de votre pays. Les paiements sont gérés par Apple.",
  },
  faq: {
    title: "Questions",
    contact: "Écrivez-nous",
    items: [
      { q: "Cashdot se connecte-t-il à ma banque\u00a0?", a: "Non. Vous saisissez chaque dépense vous-même, sans partager d’accès bancaire. Deux touches au dos du téléphone suffisent pour commencer." },
      { q: "Faut-il un compte\u00a0?", a: "Non. Cashdot ne demande ni nom, ni e-mail, ni numéro de téléphone. Ouvrez l’app et commencez." },
      { q: "L’app est-elle en français\u00a0?", a: "Pas encore. Elle est pour l’instant disponible en anglais et en turc." },
      { q: "Sur quels iPhone fonctionne-t-elle\u00a0?", a: "Sur tout iPhone équipé d’iOS 18 ou d’une version ultérieure." },
      { q: "Est-ce que cela marche avec une coque\u00a0?", a: "Oui, avec la plupart. Une coque très épaisse peut gêner la détection." },
      { q: "Puis-je annuler la formule mensuelle\u00a0?", a: "Oui, à tout moment dans les réglages de l’App Store. L’option à vie est un paiement unique, sans renouvellement." },
    ],
  },
  end: { title: "Une fin de mois\nsans surprise.", rights: "Tous droits réservés.", privacy: "Confidentialité", contact: "Contact", footer: "Pied de page" },
};
