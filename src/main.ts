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
        <p class="eyebrow">Katharinen-Gymnasium · Ingolstadt</p>
        <h2>Kultur, Bühne und Tipps — kompakt an einem Ort.</h2>
        <p class="lead">
          Das neue Kultur-Board der Kulturlotsen. Hier entstehen demnächst Termine an der Schule
          und in der Region, kurze Einblicke hinter die Kulissen sowie ein Bereich für eure Ideen.
        </p>
      </section>

      <section class="overview-grid" aria-label="Bereiche">
        <article class="panel">
          <p class="panel__label">01</p>
          <h3>Events</h3>
          <p>Theater, Ausstellungen, Kino und Konzerte mit Kurzcheck, Preis-Info und Kalender-Export.</p>
        </article>
        <article class="panel">
          <p class="panel__label">02</p>
          <h3>Hinter den Kulissen</h3>
          <p>Kurze Recaps, Fotos und Eindrücke rund um Schulprojekte und Veranstaltungen.</p>
        </article>
        <article class="panel">
          <p class="panel__label">03</p>
          <h3>Ideen &amp; Feedback</h3>
          <p>Vorschläge für Filme, Stücke, Ausstellungen oder Verbesserungen am Board.</p>
        </article>
      </section>
    `;
  }

  const labels: Record<Exclude<TabId, 'uebersicht'>, { title: string; text: string }> = {
    events: {
      title: 'Events',
      text: 'Dieser Bereich wird als Nächstes mit Suche, Filtern, Kurzcheck und Kalender-Export (.ics) ausgebaut.',
    },
    backstage: {
      title: 'Hinter den Kulissen',
      text: 'Hier folgen kurze Recaps und Eindrücke zu vergangenen Aktionen und Projekten.',
    },
    ideen: {
      title: 'Ideen & Feedback',
      text: 'Hier entsteht das Einreichungs-Formular für Vorschläge aus der Schülerschaft.',
    },
  };

  const content = labels[tab];
  return `
    <section class="stub">
      <p class="eyebrow">In Vorbereitung</p>
      <h2>${content.title}</h2>
      <p class="lead">${content.text}</p>
    </section>
  `;
}

function render(): void {
  appEl.innerHTML = `
    <div class="site">
      <header class="site-header">
        <div class="site-header__inner">
          <a class="brand" href="#uebersicht" data-brand="true">
            <span class="brand__title">Kultur-Board</span>
            <span class="brand__meta">Kulturlotsen</span>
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

  appEl.querySelectorAll<HTMLButtonElement>('.nav__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.tab as TabId | undefined;
      if (!next) return;
      activeTab = next;
      render();
    });
  });

  appEl.querySelector<HTMLAnchorElement>('[data-brand="true"]')?.addEventListener('click', (e) => {
    e.preventDefault();
    activeTab = 'uebersicht';
    render();
  });
}

render();