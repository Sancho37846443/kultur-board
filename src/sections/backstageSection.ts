import {
  BACKSTAGE_ENTRIES,
  type BackstageCategory,
  type BackstageEntry,
} from '../data/backstage';

const CATEGORIES: BackstageCategory[] = ['Alle', 'Theater', 'Medien', 'Schule'];

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderBackstageSection(root: HTMLElement): void {
  let category: BackstageCategory = 'Alle';
  let query = '';
  let openId: string | null = null;

  const filtered = (): BackstageEntry[] => {
    const q = query.trim().toLowerCase();
    return BACKSTAGE_ENTRIES.filter((entry) => {
      if (category !== 'Alle' && entry.category !== category) return false;
      if (!q) return true;
      return `${entry.title} ${entry.location} ${entry.tags.join(' ')}`.toLowerCase().includes(q);
    });
  };

  const renderDrawer = (entry: BackstageEntry | undefined): string => {
    if (!entry) return '';
    return `
      <div class="drawer-backdrop" data-bs-close="true">
        <aside class="drawer" role="dialog" aria-modal="true" aria-label="${escapeHtml(entry.title)}">
          <div class="drawer__head">
            <span class="badge">${escapeHtml(entry.category)} · ${escapeHtml(entry.status)}</span>
            <button type="button" class="drawer__close" data-bs-close="true" aria-label="Schließen">✕</button>
          </div>
          <p class="drawer__meta">${escapeHtml(entry.dateLabel)} · ${escapeHtml(entry.location)}</p>
          <h2 class="drawer__title">${escapeHtml(entry.title)}</h2>
          <p class="drawer__summary">${escapeHtml(entry.summary)}</p>
          <dl class="check-list">
            <div>
              <dt>Highlights</dt>
              <dd>
                <ul class="detail-bullets">
                  ${entry.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
                </ul>
              </dd>
            </div>
            <div>
              <dt>Team-Notiz</dt>
              <dd>${escapeHtml(entry.teamNote)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    `;
  };

  const draw = (): void => {
    const items = filtered();
    const active = openId ? BACKSTAGE_ENTRIES.find((e) => e.id === openId) : undefined;

    root.innerHTML = `
      <div class="section-head">
        <h1>Backstage</h1>
        <span class="section-count">${items.length} / ${BACKSTAGE_ENTRIES.length}</span>
      </div>

      <section class="events-toolbar" aria-label="Filter">
        <div class="events-toolbar__row">
          <input
            type="search"
            class="search-input"
            placeholder="Suchen …"
            value="${escapeHtml(query)}"
            data-bs-search="true"
          />
          <div class="filter-group">
            ${CATEGORIES.map(
              (cat) => `
                <button
                  type="button"
                  class="chip ${category === cat ? 'is-active' : ''}"
                  data-bs-cat="${escapeHtml(cat)}"
                >
                  ${escapeHtml(cat)}
                </button>
              `
            ).join('')}
          </div>
        </div>
      </section>

      ${
        items.length === 0
          ? '<p class="empty-state">Keine Treffer.</p>'
          : `<section class="events-grid">
              ${items
                .map(
                  (entry) => `
                    <article class="event-card event-card--compact">
                      <div class="event-card__top">
                        <span class="event-card__meta">${escapeHtml(entry.dateLabel)}</span>
                        <span class="status-pill">${escapeHtml(entry.status)}</span>
                      </div>
                      <h3 class="event-card__title">${escapeHtml(entry.title)}</h3>
                      <div class="event-card__foot">
                        <span class="event-card__meta">${escapeHtml(entry.category)}</span>
                        <button type="button" class="link-btn" data-bs-open="${entry.id}">Öffnen →</button>
                      </div>
                    </article>
                  `
                )
                .join('')}
            </section>`
      }

      ${renderDrawer(active)}
    `;

    root.querySelector<HTMLInputElement>('[data-bs-search="true"]')?.addEventListener('input', (e) => {
      query = (e.currentTarget as HTMLInputElement).value;
      draw();
    });

    root.querySelectorAll<HTMLButtonElement>('[data-bs-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        category = (btn.dataset.bsCat as BackstageCategory) ?? 'Alle';
        draw();
      });
    });

    root.querySelectorAll<HTMLButtonElement>('[data-bs-open]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openId = btn.dataset.bsOpen ?? null;
        draw();
      });
    });

    root.querySelectorAll<HTMLElement>('[data-bs-close="true"]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target !== el) return;
        openId = null;
        draw();
      });
    });
  };

  draw();
}