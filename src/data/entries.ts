export type CultureCategory =
  | 'Schule & Bühne'
  | 'Ausstellungen & Museen'
  | 'Musik & Kino'
  | 'Tipps';

export type EntryStatus = 'upcoming' | 'active' | 'archive';

export interface CultureEntry {
  id: string;
  title: string;
  category: CultureCategory;
  dateLabel: string;
  location: string;
  summary: string;
  status: EntryStatus;
  priceLabel?: string;
  link?: string;
  highlighted?: boolean;
}

export const CULTURE_CATEGORIES: CultureCategory[] = [
  'Schule & Bühne',
  'Ausstellungen & Museen',
  'Musik & Kino',
  'Tipps',
];

export const INITIAL_ENTRIES: CultureEntry[] = [
  {
    id: 'kultur-board-start',
    title: 'Neues Kultur-Board zum Halbjahr',
    category: 'Schule & Bühne',
    dateLabel: 'Ab Januar 2027',
    location: 'Katharinen-Gymnasium / Online',
    summary:
      'Zentrale Übersicht für Termine, Ausstellungen und Empfehlungen der Kulturlotsen.',
    status: 'active',
    priceLabel: 'Kostenlos',
    highlighted: true,
  },
  {
    id: 'abend-theater-vorschau',
    title: 'Theater- & Bühnenprogramm Frühjahr',
    category: 'Schule & Bühne',
    dateLabel: 'Februar 2027',
    location: 'Ingolstadt & Region',
    summary:
      'Erste Auswahl an Stücken und Schulprojekten für die kommenden Monate.',
    status: 'upcoming',
    priceLabel: 'Schülerpreis',
  },
  {
    id: 'museum-sonntags-tipp',
    title: 'Sammlungsrundgang am Wochenende',
    category: 'Ausstellungen & Museen',
    dateLabel: 'Jeden 1. Sonntag',
    location: 'Ingolstadt',
    summary:
      'Kurzer Ausstellungs-Tipp mit Fokus auf aktuelle Sonderausstellungen.',
    status: 'upcoming',
    priceLabel: 'Prüfen',
  },
  {
    id: 'film-gespraech',
    title: 'Kino-Abend mit Nachgespräch',
    category: 'Musik & Kino',
    dateLabel: 'Termin folgt',
    location: 'Kino vor Ort',
    summary:
      'Platzhalter für einen Film-Tipp mit Kamera-, Musik- oder Themenfokus.',
    status: 'upcoming',
  },
  {
    id: 'archiv-beispiel',
    title: 'Rückblick: Herbst-Aktion',
    category: 'Tipps',
    dateLabel: 'November 2026',
    location: 'Schulhaus',
    summary:
      'Beispiel für einen abgeschlossenen Eintrag, der im Archiv bleibt.',
    status: 'archive',
  },
];

export function getVisibleEntries(
  entries: CultureEntry[],
  selectedCategory: CultureCategory | 'Alle' = 'Alle',
  includeArchive = false
): CultureEntry[] {
  return entries.filter((entry) => {
    const statusMatch = includeArchive ? true : entry.status !== 'archive';
    const categoryMatch =
      selectedCategory === 'Alle' ? true : entry.category === selectedCategory;
    return statusMatch && categoryMatch;
  });
}