export const en = {
  media: "en",
  locale: "en_US",
  title: "Cashdot: expense tracking with two taps",
  description:
    "Tap the back of your iPhone twice, answer four quick questions and your expense is saved. See the whole month in dots. No sign-up, no ads, no bank connection.",
  skip: "Skip to content",
  menu: "Main menu",
  languages: "Language",
  ask: { question: "Continue in English?", yes: "Yes" },
  nav: [
    { label: "The month", href: "#month" },
    { label: "Features", href: "#features" },
    { label: "Back Tap", href: "#back-tap" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
  cta: { store: "Download on the App Store", soon: "Coming soon to the App Store", how: "See how it works" },
  hero: {
    title: "It was just a coffee.\nThen the month ended.",
    sub: "A snack, a ride, another coffee. You barely notice them one by one, but they add up. Log them in Cashdot and see where your money goes before the month is over.",
    note: "Free to use. No sign-up, no ads.",
    demo: "Demo: two taps on the back of the iPhone open four questions, then the expense appears in the app.",
    saved: "Saved",
    savedLine: "$6.50 · Coffee",
    questions: [
      { q: "What did you buy?", a: "Flat white" },
      { q: "How much was it?", a: "6.50" },
      { q: "Which category?", a: "Coffee" },
      { q: "How did you pay?", a: "Debit card" },
    ],
  },
  month: {
    label: "What Cashdot shows you",
    dots: {
      title: ["See the month in", "dots"],
      text: "Each day is a dot, and it grows as the small stuff adds up. Tap one to see that day.",
      amounts: ["$6.75", "$62.40", "$247.25"],
    },
    where: {
      title: ["Where did it", "all go?"],
      text: "Here is the answer. Categories are sorted from biggest to smallest and compared with the same point last month.",
      percent: (n: number) => `${n}%`,
      category: "went to fun",
    },
  },
  features: {
    title: "Everything else stays out of your way",
    pro: "Pro",
    items: [
      { clip: "add", title: "Type the amount first.", text: "The keypad is ready when the sheet opens. Write “Flat white” and Coffee is picked for you.", align: "bottom", wide: true },
      { clip: "budget", title: "Give the month a limit.", text: "See what is left every time you open the app, not when the month is over.", align: "bottom", pro: true },
      { clip: "search", title: "Find any expense.", text: "Search by title or category across every month.", align: "top" },
      { clip: "dark", title: "Light or dark.", text: "Follow the system or choose your own look.", align: "top", wide: true },
    ],
    facts: [
      { title: "Two languages", text: "Use the app in English or Turkish, with 20 currencies to choose from." },
      { title: "Your own categories", text: "Name them, then pick an icon and a color.", pro: true },
      { title: "CSV export", text: "Take your expenses to any spreadsheet.", pro: true },
    ],
  },
  setup: {
    title: "Set it up once.\nThen just tap.",
    intro: "Back Tap is built into iOS. Connect it to Cashdot in three steps; the app walks you through them too.",
    steps: [
      { title: "Make a shortcut", text: "Open Shortcuts, create a new one and add “Log an expense” from Cashdot. Leave the fields empty." },
      { title: "Open Back Tap", text: "In iPhone Settings, go to Accessibility, Touch, then Back Tap." },
      { title: "Choose Double Tap", text: "Pick your new shortcut. From now on, two taps start the questions." },
    ],
    also: "Prefer another way in? Ask Siri to “Log an expense in Cashdot”, or put the shortcut on the Action button.",
  },
  pricing: {
    title: "Logging is free, always",
    sub: "Pro is for planning ahead. Pay monthly or once.",
    plans: [
      { name: "Free", price: "$0", period: "", features: ["Unlimited expenses", "Back Tap and Siri", "Dot calendar", "Category breakdown"] },
      { name: "Pro monthly", price: "$4.99", period: "a month", features: ["Everything in Free", "Monthly budget", "Six-month trend and payment breakdown", "Your own categories", "CSV export"] },
      { name: "Pro lifetime", price: "$24.99", period: "once", tag: "No subscription", features: ["Everything in Pro monthly", "One payment, no renewals"] },
    ],
    note: "US prices. The App Store shows the price for your country. Payments are handled by Apple.",
  },
  faq: {
    title: "Questions",
    contact: "Write to us",
    items: [
      { q: "Does Cashdot connect to my bank?", a: "No. You enter each expense yourself, so there is no bank login to share. Two taps on the back of the phone keep it quick." },
      { q: "Do I need an account?", a: "No. Cashdot does not ask for your name, email or phone number. Open it and start." },
      { q: "Which iPhones does it work on?", a: "Any iPhone running iOS 18 or later." },
      { q: "What if Back Tap does not suit me?", a: "Use the plus button in the app, ask Siri, or put the same shortcut on the Action button. They all save to the same place." },
      { q: "Does Back Tap work with a case on?", a: "It works with most cases. A very thick one can make taps harder to detect." },
      { q: "Can I cancel the monthly plan?", a: "Yes, at any time in your App Store settings. The lifetime option is a single payment and never renews." },
    ],
  },
  end: { title: "End this month\nwithout a surprise.", rights: "All rights reserved.", privacy: "Privacy", contact: "Contact", footer: "Footer" },
};

export type Content = typeof en;
