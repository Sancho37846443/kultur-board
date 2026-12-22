import './style.css';
import { renderEventsSection } from './sections/eventsSection';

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

function bindGlobalListeners(): void {
  if (globalListenersBound) return;
  globalListenersBound = true;

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  window.addEventListener('resize', () => {
    const nav = appEl.querySelector<HTMLElement>('[data-nav]');
    if (nav) syncIndicator(nav);
    updateScrollProgress();
  }, { passive: true });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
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
      document.activeElement?.tagName !== 'TEXTAREA';

    if (!isShortcut && !isSlash) return;

    e.preventDefault();
    if (activeTab !== 'events') {
      activeTab = 'events';
      render();
    }
    requestAnimationFrame(() => {
      const search = appEl.querySelector<HTMLInputElement>('[data-search="true"]');
      search?.focus();
    });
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

          <span class="kbd-hint" aria-hidden="true">Strg + K</span>
        </div>
      </header>

      <main class="main">
        <div class="stage" id="stage"></div>
      </main>

      <footer class="footer">
        <div class="footer__inner">
          <span>Katharinen-Gymnasium · Kulturlotsen</span>
          <span>Editorial Dark</span>
        </div>
      </footer>
    </div>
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
          Ein sauberer Raum für Veranstaltungen an Schule und Region, Einblicke hinter die Kulissen
          und Vorschläge aus der Schülerschaft.
        </p>
        <div class="hero__actions">
          <button type="button" class="btn btn--primary" data-jump="events">Events öffnen →</button>
          <button type="button" class="btn" data-jump="ideas">Idee einreichen</button>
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
          <p>Kompakte Recaps und Eindrücke zu Schulprojekten und Aktionen.</p>
        </button>
        <button type="button" class="bento__card" data-jump="ideas" data-spotlight>
          <div class="bento__top"><span>03</span><span class="bento__arrow">↗</span></div>
          <h2>Ideen &amp; Feedback</h2>
          <p>Vorschläge strukturiert sammeln und zur Prüfung vorbereiten.</p>
        </button>
      </section>
    `;
  } else if (activeTab === 'events') {
    renderEventsSection(stage);
  } else if (activeTab === 'backstage') {
    stage.innerHTML = `
      <section class="stub">
        <span class="badge">Modul 02</span>
        <h1>Hinter den Kulissen</h1>
        <p>Bereit für den Ausbau aus <code>src/data/backstage.ts</code>.</p>
        <button type="button" class="btn" data-jump="overview">← Zur Übersicht</button>
      </section>
    `;
  } else {
    stage.innerHTML = `
      <section class="stub">
        <span class="badge">Modul 03</span>
        <h1>Ideen &amp; Feedback</h1>
        <p>Bereit für den Ausbau aus <code>src/data/ideasConfig.ts</code>.</p>
        <button type="button" class="btn" data-jump="overview">← Zur Übersicht</button>
      </section>
    `;
  }

  appEl.querySelectorAll<HTMLButtonElement>('[data-tab], [data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = (btn.dataset.tab ?? btn.dataset.jump) as TabId | undefined;
      if (!next || next === activeTab) return;
      activeTab = next;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  appEl.querySelector<HTMLAnchorElement>('[data-brand="true"]')?.addEventListener('click', (e) => {
    e.preventDefault();
    activeTab = 'overview';
    render();
  });

  bindSpotlight();
  bindGlobalListeners();
}

render();