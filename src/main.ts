import './style.css';
import { EVENTS } from './data/events';
import { BACKSTAGE_ENTRIES } from './data/backstage';
import { renderEventsSection } from './sections/eventsSection';
import { renderBackstageSection } from './sections/backstageSection';
import { renderIdeasSection } from './sections/ideasSection';

type TabId = 'overview' | 'events' | 'backstage' | 'ideas';

const TABS: { id: TabId; label: string }[] = [
  { id: 'overview', label: 'Übersicht' },
  { id: 'events', label: 'Events' },
  { id: 'backstage', label: 'Backstage' },
  { id: 'ideas', label: 'Ideen' },
];

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) {
  throw new Error('#app container not found');
}
const appEl: HTMLDivElement = app;

function readInitialTab(): TabId {
  const raw = new URLSearchParams(window.location.search).get('tab');
  if (raw === 'events' || raw === 'backstage' || raw === 'ideas' || raw === 'overview') {
    return raw;
  }
  return 'overview';
}

let activeTab: TabId = readInitialTab();
let paletteOpen = false;
let globalListenersBound = false;

function syncUrl(tab: TabId): void {
  const params = new URLSearchParams(window.location.search);
  params.set('tab', tab);
  window.history.replaceState(null, '', `${window.location.pathname}?${params.toString()}`);
}

function syncIndicator(nav: HTMLElement): void {
  const active = nav.querySelector<HTMLButtonElement>('.nav__btn.is-active');
  const indicator = nav.querySelector<HTMLSpanElement>('.nav__indicator');
  if (!active || !indicator) return;
  indicator.style.width = `${active.offsetWidth}px`;
  indicator.style.transform = `translateX(${active.offsetLeft - nav.clientLeft}px)`;
}

function updateScrollProgress(): void {
  const bar = appEl.querySelector<HTMLDivElement>('[data-scroll-bar]');
  if (!bar) return;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
  bar.style.setProperty('--scroll', progress.toFixed(4));
}

function renderPalette(): string {
  if (!paletteOpen) return '';
  return `
    <div class="palette-backdrop" data-palette-close="true">
      <div class="palette" role="dialog" aria-modal="true" aria-label="Schnellzugriff">
        <div class="palette__head">
          <span>Schnellzugriff</span>
          <button type="button" class="drawer__close" data-palette-close="true">✕</button>
        </div>
        <div class="palette__list">
          <button type="button" class="palette__item" data-jump="overview">
            <span>Übersicht</span><small>Start &amp; Kennzahlen</small>
          </button>
          <button type="button" class="palette__item" data-jump="events">
            <span>Events</span><small>${EVENTS.length} Einträge · Filter &amp; .ics</small>
          </button>
          <button type="button" class="palette__item" data-jump="backstage">
            <span>Backstage</span><small>${BACKSTAGE_ENTRIES.length} Recaps &amp; Notizen</small>
          </button>
          <button type="button" class="palette__item" data-jump="ideas">
            <span>Ideen &amp; Feedback</span><small>Pitch-Entwurf erstellen</small>
          </button>
        </div>
      </div>
    </div>
  `;
}

function bindGlobalListeners(): void {
  if (globalListenersBound) return;
  globalListenersBound = true;

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  window.addEventListener(
    'resize',
    () => {
      const nav = appEl.querySelector<HTMLElement>('[data-nav]');
      if (nav) syncIndicator(nav);
      updateScrollProgress();
    },
    { passive: true }
  );

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (paletteOpen) {
        paletteOpen = false;
        render();
        return;
      }
      const backdrop = appEl.querySelector<HTMLElement>('.drawer-backdrop');
      if (backdrop) {
        backdrop.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      }
      return;
    }

    const isShortcut = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k';
    const isSlash =
      e.key === '/' &&
      document.activeElement?.tagName !== 'INPUT' &&
      document.activeElement?.tagName !== 'TEXTAREA' &&
      document.activeElement?.tagName !== 'SELECT';

    if (!isShortcut && !isSlash) return;

    e.preventDefault();
    paletteOpen = !paletteOpen;
    render();
  });
}

function bindSpotlight(): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  appEl.querySelectorAll<HTMLElement>('[data-spotlight]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}

function render(): void {
  syncUrl(activeTab);

  const activeEvents = EVENTS.filter((e) => !e.isArchive).length;

  appEl.innerHTML = `
    <div class="scroll-progress" data-scroll-bar aria-hidden="true"></div>
    <div class="shell">
      <header class="header">
        <div class="header__inner">
          <a class="brand" href="?tab=overview" data-brand="true">
            <span class="brand__mark" aria-hidden="true">K</span>
            <span>Kultur-Board</span>
            <span class="brand__tag">Ingolstadt</span>
          </a>

          <nav class="nav" data-nav aria-label="Bereiche">
            <span class="nav__indicator" aria-hidden="true"></span>
            ${TABS.map(
              (t) => `
                <button
                  type="button"
                  class="nav__btn ${activeTab === t.id ? 'is-active' : ''}"
                  data-tab="${t.id}"
                >
                  ${t.label}
                </button>
              `
            ).join('')}
          </nav>

          <button type="button" class="kbd-hint kbd-btn" data-palette-open="true">Strg + K</button>
        </div>
      </header>

      <main class="main">
        <div class="stage" id="stage"></div>
      </main>

      <footer class="footer">
        <div class="footer__inner">
          <span>Katharinen-Gymnasium · Kulturlotsen</span>
          <span>Editorial Dark · Module 01–03</span>
        </div>
      </footer>
    </div>
    ${renderPalette()}
  `;

  const nav = appEl.querySelector<HTMLElement>('[data-nav]');
  if (nav) {
    requestAnimationFrame(() => syncIndicator(nav));
  }
  updateScrollProgress();

  const stage = appEl.querySelector<HTMLDivElement>('#stage');
  if (!stage) return;

  if (activeTab === 'overview') {
    stage.innerHTML = `
      <section class="hero" data-spotlight>
        <div class="hero__eyebrow">
          <span class="hero__dot" aria-hidden="true"></span>
          <span>Kultur-Board · Schuljahr 2026/27</span>
        </div>
        <h1>Kultur und Termine, ruhig kuratiert.</h1>
        <p>
          Zentrales Board für Veranstaltungen in Ingolstadt und Umgebung, Arbeitsnotizen aus dem
          Team und strukturierte Vorschläge ohne Backend.
        </p>
        <div class="hero__actions">
          <button type="button" class="btn btn--primary" data-jump="events">Events öffnen →</button>
          <button type="button" class="btn" data-jump="ideas">Idee einreichen</button>
        </div>
        <div class="overview-stats">
          <div><strong>${activeEvents}</strong><span>Aktive Events</span></div>
          <div><strong>${BACKSTAGE_ENTRIES.length}</strong><span>Backstage-Recaps</span></div>
          <div><strong>0 €</strong><span>Static / Vercel</span></div>
        </div>
      </section>

      <section class="bento" aria-label="Bereiche">
        <button type="button" class="bento__card" data-jump="events" data-spotlight>
          <div class="bento__top"><span>01</span><span class="bento__arrow">↗</span></div>
          <h2>Events</h2>
          <p>Filterbare Termine, Kurzcheck, Merkliste und Kalender-Export als .ics.</p>
        </button>
        <button type="button" class="bento__card" data-jump="backstage" data-spotlight>
          <div class="bento__top"><span>02</span><span class="bento__arrow">↗</span></div>
          <h2>Hinter den Kulissen</h2>
          <p>Recaps, Abläufe und Team-Notizen aus Projekten und Schulaktionen.</p>
        </button>
        <button type="button" class="bento__card" data-jump="ideas" data-spotlight>
          <div class="bento__top"><span>03</span><span class="bento__arrow">↗</span></div>
          <h2>Ideen &amp; Feedback</h2>
          <p>Vorschläge mit Live-Vorschau, Kopierfunktion und lokalem Entwurfsspeicher.</p>
        </button>
      </section>
    `;
  } else if (activeTab === 'events') {
    renderEventsSection(stage);
  } else if (activeTab === 'backstage') {
    renderBackstageSection(stage);
  } else {
    renderIdeasSection(stage);
  }

  appEl.querySelectorAll<HTMLButtonElement>('[data-tab], [data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = (btn.dataset.tab ?? btn.dataset.jump) as TabId | undefined;
      if (!next) return;
      paletteOpen = false;
      if (next !== activeTab) {
        activeTab = next;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      render();
    });
  });

  appEl.querySelector<HTMLButtonElement>('[data-palette-open="true"]')?.addEventListener('click', () => {
    paletteOpen = true;
    render();
  });

  appEl.querySelectorAll<HTMLElement>('[data-palette-close="true"]').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (e.target !== el) return;
      paletteOpen = false;
      render();
    });
  });

  appEl.querySelector<HTMLAnchorElement>('[data-brand="true"]')?.addEventListener('click', (e) => {
    e.preventDefault();
    paletteOpen = false;
    activeTab = 'overview';
    render();
  });

  bindSpotlight();
  bindGlobalListeners();
}

render();