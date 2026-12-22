export type EventCategory =
  | 'Alle'
  | 'Schule & Bühne'
  | 'Ausstellungen'
  | 'Kino & Musik';

export type PriceFilter = 'all' | 'free' | 'student';

export interface CultureEvent {
  id: string;
  title: string;
  category: Exclude<EventCategory, 'Alle'>;
  location: string;
  startDate: string; // ISO YYYY-MM-DD oder YYYY-MM-DDTHH:mm
  endDate?: string;
  dateLabel: string;
  priceLabel: string;
  priceType: 'free' | 'student' | 'paid' | 'tbd';
  summary: string;
  shortCheck: {
    what: string;
    forWhom: string;
    access: string;
  };
  url?: string;
  isArchive?: boolean;
  tags: string[];
}

export const EVENTS: CultureEvent[] = [
  {
    id: 'kultur-board-halbjahr',
    title: 'Neues Kultur-Board zum Halbjahr',
    category: 'Schule & Bühne',
    location: 'Katharinen-Gymnasium / Online',
    startDate: '2027-01-18T12:15',
    endDate: '2027-01-18T13:00',
    dateLabel: 'Ab Januar 2027',
    priceLabel: 'Kostenlos',
    priceType: 'free',
    summary: 'Zentrale Übersicht für Termine, Ausstellungen und Empfehlungen der Kulturlotsen.',
    shortCheck: {
      what: 'Start der kuratierten Halbjahres-Ausgabe mit Kalender-Export.',
      forWhom: 'Alle Klassenstufen & Lehrkräfte.',
      access: 'Ohne Anmeldung direkt im Browser.',
    },
    isArchive: false,
    tags: ['kulturlotsen', 'schule', 'start'],
  },
  {
    id: 'buehnenprogramm-fruehjahr',
    title: 'Theater- & Bühnenprogramm Frühjahr',
    category: 'Schule & Bühne',
    location: 'Ingolstadt & Region',
    startDate: '2027-02-12T19:30',
    endDate: '2027-02-12T21:45',
    dateLabel: 'Februar 2027',
    priceLabel: 'Schülerpreis',
    priceType: 'student',
    summary: 'Erste Auswahl an Stücken und Schulprojekten für die kommenden Monate.',
    shortCheck: {
      what: 'Kuratiertes Abendprogramm aus Stadttheater und Freier Szene.',
      forWhom: 'Interessierte ab ca. 13 Jahren.',
      access: 'Ermäßigte Kontingente über Abendkasse/Schule.',
    },
    isArchive: false,
    tags: ['theater', 'buehne', 'ingolstadt'],
  },
  {
    id: 'sammlungsrundgang-wochenende',
    title: 'Sammlungsrundgang am Wochenende',
    category: 'Ausstellungen',
    location: 'Ingolstadt',
    startDate: '2027-01-03T11:00',
    endDate: '2027-01-03T12:30',
    dateLabel: 'Jeden 1. Sonntag',
    priceLabel: 'Prüfen',
    priceType: 'tbd',
    summary: 'Kurzer Ausstellungs-Tipp mit Fokus auf aktuelle Sonderausstellungen.',
    shortCheck: {
      what: 'Kompakter Rundgang durch wechselnde Sammlungsbereiche.',
      forWhom: 'Kunst-, Geschichts- und Design-Interessierte.',
      access: 'Eintritt je nach Haus; vorher kurz prüfen.',
    },
    isArchive: false,
    tags: ['museum', 'kunst', 'ausstellung'],
  },
  {
    id: 'kino-abend-nachgespraech',
    title: 'Kino-Abend mit Nachgespräch',
    category: 'Kino & Musik',
    location: 'Kino vor Ort',
    startDate: '2027-03-04T19:00',
    endDate: '2027-03-04T21:30',
    dateLabel: 'Termin folgt',
    priceLabel: 'Info folgt',
    priceType: 'tbd',
    summary: 'Film-Tipp mit Fokus auf Kamera-, Musik- oder Themenarbeit.',
    shortCheck: {
      what: 'Screening mit kurzem Austausch im Anschluss.',
      forWhom: 'Film- und Medien-AG, Oberstufe, alle Neugierigen.',
      access: 'Platzreservierung wird nach Terminfreigabe ergänzt.',
    },
    isArchive: true,
    tags: ['film', 'kino', 'kamera'],
  },
];