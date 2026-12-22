import {
  EVENTS,
  type CultureEvent,
  type EventCategory,
  type PriceFilter,
} from '../data/events';
import { downloadEventIcs } from '../utils/ics';

const STORAGE_KEY = 'kb_watchlist_v1';
const CATEGORIES: EventCategory[] = [
  'Alle',
  'Schule & Bühne',
  'Ausstellungen',
  'Kino & Musik',
];

function loadWatchlist(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed)
      ? new Set(parsed.filter((x): x is string => typeof x === 'string'))
      : new Set();
  } catch {
    return new Set();
  }
}

function saveWatchlist(ids: Set<string>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(ids)));
  } catch {
    // Ignore storage quota / private mode issues
  }
}

function readUrlState(): {
  category: EventCategory;
  price: PriceFilter;
  query: string;
  archive: boolean;
  onlySaved: boolean;
  openId: string | null;
} {
  const params = new URLSearchParams(window.location.search);
  const rawCat = params.get('cat') as EventCategory | null;
  const category: EventCategory =
    rawCat && CATEGORIES.includes(rawCat) ? rawCat : 'Alle';

  const rawPrice = params.get('price') as PriceFilter | null;
  const price: PriceFilter =
    rawPrice && ['all', 'free', 'student'].includes(rawPrice) ? rawPrice : 'all';

  return {
    category,
    price,
    query: params.get('q') ?? '',
    archive: params.get('archive') === '1',
    onlySaved: params.get('saved') === '1',
    openId: params.get('event'),
  };
}

function writeUrlState(state: {
  category: EventCategory;
  price: PriceFilter;
  query: string;
  archive: boolean;
  onlySaved: boolean;
  openId: string | null;
}): void {
  const params = new URLSearchParams(window.location.search);
  params.set('tab', 'events');

  if (state.category === 'Alle') params.delete('cat');
  else params.set('cat', state.category);

  if (state.price === 'all') params.delete('price');
  else params.set('price', state.price);

  if (!state.query.trim()) params.delete('q');
  else params.set('q', state.query.trim());

  if (!state.archive) params.delete('archive');
  else params.set('archive', '1');

  if (!state.onlySaved) params.delete('saved');
  else params.set('saved', '1');

  if (!state.openId) params.delete('event');
  else params.set('event', state.openId);

  const nextUrl = `${window.location.pathname}?${params.toString()}`;
  window.history.replaceState(null, '', nextUrl);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderEventsSection(root: HTMLElement): void {
  const initial = readUrlState();
  let category: EventCategory = initial.category;
  let price: PriceFilter = initial.price;
  let query = initial.query;
  let includeArchive = initial.archive;
  let onlySaved = initial.onlySaved;
  let openEventId: string | null = initial.openId;
  let watchlist = loadWatchlist();
  let copiedLink = false;

  const getFiltered = (): CultureEvent[] => {
    const q = query.trim().toLowerCase();
    return EVENTS.filter((ev) => {
      if (!includeArchive && ev.isArchive) return false;
      if (category !== 'Alle' && ev.category !== category) return false;
      if (price === 'free' && ev.priceType !== 'free') return false;
      if (price === 'student' && !['free', 'student'].includes(ev.priceType)) return false;
      if (onlySaved && !watchlist.has(ev.id)) return false;
      if (!q) return true;
      const hay = [
        ev.title,
        ev.location,
        ev.summary,
        ev.category,
        ev.shortCheck.what,
        ev.shortCheck.forWhom,
        ...ev.tags,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  };

  const renderDrawer = (ev: CultureEvent | undefined): string => {
    if (!ev) return '';
    const saved = watchlist.has(ev.id);
    return `
      <div class="drawer-backdrop" data-close-drawer="true">
        <aside class="drawer" role="dialog" aria-modal="true" aria-label="${escapeHtml(ev.title)}">
          <div class="drawer__head">
            <span class="badge">${escapeHtml(ev.category)}</span>
            <button type="button" class="drawer__close" data-close-drawer="true" aria-label="Schließen">✕</button>
          </div>
          <p class="drawer__meta">${escapeHtml(ev.dateLabel)} · ${escapeHtml(ev.location)}</p>
          <h2 class="drawer__title">${escapeHtml(ev.title)}</h2>
          <p class="drawer__summary">${escapeHtml(ev.summary)}</p>

          <dl class="check-list">
            <div><dt>Was?</dt><dd>${escapeHtml(ev.shortCheck.what)}</dd></div>
            <div><dt>Für wen?</dt><dd>${escapeHtml(ev.shortCheck.forWhom)}</dd></div>
            <div><dt>Zugang &amp; Preis</dt><dd>${escapeHtml(ev.priceLabel)} — ${escapeHtml(ev.shortCheck.access)}</dd></div>
          </dl>

          <div class="drawer__actions">
            <button type="button" class="btn btn--primary" data-ics="${ev.id}">Kalender (.ics)</button>
            <button type="button" class="btn btn--secondary" data-save="${ev.id}">
              ${saved ? 'Gemerkt ✓' : 'Merken'}
            </button>
            <button type="button" class="btn btn--secondary" data-share="${ev.id}">
              ${copiedLink ? 'Link kopiert ✓' : 'Link teilen'}
            </button>
          </div>
        </aside>
      </div>
    `;
  };

  const draw = (): void => {
    writeUrlState({ category, price, query, archive: includeArchive, onlySaved, openId: openEventId });
    const list = getFiltered();
    const activeEvent = openEventId ? EVENTS.find((e) => e.id === openEventId) : undefined;

    root.innerHTML = `
      <section class="events-toolbar" aria-label="Filter und Suche">
        <div class="events-toolbar__row">
          <input
            type="search"
            class="search-input"
            placeholder="Suche nach Titel, Ort, Film, Theater …"
            value="${escapeHtml(query)}"
            data-search="true"
            aria-label="Events durchsuchen"
          />
          <div class="toolbar-toggles">
            <button
              type="button"
              class="chip ${onlySaved ? 'is-active' : ''}"
              data-saved-toggle="true"
            >
              Merkliste (${watchlist.size})
            </button>
            <label class="chip chip--check">
              <input type="checkbox" data-archive-toggle="true" ${includeArchive ? 'checked' : ''} />
              <span>Archiv</span>
            </label>
          </div>
        </div>

        <div class="events-toolbar__row">
          <div class="filter-group" role="group" aria-label="Kategorie">
            ${CATEGORIES.map(
              (cat) => `
                <button
                  type="button"
                  class="chip ${category === cat ? 'is-active' : ''}"
                  data-cat="${escapeHtml(cat)}"
                >
                  ${escapeHtml(cat)}
                </button>
              `
            ).join('')}
          </div>

          <div class="filter-group" role="group" aria-label="Preis">
            <button type="button" class="chip ${price === 'all' ? 'is-active' : ''}" data-price="all">Alle Preise</button>
            <button type="button" class="chip ${price === 'free' ? 'is-active' : ''}" data-price="free">Kostenlos</button>
            <button type="button" class="chip ${price === 'student' ? 'is-active' : ''}" data-price="student">Schülerpreis / Frei</button>
          </div>
        </div>
      </section>

      <div class="events-count">
        <span>${list.length} ${list.length === 1 ? 'Eintrag' : 'Einträge'}</span>
        ${
          query || category !== 'Alle' || price !== 'all' || onlySaved || includeArchive
            ? '<button type="button" class="link-btn" data-reset="true">Filter zurücksetzen</button>'
            : ''
        }
      </div>

      ${
        list.length === 0
          ? '<p class="empty-state">Keine passenden Einträge gefunden.</p>'
          : `<section class="events-grid" aria-label="Veranstaltungen">
              ${list
                .map((ev) => {
                  const saved = watchlist.has(ev.id);
                  return `
                    <article class="event-card ${ev.isArchive ? 'is-archive' : ''}">
                      <div class="event-card__top">
                        <span class="badge">${escapeHtml(ev.category)}</span>
                        <button
                          type="button"
                          class="bookmark-btn ${saved ? 'is-saved' : ''}"
                          data-save="${ev.id}"
                          aria-label="${saved ? 'Von Merkliste entfernen' : 'Auf Merkliste setzen'}"
                        >
                          ${saved ? '★' : '☆'}
                        </button>
                      </div>
                      <p class="event-card__meta">${escapeHtml(ev.dateLabel)} · ${escapeHtml(ev.location)}</p>
                      <h3 class="event-card__title">${escapeHtml(ev.title)}</h3>
                      <p class="event-card__summary">${escapeHtml(ev.summary)}</p>
                      <ul class="quick-check">
                        <li><strong>Kurzcheck:</strong> ${escapeHtml(ev.shortCheck.what)}</li>
                        <li><strong>Preis:</strong> ${escapeHtml(ev.priceLabel)}</li>
                      </ul>
                      <div class="event-card__foot">
                        <button type="button" class="link-btn" data-open="${ev.id}">Details &amp; .ics →</button>
                      </div>
                    </article>
                  `;
                })
                .join('')}
            </section>`
      }

      ${renderDrawer(activeEvent)}
    `;

    root.querySelector<HTMLInputElement>('[data-search="true"]')?.addEventListener('input', (e) => {
      query = (e.currentTarget as HTMLInputElement).value;
      draw();
    });

    root.querySelectorAll<HTMLButtonElement>('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        category = (btn.dataset.cat as EventCategory) ?? 'Alle';
        draw();
      });
    });

    root.querySelectorAll<HTMLButtonElement>('[data-price]').forEach((btn) => {
      btn.addEventListener('click', () => {
        price = (btn.dataset.price as PriceFilter) ?? 'all';
        draw();
      });
    });

    root.querySelector<HTMLButtonElement>('[data-saved-toggle="true"]')?.addEventListener('click', () => {
      onlySaved = !onlySaved;
      draw();
    });

    root.querySelector<HTMLInputElement>('[data-archive-toggle="true"]')?.addEventListener('change', (e) => {
      includeArchive = (e.currentTarget as HTMLInputElement).checked;
      draw();
    });

    root.querySelector<HTMLButtonElement>('[data-reset="true"]')?.addEventListener('click', () => {
      category = 'Alle';
      price = 'all';
      query = '';
      includeArchive = false;
      onlySaved = false;
      draw();
    });

    root.querySelectorAll<HTMLButtonElement>('[data-save]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.save;
        if (!id) return;
        if (watchlist.has(id)) watchlist.delete(id);
        else watchlist.add(id);
        watchlist = new Set(watchlist);
        saveWatchlist(watchlist);
        draw();
      });
    });

    root.querySelectorAll<HTMLButtonElement>('[data-open]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openEventId = btn.dataset.open ?? null;
        copiedLink = false;
        draw();
      });
    });

    root.querySelectorAll<HTMLElement>('[data-close-drawer="true"]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target !== el) return;
        openEventId = null;
        copiedLink = false;
        draw();
      });
    });

    root.querySelectorAll<HTMLButtonElement>('[data-ics]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ev = EVENTS.find((item) => item.id === btn.dataset.ics);
        if (ev) downloadEventIcs(ev);
      });
    });

    root.querySelectorAll<HTMLButtonElement>('[data-share]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          copiedLink = true;
          draw();
        } catch {
          copiedLink = false;
        }
      });
    });
  };

  draw();
}