import './style.css';
import { EVENTS } from './data/events';
import { renderEventsSection } from './sections/eventsSection';

type TabId = 'events' | 'backstage' | 'ideas';

const TABS: { id: TabId; label: string }[] = [
  { id: 'events', label: 'Events' },
  { id: 'backstage', label: 'Backstage' },
  { id: 'ideas', label: 'Ideas' },
];

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) {
  throw new Error('#app container not found');
}
const appEl: HTMLDivElement = app;

function readInitialTab(): TabId {
  const raw = new URLSearchParams(window.location.search).get('tab');
  if (raw === 'backstage' || raw === 'ideas' || raw === 'events') return raw;
  return 'events';
}

let activeTab: TabId = readInitialTab();

function syncTabUrl(tab: TabId): void {
  const params = new URLSearchParams(window.location.search);
  params.set('tab', tab);
  window.history.replaceState(null, '', `${window.location.pathname}?${params.toString()}`);
}

function render(): void {
  syncTabUrl(activeTab);

  const activeCount = EVENTS.filter((e) => !e.isArchive).length;
  const freeCount = EVENTS.filter((e) => !e.isArchive && e.priceType === 'free').length;

  appEl.innerHTML = `
    <div class="shell">
      <header class="header">
        <div class="header__inner">
          <a class="brand" href="?tab=events" data-brand="true">
            <span class="brand__tri" aria-hidden="true"></span>
            <span>kultur-board</span>
            <span class="brand__slash">/</span>
            <span class="brand__scope">ingolstadt</span>
          </a>

          <nav class="tabs" aria-label="Module">
            ${TABS.map(
              (t) => `
                <button
                  type="button"
                  class="tab-btn ${activeTab === t.id ? 'is-active' : ''}"
                  data-tab="${t.id}"
                >
                  ${t.label}
                </button>
              `
            ).join('')}
          </nav>
        </div>
      </header>

      <main class="main">
        <div class="page-head">
          <div>
            <h1>${activeTab === 'events' ? 'Events' : activeTab === 'backstage' ? 'Backstage' : 'Ideas'}</h1>
            <p>Katharinen-Gymnasium · Kulturlotsen-Index</p>
          </div>
          <button type="button" class="btn btn--primary" data-jump-ideas="true">
            + Vorschlag einreichen
          </button>
        </div>

        <section class="kpis" aria-label="Kennzahlen">
          <div class="kpi">
            <span class="kpi__label">Aktive Einträge</span>
            <span class="kpi__val">${activeCount}</span>
          </div>
          <div class="kpi">
            <span class="kpi__label">Kostenlos</span>
            <span class="kpi__val">${freeCount}</span>
          </div>
          <div class="kpi">
            <span class="kpi__label">Module</span>
            <span class="kpi__val">03</span>
          </div>
        </section>

        <div id="module-root"></div>
      </main>

      <footer class="footer">
        <div class="footer__inner">
          <span>KULTUR-BOARD · INGOLSTADT</span>
          <span>STATIC / VERCEL</span>
        </div>
      </footer>
    </div>
  `;

  appEl.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.tab as TabId | undefined;
      if (!next || next === activeTab) return;
      activeTab = next;
      render();
    });
  });

  appEl.querySelector<HTMLAnchorElement>('[data-brand="true"]')?.addEventListener('click', (e) => {
    e.preventDefault();
    activeTab = 'events';
    render();
  });

  appEl.querySelector<HTMLButtonElement>('[data-jump-ideas="true"]')?.addEventListener('click', () => {
    activeTab = 'ideas';
    render();
  });

  const root = appEl.querySelector<HTMLDivElement>('#module-root');
  if (!root) return;

  if (activeTab === 'events') {
    renderEventsSection(root);
    return;
  }

  const stubCopy: Record<'backstage' | 'ideas', { code: string; title: string; desc: string }> = {
    backstage: {
      code: 'MOD_02 / BACKSTAGE',
      title: 'Backstage-Archiv',
      desc: 'Eigenständiges Modul für Proben-Notizen, Bildstrecken und Recaps. Wird als Nächstes aus src/data/backstage.ts gespeist.',
    },
    ideas: {
      code: 'MOD_03 / IDEAS',
      title: 'Ideen & Feedback',
      desc: 'Eigenständiges Modul für Schülervorschläge als kopierbares Snippet oder Mail-Entwurf ohne Backend.',
    },
  };

  const s = stubCopy[activeTab];
  root.innerHTML = `
    <section class="stub">
      <div class="stub__code">${s.code}</div>
      <h1>${s.title}</h1>
      <p>${s.desc}</p>
      <button type="button" class="btn" data-back-events="true">← Zurück zu Events</button>
    </section>
  `;

  root.querySelector<HTMLButtonElement>('[data-back-events="true"]')?.addEventListener('click', () => {
    activeTab = 'events';
    render();
  });
}

render();