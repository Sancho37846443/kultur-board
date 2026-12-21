import './style.css';
import {
  CULTURE_CATEGORIES,
  INITIAL_ENTRIES,
  getVisibleEntries,
  type CultureCategory,
  type CultureEntry,
} from './data/entries';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) {
  throw new Error('#app container not found');
}
const appEl: HTMLDivElement = app;

let selectedCategory: CultureCategory | 'Alle' = 'Alle';
let includeArchive = false;

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderEntryCard(entry: CultureEntry): string {
  const safeLink =
    entry.link && /^https?:\/\//i.test(entry.link) ? escapeHtml(entry.link) : '';

  return `
    <article class="card ${entry.highlighted ? 'card--featured' : ''}">
      <div class="card__meta">
        <span class="badge">${escapeHtml(entry.category)}</span>
        <span class="card__date">${escapeHtml(entry.dateLabel)}</span>
      </div>
      <h2 class="card__title">${escapeHtml(entry.title)}</h2>
      <p class="card__location">${escapeHtml(entry.location)}</p>
      <p class="card__summary">${escapeHtml(entry.summary)}</p>
      <div class="card__footer">
        <span class="card__price">${escapeHtml(entry.priceLabel ?? 'Info folgt')}</span>
        ${
          safeLink
            ? `<a class="card__link" href="${safeLink}" target="_blank" rel="noopener noreferrer">Details</a>`
            : `<span class="card__status">${escapeHtml(entry.status)}</span>`
        }
      </div>
    </article>
  `;
}

function render(): void {
  const featured =
    INITIAL_ENTRIES.find((entry) => entry.highlighted && entry.status !== 'archive') ??
    INITIAL_ENTRIES.find((entry) => entry.status !== 'archive');

  const visibleEntries = getVisibleEntries(
    INITIAL_ENTRIES,
    selectedCategory,
    includeArchive
  );

  const filterButtons = ['Alle', ...CULTURE_CATEGORIES]
    .map((category) => {
      const isActive = selectedCategory === category;
      return `
        <button
          type="button"
          class="filter-btn ${isActive ? 'is-active' : ''}"
          data-category="${escapeHtml(category)}"
        >
          ${escapeHtml(category)}
        </button>
      `;
    })
    .join('');

  appEl.innerHTML = `
    <main class="board">
      <header class="board__header">
        <p class="board__eyebrow">Kultur-Board</p>
        <h1>Termine, Ausstellungen &amp; Tipps</h1>
        <p class="board__subtitle">Kompakte Übersicht für Schule und Region.</p>
      </header>

      ${
        featured
          ? `
        <section class="featured" aria-label="Als Nächstes">
          <p class="section-label">Als Nächstes</p>
          ${renderEntryCard(featured)}
        </section>
      `
          : ''
      }

      <section class="controls" aria-label="Filter">
        <div class="filters">${filterButtons}</div>
        <label class="archive-toggle">
          <input type="checkbox" id="archiveCheckbox" ${includeArchive ? 'checked' : ''} />
          <span>Archiv anzeigen</span>
        </label>
      </section>

      <section class="grid" aria-label="Einträge">
        ${
          visibleEntries.length > 0
            ? visibleEntries.map(renderEntryCard).join('')
            : '<p class="empty">Keine Einträge für diesen Filter.</p>'
        }
      </section>
    </main>
  `;

  appEl.querySelectorAll<HTMLButtonElement>('.filter-btn').forEach((button) => {
    button.addEventListener('click', () => {
      const nextCategory = button.dataset.category as CultureCategory | 'Alle' | undefined;
      if (!nextCategory) return;
      selectedCategory = nextCategory;
      render();
    });
  });

  const archiveCheckbox = appEl.querySelector<HTMLInputElement>('#archiveCheckbox');
  archiveCheckbox?.addEventListener('change', () => {
    includeArchive = Boolean(archiveCheckbox.checked);
    render();
  });
}

render();