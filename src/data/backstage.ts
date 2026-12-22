export type BackstageCategory = 'Alle' | 'Theater' | 'Medien' | 'Schule';

export interface BackstageEntry {
  id: string;
  title: string;
  category: Exclude<BackstageCategory, 'Alle'>;
  dateLabel: string;
  location: string;
  status: 'Abgeschlossen' | 'Laufend' | 'Archiv';
  summary: string;
  highlights: string[];
  teamNote: string;
  tags: string[];
}

export const BACKSTAGE_ENTRIES: BackstageEntry[] = [
  {
    id: 'kultur-board-launch-prep',
    title: 'Aufbau & Struktur des Kultur-Boards',
    category: 'Schule',
    dateLabel: 'Winter 2026/27',
    location: 'Katharinen-Gymnasium Ingolstadt',
    status: 'Laufend',
    summary: 'Übergang von losen Ankündigungen zu einem modularen Index mit Kalender-Export und Merkliste.',
    highlights: [
      'Entkoppelte Daten- und Sektionsmodule für schnelle Pflege',
      'URL-Synchronisation für direkte Links in Klassen- und Projektgruppen',
      'Lokal gespeicherte Merkliste ohne Login-Zwang',
    ],
    teamNote: 'Fokus liegt auf Lesbarkeit auf Laptop und Smartphone sowie schnellen Updates.',
    tags: ['kulturlotsen', 'web', 'struktur'],
  },
  {
    id: 'jugendmedientag-recap',
    title: 'Jugendmedientag · Ablauf & Moderation',
    category: 'Medien',
    dateLabel: 'Herbst 2026',
    location: 'Ingolstadt',
    status: 'Abgeschlossen',
    summary: 'Koordination von Gästebegleitung, Presse-Momenten und Dokumentation rund um den Aktionstag.',
    highlights: [
      'Klare Zeitfenster zwischen Panels und Rückfragen',
      'Kurze Notizen für spätere Rückblicke im Kultur-Board',
    ],
    teamNote: 'Saubere Checklisten sparen am Veranstaltungstag die meiste Reibung.',
    tags: ['medien', 'presse', 'ablauf'],
  },
  {
    id: 'freilichtbuehne-notizen',
    title: 'Bühnen-Notizen aus dem Sommer',
    category: 'Theater',
    dateLabel: 'Sommer 2026',
    location: 'Freilichtfestspiele Vohburg',
    status: 'Archiv',
    summary: 'Einblick in Ensemble-Disziplin, Probenrhythmus und Open-Air-Bedingungen.',
    highlights: [
      'Wetter- und Lichtwechsel direkt in den Ablauf einplanen',
      'Kurze Aufwärm- und Text-Checks vor Einlass',
    ],
    teamNote: 'Archiv-Eintrag als Referenz für kommende Spielzeiten.',
    tags: ['theater', 'buehne', 'archiv'],
  },
];