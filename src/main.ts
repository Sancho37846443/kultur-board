import './style.css';

type TabId = 'uebersicht' | 'events' | 'backstage' | 'ideen';

interface TabConfig {
  id: TabId;
  label: string;
  tag: string;
}

const TABS: TabConfig[] = [
  { id: 'uebersicht', label: 'Übersicht', tag: '01' },
  { id: 'events', label: 'Events', tag: '02' },
  { id: 'backstage', label: 'Hinter den Kulissen', tag: '03' },
  { id: 'ideen', label: 'Ideen & Feedback', tag: '04' },
];

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) {
  throw new Error('#app container not found');
}
const appEl: HTMLDivElement = app;

let activeTab: TabId = 'uebersicht';

function renderSection(tab: TabId): string {
  if (tab === 'uebersicht') {
    return `
      <section class="hero reveal" data-reveal>
        <div class="hero__glow" aria-hidden="true"></div>
        <div class="hero__meta">
          <span class="pill"><i class="pill__pulse" aria-hidden="true"></i>Grundgerüst · Aktiv</span>
          <span class="meta-text">Katharinen-Gymnasium · Ingolstadt</span>
        </div>

        <h1 class="hero__title">
          Kultur, Bühne und Tipps —
          <span class="hero__title-accent">modern kuratiert.</span>
        </h1>

        <p class="hero__lead">
          Das neue Kultur-Board der Kulturlotsen. Klar strukturiert in eigenständige Bereiche,
          mit ruhiger Typografie, fließender Bewegung und echtem Nutzen für den Schulalltag.
        </p>

        <div class="hero__actions">
          <button type="button" class="btn btn--primary" data-jump="events">
            <span>Events entdecken</span>
            <svg class="btn__icon" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3.5 8h9m0 0-3.5-3.5M12.5 8 9 11.5" />
            </svg>
          </button>
          <button type="button" class="btn btn--secondary" data-jump="ideen">
            <span>Idee einreichen</span>
          </button>
        </div>

        <div class="hero__metrics" aria-label="Projektkennzahlen">
          <div class="metric">
            <span class="metric__value">03</span>
            <span class="metric__label">Getrennte Bereiche</span>
          </div>
          <div class="metric">
            <span class="metric__value">0 €</span>
            <span class="metric__label">Statischer Stack</span>
          </div>
          <div class="metric">
            <span class="metric__value">100%</span>
            <span class="metric__label">Responsive Grid</span>
          </div>
        </div>
      </section>

      <section class="cards" aria-label="Bereiche im Überblick">
        <button type="button" class="card reveal" data-jump="events" data-tilt data-reveal>
          <div class="card__shine" aria-hidden="true"></div>
          <div class="card__top">
            <span class="card__num">01</span>
            <span class="card__badge">Termine</span>
          </div>
          <h2 class="card__title">Events</h2>
          <p class="card__desc">
            Schul- und Regionaltermine mit Kurzcheck, Preis-Filter, Detail-Drawer und .ics-Export.
          </p>
          <div class="card__footer">
            <span>Modul folgt</span>
            <span class="card__arrow" aria-hidden="true">↗</span>
          </div>
        </button>

        <button type="button" class="card reveal" data-jump="backstage" data-tilt data-reveal>
          <div class="card__shine" aria-hidden="true"></div>
          <div class="card__top">
            <span class="card__num">02</span>
            <span class="card__badge">Recaps</span>
          </div>
          <h2 class="card__title">Hinter den Kulissen</h2>
          <p class="card__desc">
            Kurze Einblicke, Fotos und Eindrücke zu Proben, Aufbauten und Projekten.
          </p>
          <div class="card__footer">
            <span>Modul folgt</span>
            <span class="card__arrow" aria-hidden="true">↗</span>
          </div>
        </button>

        <button type="button" class="card reveal" data-jump="ideen" data-tilt data-reveal>
          <div class="card__shine" aria-hidden="true"></div>
          <div class="card__top">
            <span class="card__num">03</span>
            <span class="card__badge">Input</span>
          </div>
          <h2 class="card__title">Ideen &amp; Feedback</h2>
          <p class="card__desc">
            Vorschläge für Filme, Ausstellungen, Stücke und Verbesserungen direkt sammeln.
          </p>
          <div class="card__footer">
            <span>Modul folgt</span>
            <span class="card__arrow" aria-hidden="true">↗</span>
          </div>
        </button>
      </section>
    `;
  }

  const copy: Record<Exclude<TabId, 'uebersicht'>, { code: string; title: string; text: string }> = {
    events: {
      code: 'BEREICH 01',
      title: 'Events',
      text: 'Grundgerüst bereit. Hier bauen wir als Nächstes Suche, Mehrfach-Filter, Detail-Drawer und .ics-Export ein.',
    },
    backstage: {
      code: 'BEREICH 02',
      title: 'Hinter den Kulissen',
      text: 'Grundgerüst bereit. Hier folgen kompakte Recaps und Bildstrecken nach Veranstaltungen.',
    },
    ideen: {
      code: 'BEREICH 03',
      title: 'Ideen & Feedback',
      text: 'Grundgerüst bereit. Hier entsteht der Einreichungs-Workflow für Vorschläge aus der Schülerschaft.',
    },
  };

  const item = copy[tab];
  return `
    <section class="stub reveal" data-reveal>
      <div class="stub__head">
        <span class="pill">${item.code}</span>
        <span class="meta-text">In Vorbereitung</span>
      </div>
      <h1 class="stub__title">${item.title}</h1>
      <p class="hero__lead">${item.text}</p>
      <div class="hero__actions">
        <button type="button" class="btn btn--secondary" data-jump="uebersicht">
          <span>← Zurück zur Übersicht</span>
        </button>
      </div>
    </section>
  `;
}

function syncNavIndicator(nav: HTMLElement): void {
  const active = nav.querySelector<HTMLButtonElement>('.nav__btn.is-active');
  const indicator = nav.querySelector<HTMLSpanElement>('.nav__indicator');
  if (!active || !indicator) return;

  indicator.style.width = `${active.offsetWidth}px`;
  indicator.style.transform = `translateX(${active.offsetLeft - nav.clientLeft}px)`;
}

function bindInteractions(): void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const nav = appEl.querySelector<HTMLElement>('[data-nav]');
  if (nav) {
    requestAnimationFrame(() => syncNavIndicator(nav));
    window.addEventListener('resize', () => syncNavIndicator(nav), { passive: true });
  }

  // Staggered reveal
  const revealEls = Array.from(appEl.querySelectorAll<HTMLElement>('[data-reveal]'));
  if (reduced) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    revealEls.forEach((el, idx) => {
      el.style.setProperty('--delay', `${idx * 65}ms`);
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => observer.observe(el));
    requestAnimationFrame(() => {
      revealEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96) {
          el.classList.add('is-visible');
          observer.unobserve(el);
        }
      });
    });
  }

  // Subtle 3D tilt + spotlight on cards
  if (!reduced) {
    appEl.querySelectorAll<HTMLElement>('[data-tilt]').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rx = (0.5 - py) * 7;
        const ry = (px - 0.5) * 9;
        card.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
        card.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
        card.style.setProperty('--sx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--sy', `${(py * 100).toFixed(1)}%`);
      });

      card.addEventListener('pointerleave', () => {
        card.style.removeProperty('--rx');
        card.style.removeProperty('--ry');
        card.style.removeProperty('--sx');
        card.style.removeProperty('--sy');
      });
    });
  }
}

function render(): void {
  appEl.innerHTML = `
    <div class="app-shell">
      <div class="ambient-bg" aria-hidden="true"></div>

      <header class="topbar">
        <div class="topbar__inner">
          <a class="brand" href="#uebersicht" data-brand="true">
            <span class="brand__mark" aria-hidden="true">KB</span>
            <span class="brand__copy">
              <span class="brand__name">Kultur-Board</span>
              <span class="brand__sub">Kulturlotsen · IN</span>
            </span>
          </a>

          <nav class="nav" data-nav aria-label="Hauptnavigation">
            <span class="nav__indicator" aria-hidden="true"></span>
            ${TABS.map(
              (tab) => `
                <button
                  type="button"
                  class="nav__btn ${activeTab === tab.id ? 'is-active' : ''}"
                  data-tab="${tab.id}"
                >
                  <span class="nav__tag">${tab.tag}</span>
                  <span>${tab.label}</span>
                </button>
              `
            ).join('')}
          </nav>
        </div>
      </header>

      <main class="main">
        <div class="stage" data-stage="${activeTab}">
          ${renderSection(activeTab)}
        </div>
      </main>

      <footer class="footer">
        <div class="footer__inner">
          <span>Kultur-Board · Katharinen-Gymnasium Ingolstadt</span>
          <span class="meta-text">Grundgerüst · Editorial Grau</span>
        </div>
      </footer>
    </div>
  `;

  appEl.querySelectorAll<HTMLButtonElement>('[data-tab], [data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = (btn.dataset.tab ?? btn.dataset.jump) as TabId | undefined;
      if (!target || target === activeTab) return;
      activeTab = target;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  appEl.querySelector<HTMLAnchorElement>('[data-brand="true"]')?.addEventListener('click', (e) => {
    e.preventDefault();
    if (activeTab === 'uebersicht') return;
    activeTab = 'uebersicht';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  bindInteractions();
}

render();