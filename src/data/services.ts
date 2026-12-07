// Content for the service landing pages under /leistungen/<slug>.
// Each page targets one competence + "Bern", so Google can rank it for
// searches like "Webseite erstellen Bern" instead of only for brand names.

export interface ServiceItem {
  title: string;
  text: string;
}

export interface ServiceReference {
  title: string;
  url: string;
  text: string;
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  /** Short name, used in navigation, footer and cards. */
  name: string;
  /** Name used in the Service structured data. */
  schemaName: string;
  icon: string;
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  intro: string[];
  offer: ServiceItem[];
  references: ServiceReference[];
  faq: ServiceFaq[];
}

export const services: Service[] = [
  {
    slug: 'webseite-erstellen-bern',
    name: 'Webseiten',
    schemaName: 'Webseite erstellen lassen in Bern',
    icon: 'design.webp',
    title: 'Webseite erstellen lassen in Bern – für KMU, Startups & Vereine | sidefyn',
    description:
      'Neue Webseite für dein KMU, Startup oder deinen Verein in Bern: modern, schnell, mobil optimiert und gut bei Google auffindbar. Persönlich, unkompliziert und fair budgetiert.',
    eyebrow: 'Webdesign & Webentwicklung in Bern',
    heading: 'Webseite erstellen lassen in Bern',
    intro: [
      'Deine Webseite ist deine Visitenkarte im Internet. Ich gestalte und entwickle professionelle, moderne Webseiten für KMU, Startups und Vereine in Bern und der ganzen Schweiz: responsiv, schnell und so gebaut, dass sie bei Google gefunden wird.',
      'Bei mir hast du keine Agentur mit Projektleitung, Account Manager und langen Wartezeiten, sondern direkt mich als Ansprechpartner. Ich bin Webentwickler aus Bern und setze seit 2012 mit sidefyn Webauftritte um, von der einfachen Visitenkarte in wenigen Tagen bis zum mehrsprachigen Auftritt mit Onlineshop.',
    ],
    offer: [
      { title: 'Firmenwebseite', text: 'Professionelle Unternehmenswebseiten, die deine Marke und Werte überzeugend präsentieren.' },
      { title: 'Landing Pages', text: 'Zielgerichtete Seiten für Kampagnen, Produkte oder Events, auf Anfragen und Verkäufe optimiert.' },
      { title: 'Onlineshop', text: 'Vom kleinen Shop bis zum B2B- und B2C-Verkauf mit Zahlungsarten und Versandanbindung, zum Beispiel mit Shopify oder WordPress.' },
      { title: 'Mehrsprachige Webseiten', text: 'Webseiten auf Deutsch, Französisch, Englisch oder in weiteren Sprachen für deine Zielgruppen.' },
      { title: 'Redesign', text: 'Deine Webseite ist in die Jahre gekommen? Ich erneuere Design und Technik, ohne dass du deine Google-Platzierungen verlierst.' },
      { title: 'Hosting & Wartung', text: 'Zuverlässiges Hosting in der Schweiz und laufende Wartung, damit du dich um nichts kümmern musst.' },
    ],
    references: [
      { title: 'boat2bag', url: '/projekte/boat2bag/', text: 'Zweisprachiger Shopify-Auftritt für einen Berner Verein, fürs Handy gemacht und mit eigenem Weg für Firmen.' },
      { title: 'Aare Fundbüro', url: '/projekte/aare-fundbuero/', text: 'Vom ersten Gespräch bis zur fertigen Webseite in weniger als zwei Tagen.' },
      { title: 'Matte Brennerei', url: '/projekte/matte-brennerei/', text: 'Onlineshop für B2B und B2C aus der Berner Matte, mit Event-Verwaltung und Versandanbindung.' },
    ],
    faq: [
      { q: 'Was kostet eine Webseite?', a: 'Das hängt vom Umfang ab. Eine einfache Visitenkarte ist schnell und günstig umgesetzt, ein mehrsprachiger Auftritt mit Shop braucht mehr. Ich arbeite ab CHF 150.– pro Stunde, nach Aufwand oder mit fixem Angebot pro Projekt. Nach einem kurzen, kostenlosen Gespräch bekommst du eine klare Schätzung.' },
      { q: 'Wie schnell ist meine Webseite online?', a: 'Eine einfache Webseite kann in wenigen Tagen live sein, das Aare Fundbüro war in weniger als zwei Tagen fertig. Grössere Projekte plane ich mit dir in Etappen.' },
      { q: 'Wird meine Webseite bei Google gefunden?', a: 'Ja, saubere Technik, schnelle Ladezeiten, strukturierte Daten und gute Texte gehören bei mir zu jeder Webseite dazu. So wirst du auch für Suchen wie «dein Angebot + Bern» gefunden.' },
      { q: 'Arbeitest du nur in Bern?', a: 'Ich sitze in Bern und arbeite gerne mit Kundinnen und Kunden aus der Region. Viele Projekte laufen aber auch problemlos remote mit Firmen aus der ganzen Schweiz.' },
    ],
  },
  {
    slug: 'webapplikation-app-entwicklung-bern',
    name: 'Webapplikationen & Apps',
    schemaName: 'Webapplikation und App Entwicklung in Bern',
    icon: 'cms.webp',
    title: 'Webapplikation & App Entwicklung in Bern | sidefyn',
    description:
      'Individuelle Webapplikationen und Apps für iOS und Android aus Bern: von der Idee bis zum Betrieb. Full-Stack-Entwicklung mit über 10 Jahren Erfahrung, persönlich und pragmatisch.',
    eyebrow: 'Softwareentwicklung in Bern',
    heading: 'Webapplikationen & Apps entwickeln lassen in Bern',
    intro: [
      'Du hast eine Idee für eine Plattform, ein internes Tool oder eine App? Ich entwickle individuelle Webapplikationen und mobile Apps für iOS und Android, von der ersten Skizze über den Prototyp bis zum stabilen Betrieb.',
      'Als ursprünglicher Full-Stack Engineer und heute Lead Product Manager bei FAIRTIQ verbinde ich Technik und Produktdenken. Für DV Bern AG habe ich kitAdmin gebaut, eine Kita-Verwaltungssoftware, die über 140 Kitas in der Schweiz täglich nutzen. Mit aaremarzili betreibe ich selbst eine Web-App und native Apps mit über 200\'000 Nutzer:innen pro Jahr.',
    ],
    offer: [
      { title: 'Webapplikationen nach Mass', text: 'Ich designe und entwickle deine Applikation genau nach deinen Anforderungen, skalierbar und wartbar.' },
      { title: 'Mobile Apps für iOS & Android', text: 'Native Apps aus einer gemeinsamen Codebase, inklusive Veröffentlichung im App Store und auf Google Play.' },
      { title: 'Prototypen & MVPs', text: 'Schnell etwas in den Händen haben, das du mit echten Nutzenden testen kannst, ideal für Startups.' },
      { title: 'Plugins & Erweiterungen', text: 'Erweiterungen für bestehende Systeme wie WordPress oder Shopify, wenn Standardlösungen nicht reichen.' },
      { title: 'Hosting, Betrieb & Wartung', text: 'Ich kümmere mich um Hosting, Updates und Weiterentwicklung deiner Applikation.' },
    ],
    references: [
      { title: 'Aaremarzili', url: '/projekte/aaremarzili/', text: 'Webseite und native Apps aus einer Codebase, 5.0 Sterne auf Google Play und über 200\'000 Nutzer:innen pro Jahr.' },
      { title: 'EventAdmin', url: '/projekte/eventadmin/', text: 'Open-Source-WordPress-Plugin für Helferplanung, mit über 50 aktiven Installationen.' },
      { title: 'Binoxxo Pro', url: '/projekte/binoxxo-pro/', text: 'Mobile App, in wenigen Stunden mit KI entwickelt: Zeitungsrätsel fotografieren und am Handy lösen.' },
    ],
    faq: [
      { q: 'Webapplikation oder App, was brauche ich?', a: 'Oft reicht eine Webapplikation, die auf allen Geräten im Browser läuft. Wenn du Push-Nachrichten, Offline-Nutzung oder eine Präsenz im App Store brauchst, lohnt sich eine App. Ich berate dich ehrlich, was für dein Vorhaben sinnvoll ist.' },
      { q: 'Kannst du auch eine bestehende Applikation übernehmen?', a: 'Ja. Ich analysiere den bestehenden Code, stabilisiere ihn und entwickle ihn weiter, so wie ich es 2015 mit aaremarzili.info gemacht habe.' },
      { q: 'Wie läuft ein Projekt ab und was kostet es?', a: 'Wir starten mit einem kostenlosen Gespräch, dann folgt ein klares Angebot, ab CHF 150.– pro Stunde oder als Fixpreis für dein Projekt. Ich entwickle in kurzen Etappen, damit du früh etwas siehst und mitreden kannst.' },
    ],
  },
  {
    slug: 'automatisierung-digitalisierung-bern',
    name: 'Automatisierungen',
    schemaName: 'Prozessautomatisierung und Digitalisierung für KMU in Bern',
    icon: 'beratung.webp',
    title: 'Automatisierung & Digitalisierung für KMU in Bern | sidefyn',
    description:
      'Repetitive Arbeit automatisieren: Prozessautomatisierung, API-Integrationen und Digitalisierung für KMU und Vereine in Bern. Spart Zeit, Nerven und Kosten.',
    eyebrow: 'Digitalisierung für KMU in Bern',
    heading: 'Automatisierung & Digitalisierung für KMU in Bern',
    intro: [
      'Manuelle, repetitive Prozesse kosten Zeit und Nerven: Daten von einem System ins andere abtippen, Bestellungen von Hand weiterleiten, Excel-Listen pflegen. Ich analysiere deine Abläufe und automatisiere sie, von einfachen Skripten bis zu Integrationen zwischen verschiedenen Systemen und Schnittstellen (APIs).',
      'Als Entwickler aus Bern begleite ich KMU, Startups und Vereine bei der Digitalisierung, pragmatisch und ohne grosses Projekt-Overhead. Ziel ist immer, dass du mehr Zeit für das Wesentliche hast.',
    ],
    offer: [
      { title: 'Prozessautomatisierung', text: 'Automatisierung von wiederkehrenden Aufgaben und Geschäftsprozessen.' },
      { title: 'API-Integrationen', text: 'Verbindung von Onlineshop, Buchhaltung, CRM, Versand und anderen Tools über Schnittstellen.' },
      { title: 'Daten-Pipelines', text: 'Automatischer Datentransfer und -verarbeitung zwischen Systemen, zuverlässig und nachvollziehbar.' },
      { title: 'Workflow-Optimierung', text: 'Analyse und Vereinfachung bestehender Abläufe, bevor überhaupt etwas programmiert wird.' },
    ],
    references: [
      { title: 'Matte Brennerei', url: '/projekte/matte-brennerei/', text: 'Kompletter Verkauf automatisiert, bis zur Anbindung an einen Verpackungs- und Versanddienstleister.' },
      { title: 'Aaremarzili', url: '/projekte/aaremarzili/', text: 'Fast vollständig automatisiert, von der Datenerfassung an über 70 Messstationen bis zur Vorhersage.' },
      { title: 'EventAdmin', url: '/projekte/eventadmin/', text: 'Helferplanung für Events digitalisiert: Freiwillige wählen ihre Schichten selbst.' },
    ],
    faq: [
      { q: 'Lohnt sich Automatisierung auch für kleine Firmen?', a: 'Gerade für kleine Teams. Wenn jemand jede Woche Stunden mit derselben Routinearbeit verbringt, rechnet sich eine Automatisierung oft schon nach wenigen Monaten.' },
      { q: 'Welche Tools kannst du verbinden?', a: 'Fast alles, was eine Schnittstelle hat: Onlineshops, Buchhaltungs- und CRM-Systeme, Google Workspace, Microsoft 365, Zahlungsanbieter und mehr. Wo es keine Schnittstelle gibt, finden wir oft trotzdem einen Weg.' },
      { q: 'Wie fangen wir an, und was kostet es?', a: 'Mit einem kurzen, kostenlosen Gespräch, in dem du mir zeigst, wo es heute hakt. Danach schlage ich dir die Automatisierung vor, die am meisten bringt. Ich arbeite ab CHF 150.– pro Stunde oder mit fixem Angebot pro Fall.' },
    ],
  },
  {
    slug: 'ki-beratung-bern',
    name: 'KI-Beratung',
    schemaName: 'KI-Beratung und KI-Integration in Bern',
    icon: 'resp.webp',
    title: 'KI-Beratung & KI-Integration in Bern – ChatGPT, Claude & Co. | sidefyn',
    description:
      'KI sinnvoll einsetzen: Beratung, Chatbots und LLM-Integration (ChatGPT, Claude) für KMU, Startups und Vereine in Bern. Praxisnah, ohne Buzzwords.',
    eyebrow: 'Künstliche Intelligenz in Bern',
    heading: 'KI-Beratung & KI-Integration in Bern',
    intro: [
      'Künstliche Intelligenz ist kein Buzzword, sondern ein Werkzeug. Ich helfe dir, KI gezielt in deine Produkte und Prozesse zu integrieren: von intelligenten Chatbots und Lösungen mit grossen Sprachmodellen (LLMs) wie ChatGPT oder Claude bis zu automatisierten Auswertungen.',
      'LLMs, Claude Code und ChatGPT setze ich selbst täglich ein. Die App Binoxxo Pro habe ich komplett am Handy mit Claude entwickelt, und den Berner Verein boat2bag begleite ich auf dem Weg zur KI-nativen Organisation. Diese Erfahrung aus der Praxis gebe ich dir in Bern und remote weiter.',
    ],
    offer: [
      { title: 'KI-Strategie & Beratung', text: 'Gemeinsam finden wir heraus, wo KI in deinem Unternehmen wirklich hilft, und wo nicht.' },
      { title: 'LLM-Integration', text: 'Einbindung grosser Sprachmodelle wie GPT oder Claude in deine Webseite, App oder internen Tools.' },
      { title: 'Intelligente Chatbots', text: 'Massgeschneiderte Assistenten für Kundenservice, interne Prozesse oder Produkte.' },
      { title: 'Wissen strukturieren', text: 'Wissen, das bisher nur in Köpfen steckt, für alle zugänglich machen, damit Team und KI damit arbeiten können.' },
      { title: 'Datenanalyse mit KI', text: 'Automatische Auswertung und Interpretation deiner Daten.' },
    ],
    references: [
      { title: 'boat2bag', url: '/projekte/boat2bag/', text: 'Begleitung eines Berner Vereins auf dem Weg zur KI-nativen Organisation.' },
      { title: 'Binoxxo Pro', url: '/projekte/binoxxo-pro/', text: 'Eine mobile App, komplett am Handy mit Claude entwickelt.' },
      { title: 'Aaremarzili', url: '/projekte/aaremarzili/', text: 'KI-gestützt und datengetrieben, mit Feature Flags und A/B-Testing.' },
    ],
    faq: [
      { q: 'Was kostet eine KI-Beratung?', a: 'Beratung und Umsetzung gibt es ab CHF 150.– pro Stunde, fallweise auch als fixes Angebot. Das erste Gespräch ist kostenlos.' },
      { q: 'Ist KI für mein KMU überhaupt relevant?', a: 'Sehr wahrscheinlich, aber nicht überall. Typische Einsatzgebiete sind Texte und Offerten, Kundenanfragen, interne Wissenssuche und Auswertungen. Ich zeige dir konkret, wo sich der Einsatz lohnt.' },
      { q: 'Was ist mit Datenschutz?', a: 'Den klären wir von Anfang an. Je nach Anwendungsfall wählen wir Anbieter und Einstellungen so, dass deine Daten und die deiner Kundschaft geschützt bleiben.' },
      { q: 'Kann ich KI in meine bestehende Webseite oder App einbauen?', a: 'Meistens ja. Ein Chatbot, eine intelligente Suche oder automatische Texte lassen sich oft in bestehende Systeme integrieren, ohne alles neu zu bauen.' },
    ],
  },
];

export const serviceUrl = (slug: string) => `/leistungen/${slug}/`;
