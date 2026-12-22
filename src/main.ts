import './style.css';

type TabId = 'uebersicht' | 'events' | 'backstage' | 'ideen';

const TABS: { id: TabId; label: string }[] = [
  { id: 'uebersicht', label: 'Übersicht' },
  { id: 'events', label: 'Events' },
  { id: 'backstage', label: 'Hinter den Kulissen' },
  { id: 'ideen', label: 'Ideen & Feedback' },
];

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) {
  throw new Error('#app container not found');
}
const appEl: HTMLDivElement = app;

let activeTab: TabId = 'uebersicht';

function renderPlaceholder(tab: TabId): string {
  if (tab === 'uebersicht') {
    return `
      <section class="hero">
        <div class="hero__meta">
          <span class="status-pill">Aufbau · Schuljahr 2026/27</span>
          <span class="eyebrow">Katharinen-Gymnasium · Ingolstadt</span>
        </div>
        <h1>Kultur, Bühne und Tipps — <span>kompakt an einem Ort.</span></h1>
        <p class="lead">
          Das neue Kultur-Board der Kulturlotsen. Termine an der Schule und in der Region,
          kurze Einblicke hinter die Kulissen sowie ein direkter Draht für eure Ideen.
        </p>
        <div class="hero__actions">
          <button type="button" class="btn btn--primary" data-jump="events">Zu den Events</button>
          <button type="button" class="btn btn--ghost" data-jump="ideen">Idee vorschlagen</button>
        </div>
      </section>

      <section class="overview-grid" aria-label="Bereiche">
        <button type="button" class="panel" data-jump="events">
          <div class="panel__top">
            <span class="panel__label">01</span>
            <span class="panel__arrow" aria-hidden="true">↗</span>
          </div>
          <h3>Events</h3>
          <p>Theater, Ausstellungen, Kino und Konzerte mit Kurzcheck, Preis-Info und Kalender-Export.</p>
          <span class="panel__foot">Demnächst verfügbar</span>
        </button>

        <button type="button" class="panel" data-jump="backstage">
          <div class="panel__top">
            <span class="panel__label">02</span>
            <span class="panel__arrow" aria-hidden="true">↗</span>
          </div>
          <h3>Hinter den Kulissen</h3>
          <p>Kurze Recaps, Fotos und Eindrücke rund um Schulprojekte und Veranstaltungen.</p>
          <span class="panel__foot">Redaktion &amp; Recaps</span>
        </button>

        <button type="button" class="panel" data-jump="ideen">
          <div class="panel__top">
            <span class="panel__label">03</span>
            <span class="panel__arrow" aria-hidden="true">↗</span>
          </div>
          <h3>Ideen &amp; Feedback</h3>
          <p>Vorschläge für Filme, Stücke, Ausstellungen oder Verbesserungen am Board.</p>
          <span class="panel__foot">Offen für Vorschläge</span>
        </button>
      </section>
    `;
  }

  const labels: Record<Exclude<TabId, 'uebersicht'>, { nr: string; title: string; text: string }> = {
    events: {
      nr: '01',
      title: 'Events',
      text: 'Dieser Bereich wird als Nächstes mit Suche, Filtern, Kurzcheck und Kalender-Export (.ics) ausgebaut.',
    },
    backstage: {
      nr: '02',
      title: 'Hinter den Kulissen',
      text: 'Hier folgen kurze Recaps und Eindrücke zu vergangenen Aktionen und Projekten.',
    },
    ideen: {
      nr: '03',
      title: 'Ideen & Feedback',
      text: 'Hier entsteht das Einreichungs-Formular für Vorschläge aus der Schülerschaft.',
    },
  };

  const content = labels[tab];
  return `
    <section class="stub">
      <div class="stub__top">
        <span class="panel__label">${content.nr}</span>
        <span class="status-pill">In Vorbereitung</span>
      </div>
      <h2>${content.title}</h2>
      <p class="lead">${content.text}</p>
      <div class="hero__actions">
        <button type="button" class="btn btn--ghost" data-jump="uebersicht">← Zurück zur Übersicht</button>
      </div>
    </section>
  `;
}

function render(): void {
  appEl.innerHTML = `
    <div class="site">
      <header class="site-header">
        <div class="site-header__inner">
          <a class="brand" href="#uebersicht" data-brand="true">
            <span class="brand__mark" aria-hidden="true">K</span>
            <span class="brand__text">
              <span class="brand__title">Kultur-Board</span>
              <span class="brand__meta">Kulturlotsen</span>
            </span>
          </a>
          <nav class="nav" aria-label="Hauptnavigation">
            ${TABS.map(
              (tab) => `
                <button
                  type="button"
                  class="nav__btn ${activeTab === tab.id ? 'is-active' : ''}"
                  data-tab="${tab.id}"
                >
                  ${tab.label}
                </button>
              `
            ).join('')}
          </nav>
        </div>
      </header>

      <main class="container">
        ${renderPlaceholder(activeTab)}
      </main>

      <footer class="site-footer">
        <div class="site-footer__inner">
          <span>Kultur-Board · Katharinen-Gymnasium Ingolstadt</span>
          <span>Stand: Aufbau</span>
        </div>
      </footer>
    </div>
  `;

  appEl.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.tab as TabId | undefined;
      if (!next) return;
      activeTab = next;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  appEl.querySelectorAll<HTMLButtonElement>('[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.jump as TabId | undefined;
      if (!next) return;
      activeTab = next;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  appEl.querySelector<HTMLAnchorElement>('[data-brand="true"]')?.addEventListener('click', (e) => {
    e.preventDefault();
    activeTab = 'uebersicht';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

render();