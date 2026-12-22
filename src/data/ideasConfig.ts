export interface IdeaTopic {
  id: string;
  label: string;
  hint: string;
}

export const IDEA_TOPICS: IdeaTopic[] = [
  { id: 'event-tipp', label: 'Event- oder Ausstellungs-Tipp', hint: 'Ort, Zeitraum und warum es lohnt.' },
  { id: 'kino-musik', label: 'Film, Doku oder Konzert', hint: 'Gern mit Hinweis auf Zielgruppe oder Nachgespräch.' },
  { id: 'board-ux', label: 'Verbesserung am Kultur-Board', hint: 'Fehlender Filter, Darstellung oder Link.' },
  { id: 'kooperation', label: 'Schul-AG / Projekt-Idee', hint: 'Kurzer Pitch für das Kulturlotsen-Team.' },
];

export const IDEAS_STORAGE_KEY = 'kb_idea_drafts_v1';