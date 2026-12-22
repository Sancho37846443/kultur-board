export interface ImprintBlock {
  id: string;
  label: string;
  title: string;
  lines: string[];
}

export const IMPRINT_META = {
  lastUpdated: 'Dezember 2026',
  legalBasis: '§ 5 DDG · § 18 Abs. 2 MStV',
  disclaimer:
    'Vorlage zur Abstimmung mit Erziehungsberechtigten und Schulleitung. Keine Rechtsberatung.',
};

export const IMPRINT_BLOCKS: ImprintBlock[] = [
  {
    id: 'provider',
    label: '01',
    title: 'Angaben gemäß § 5 DDG',
    lines: [
      'Kultur-Board (Kulturlotsen-Projekt)',
      'Katharinen-Gymnasium Ingolstadt',
      'Schulstraße / Standort Ingolstadt, Bayern, Deutschland',
      'Verantwortliche Person im Projekt: Luis Grusa (in Abstimmung mit Schulleitung / Erziehungsberechtigten)',
    ],
  },
  {
    id: 'contact',
    label: '02',
    title: 'Kontakt & Vertretung',
    lines: [
      'E-Mail: kulturlotsen@katharinen-gymnasium.de (Platzhalter – offizielle Schul- oder Projektadresse eintragen)',
      'Hinweis für Minderjährige: Bei rechtlich relevanten Anfragen erfolgt die Abstimmung über die Schulleitung bzw. die Erziehungsberechtigten.',
    ],
  },
  {
    id: 'editorial',
    label: '03',
    title: 'Redaktionell Verantwortlicher (§ 18 Abs. 2 MStV)',
    lines: [
      'Verantwortlich für kuratierte Ankündigungen, Recaps und Programmhinweise im Rahmen der Kulturlotsen-Arbeit.',
      'Externe Veranstaltungstermine liegen in der Verantwortung der jeweiligen Veranstalter.',
    ],
  },
  {
    id: 'hosting',
    label: '04',
    title: 'Hosting & Infrastruktur',
    lines: [
      'Statisches Hosting & Auslieferung: Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA.',
      'Beim Aufruf der Seiten werden technisch notwendige Verbindungsdaten (z. B. IP-Adresse, Zeitpunkt, Browser) durch den Hoster verarbeitet.',
    ],
  },
  {
    id: 'storage',
    label: '05',
    title: 'Lokaler Speicher (localStorage) & Datenschutz',
    lines: [
      'Merkliste für Veranstaltungen sowie Entwürfe im Ideen-Bereich werden ausschließlich lokal im Browser (localStorage) gespeichert.',
      'Es findet kein serverseitiges Tracking, kein Werbe-Profiling und keine Weitergabe von Entwürfen an ein Backend statt.',
    ],
  },
  {
    id: 'copyright',
    label: '06',
    title: 'Urheberrecht & Inhalte',
    lines: [
      'Layout, Code-Struktur und eigene Texte dieses Boards unterliegen dem Urheberrecht.',
      'Marken, Logos, Plakate und Veranstaltungsfotos Dritter verbleiben bei den jeweiligen Rechteinhabern.',
    ],
  },
  {
    id: 'liability',
    label: '07',
    title: 'Haftung für Inhalte & Links',
    lines: [
      'Termine, Preise, Uhrzeiten und Verfügbarkeiten können sich kurzfristig ändern; maßgeblich sind die Angaben der Veranstalter.',
      'Für Inhalte verlinkter externer Websites wird keine Gewähr übernommen; bei Bekanntwerden von Rechtsverstößen werden entsprechende Links entfernt.',
    ],
  },
];