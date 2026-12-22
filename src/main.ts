import './style.css';

type TabId = 'uebersicht' | 'events' | 'backstage' | 'ideen';

interface TabMeta {
  id: TabId;
  code: string;
  label: string;
}

const TABS: TabMeta[] = [
  { id: 'uebersicht', code: '00', label: 'Übersicht' },
  { id: 'events', code: '01', label: 'Events' },
  { id: 'backstage', code: '02', label: 'Backstage' },
  { id: 'ideen', code: '03', label: 'Ideen' },
];

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) {
  throw new Error('#app container not found');
}
const appEl: HTMLDivElement = app;

let activeTab: TabId = 'uebersicht';

function renderView(tab: TabId): string {
  if (tab === 'uebersicht') {
    return `
      <section class="monolith">
        <div class="monolith__bar">
          <span>REF: KATH-GYM-IN</span>
          <span>ACHSE A–C</span>
          <span class="accent-tag">GRUNDRÜST // AKTIV</span>
        </div>

        <div class="monolith__body">
          <p class="kicker">Kulturlotsen · Ingolstadt</p>
          <h1>BETON, BÜHNE<br />&amp; PROGRAMM.</h1>
          <p class="statement">
            Redaktionelles Kultur-Board ohne Deko-Ballast. Drei getrennte Sektionen für
            Schul- und Regionaltermine, Einblicke hinter die Kulissen sowie Ideen aus der Schülerschaft.
          </p>
          <div class="actions">
            <button type="button" class="brutal-btn brutal-btn--solid" data-jump="events">
              <span>[01] EVENTS ÖFFNEN</span>
              <span class="arrow" aria-hidden="true">→</span>
            </button>
            <button type="button" class="brutal-btn" data-jump="ideen">
              <span>[03] IDEE EINSPEISEN</span>
              <span class="arrow" aria-hidden="true">↗</span>
            </button>
          </div>
        </div>

        <dl class="specs">
          <div class="specs__cell">
            <dt>MODULSTRUKTUR</dt>
            <dd>03 Sektionen</dd>
          </div>
          <div class="specs__cell">
            <dt>AUSGABEFORMAT</dt>
            <dd>Quick-Check + .ICS</dd>
          </div>
          <div class="specs__cell">
            <dt>STATUS</dt>
            <dd>Rohbau / Bereit</dd>
          </div>
        </dl>
      </section>

      <section class="slab-grid" aria-label="Bereiche">
        <button type="button" class="slab" data-jump="events">
          <div class="slab__head">
            <span class="slab__code">SEC / 01</span>
            <span class="slab__mark" aria-hidden="true">↗</span>
          </div>
          <h2>Events</h2>
          <p>Theater, Ausstellungen, Kino und Konzerte mit Kurzcheck, Preis-Info und Kalender-Export.</p>
          <div class="slab__foot">
            <span>MODUL AUSSTEHEND</span>
            <span>FILTER · SUCHE</span>
          </div>
        </button>

        <button type="button" class="slab" data-jump="backstage">
          <div class="slab__head">
            <span class="slab__code">SEC / 02</span>
            <span class="slab__mark" aria-hidden="true">↗</span>
          </div>
          <h2>Hinter den Kulissen</h2>
          <p>Kurze Recaps, Fotos und Notizen aus Proben, Aufbauten und Schulprojekten.</p>
          <div class="slab__foot">
            <span>MODUL AUSSTEHEND</span>
            <span>RECAPS · FOTOS</span>
          </div>
        </button>

        <button type="button" class="slab" data-jump="ideen">
          <div class="slab__head">
            <span class="slab__code">SEC / 03</span>
            <span class="slab__mark" aria-hidden="true">↗</span>
          </div>
          <h2>Ideen &amp; Feedback</h2>
          <p>Vorschläge für Filme, Stücke, Ausstellungen oder Verbesserungen am Board.</p>
          <div class="slab__foot">
            <span>MODUL AUSSTEHEND</span>
            <span>WORKFLOW</span>
          </div>
        </button>
      </section>
    `;
  }

  const copy: Record<Exclude<TabId, 'uebersicht'>, { code: string; title: string; text: string }> = {
    events: {
      code: 'SEC / 01',
      title: 'Events',
      text: 'Sektion im Rohbau. Hier folgen Mehrfach-Filter, Suche, Detail-Drawer und .ics-Export.',
    },
    backstage: {
      code: 'SEC / 02',
      title: 'Hinter den Kulissen',
      text: 'Sektion im Rohbau. Hier folgen kompakte Recaps und Bildstrecken nach Veranstaltungen.',
    },
    ideen: {
      code: 'SEC / 03',
      title: 'Ideen & Feedback',
      text: 'Sektion im Rohbau. Hier folgt der Einreichungs-Workflow für Vorschläge ohne Backend.',
    },
  };

  const item = copy[tab];
  return `
    <section class="monolith">
      <div class="monolith__bar">
        <span>${item.code}</span>
        <span class="accent-tag">IN VORBEREITUNG</span>
      </div>
      <div class="monolith__body">
        <p class="kicker">Sektions-Platzhalter</p>
        <h2>${item.title}</h2>
        <p class="statement">${item.text}</p>
        <div class="actions">
          <button type="button" class="brutal-btn" data-jump="uebersicht">
            <span class="arrow" aria-hidden="true">←</span>
            <span>ZURÜCK ZUR ÜBERSICHT</span>
          </button>
        </div>
      </div>
    </section>
  `;
}

function render(): void {
  appEl.innerHTML = `
    <div class="frame">
      <header class="topbar">
        <a class="wordmark" href="#uebersicht" data-brand="true">
          <span class="wordmark__box">KB</span>
          <span class="wordmark__text">
            <strong>KULTUR-BOARD</strong>
            <small>KATHARINEN-GYMNASIUM</small>
          </span>
        </a>

        <nav class="tabs" aria-label="Sektionen">
          ${TABS.map(
            (tab) => `
              <button
                type="button"
                class="tab ${activeTab === tab.id ? 'is-active' : ''}"
                data-tab="${tab.id}"
              >
                <span>${tab.code}</span>
                <span>${tab.label}</span>
              </button>
            `
          ).join('')}
        </nav>
      </header>

      <main class="canvas">
        <div class="canvas__stage" data-stage="${activeTab}">
          ${renderView(activeTab)}
        </div>
      </main>

      <footer class="footbar">
        <span>KULTUR-BOARD · INGOLSTADT</span>
        <span>BRUTALISMUS-SHELL · V0.3</span>
      </footer>
    </div>
  `;

  appEl.querySelectorAll<HTMLButtonElement>('[data-tab], [data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = (btn.dataset.tab ?? btn.dataset.jump) as TabId | undefined;
      if (!next || next === activeTab) return;
      activeTab = next;
      render();
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
  });

  appEl.querySelector<HTMLAnchorElement>('[data-brand="true"]')?.addEventListener('click', (e) => {
    e.preventDefault();
    if (activeTab === 'uebersicht') return;
    activeTab = 'uebersicht';
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  });
}

render();