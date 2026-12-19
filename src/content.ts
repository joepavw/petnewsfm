import { validateRecord, type PodcastRecord, type Episode, type Article } from './podcast-record';

export const editorialEmail = 'podcast@napfgespraeche.de';

export const shows = [
  {
    id: 'napfgespraeche',
    name: 'Napfgespräche',
    cover: 'napfgespraeche.webp',
    label: 'Ernährung & Gesundheit',
    description: 'Joe Rahn und Sabine Thöne-Groß über Fütterung, Darmgesundheit und Supplemente für Hunde und Katzen.',
    url: 'https://napfgespraeche.podigee.io/',
  },
  {
    id: 'betreutes-fuettern',
    name: 'Betreutes Füttern',
    cover: 'betreutes-fuettern.webp',
    label: 'Futter & Herstellung',
    description: 'Joe, Kai und Gina Nagel von Bubeck sprechen darüber, wie Hundefutter entsteht und was seine Deklaration verrät.',
    url: 'https://betreutes-fuettern.podigee.io/',
  },
  {
    id: 'greenologen',
    name: 'Greenologen PetPanel',
    cover: 'greenologen.webp',
    label: 'Rohstoffe & Nachhaltigkeit',
    description: 'Joe Rahn und Klaus Wagner über Rohstoffe, Ressourceneinsatz und die Zukunft der Heimtierernährung.',
    url: 'https://greenologen-petpanel.podigee.io/',
  },
];

const legacyEpisodes: Episode[] = [
  {
    number: '109',
    show: 'Napfgespräche',
    title: 'Zahnstein und Mundgeruch beim Hund',
    description: 'Joe und Sabine sprechen über Zahnpflege im Hundealltag und erzählen, wie unterschiedlich ihre eigenen Hunde auf die Zahnbürste reagieren.',
    url: 'https://napfgespraeche.podigee.io/109-zahnstein-und-mundgeruch-zahnhygiene-beim-hund-109',
  },
  {
    number: '53',
    show: 'Betreutes Füttern',
    title: 'Am Haustier sparen? Futter, Fakten, Fragezeichen',
    description: 'Ein Gespräch über die Haustierstudie 2026/27 und die Frage, was bei der Futterwahl zählt, wenn die Kosten steigen.',
    url: 'https://betreutes-fuettern.podigee.io/53-am-haustier-sparen-futter-fakten-fragezeichen-wem-vertrauen-hundehalter-53',
  },
  {
    number: '26',
    show: 'Greenologen PetPanel',
    title: 'Seuchenzüge im Tierreich',
    description: 'Welche Folgen haben Tierseuchen für Haltungsbetriebe und für die Rohstoffversorgung der Futtermittelbranche?',
    url: 'https://greenologen-petpanel.podigee.io/26-26-seuchenzuge-im-tierreich',
  },
];

const legacyArticles: Article[] = [
  {
    slug: 'futterdeklaration-lesen',
    category: 'Futter verstehen',
    title: 'Wie lese ich eine Futterdeklaration?',
    summary: 'Drei Fragen, die beim Blick auf eine Verpackung helfen.',
    paragraphs: [
      'Wer Hundefutter vergleicht, findet auf der Verpackung verschiedene Arten von Informationen. Die Zusammensetzung beschreibt die verwendeten Zutaten. Die analytischen Bestandteile geben unter anderem Werte für Rohprotein und Rohfett an. Fang mit der Frage an, welche Information du eigentlich suchst.',
      'Steht auf beiden Packungen derselbe Futtertyp? Bei einem Vergleich von Nass- und Trockenfutter spielt der Wassergehalt eine Rolle. Ein Prozentwert auf der Packung lässt sich erst sinnvoll einordnen, wenn man weiß, auf welche Grundlage er sich bezieht.',
      'Welche Frage bleibt offen? Wenn dir etwa eine bestimmte Zutat oder die genaue Energieangabe wichtig ist, frag beim Hersteller mit dem konkreten Produktnamen nach. So bekommst du eine Antwort, die du mit anderen Produkten vergleichen kannst.',
    ],
    related: 'Betreutes Füttern hören',
    url: shows[1].url,
  },
  {
    slug: 'studien-zum-mikrobiom',
    category: 'Forschung einordnen',
    title: 'Was sagt eine Mikrobiomstudie über meinen Hund?',
    summary: 'Worauf es ankommt, bevor aus einem Studienergebnis eine Fütterungsempfehlung wird.',
    paragraphs: [
      'Wenn eine Studie Veränderungen im Darmmikrobiom meldet, lohnt sich zuerst der Blick auf die untersuchten Tiere. Gesunde erwachsene Hunde und Hunde mit einer Darmerkrankung können in Studien unterschiedliche Voraussetzungen mitbringen.',
      'Schau danach, was gemessen wurde. Ein veränderter Laborwert beantwortet eine andere Frage als die Beobachtung, ob sich Beschwerden gebessert haben. Auch die Dauer der Untersuchung bestimmt, worüber eine Studie Auskunft geben kann.',
      'Für den Futteralltag ergibt sich daraus eine einfache Frage: Passt das untersuchte Tier, die Fütterung und das gemessene Ergebnis zu der Entscheidung, die ich treffen möchte? Je konkreter die Frage, desto leichter fällt es, eine Studie einzuordnen.',
    ],
    related: 'Napfgespräche zum Mikrobiom hören',
    url: 'https://napfgespraeche.podigee.io/102-102-darmgesundheit-bei-hund-katze-mikrobiom-barf-mythen-probiotika',
  },
];

const rawRecords = import.meta.glob<PodcastRecord>('./podcast-data/*.json', { eager: true, import: 'default' });
const records = Object.entries(rawRecords).map(([path, value]) => validateRecord(value, path));
const unique = (values: string[], label: string) => {
  if (new Set(values).size !== values.length) throw new Error('Duplicate '+label);
};
unique(records.map(r => r.episode.id!), 'episode ID');
unique(records.flatMap(r => r.article ? [r.article.slug] : []), 'article slug');
const automatedEpisodes = records.map(r => r.episode).sort((a,b) => Date.parse(b.publishedAt!) - Date.parse(a.publishedAt!));
export const episodes: Episode[] = [...automatedEpisodes, ...legacyEpisodes.filter(e => !automatedEpisodes.some(a => a.url === e.url || (a.show === e.show && a.number === e.number)))];
const automatedArticles = records.flatMap(r => r.article ? [r.article] : []).sort((a,b) => Date.parse(b.datePublished!) - Date.parse(a.datePublished!));
unique([...automatedArticles.map(a => a.slug), ...legacyArticles.map(a => a.slug)], 'article slug (including legacy)');
export const articles: Article[] = [...automatedArticles, ...legacyArticles];
