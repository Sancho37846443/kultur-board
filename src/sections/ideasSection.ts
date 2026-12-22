import { IDEAS_STORAGE_KEY, IDEA_TOPICS } from '../data/ideasConfig';

interface IdeaDraft {
  id: string;
  topic: string;
  title: string;
  locationOrLink: string;
  details: string;
  createdAt: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function loadDrafts(): IdeaDraft[] {
  try {
    const raw = localStorage.getItem(IDEAS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as IdeaDraft[]) : [];
  } catch {
    return [];
  }
}

function saveDrafts(drafts: IdeaDraft[]): void {
  try {
    localStorage.setItem(IDEAS_STORAGE_KEY, JSON.stringify(drafts.slice(0, 12)));
  } catch {
    // Ignore storage issues
  }
}

function buildFormattedPitch(draft: Omit<IdeaDraft, 'id' | 'createdAt'>): string {
  return [
    `[Kultur-Board Vorschlag] ${draft.topic}`,
    `Titel: ${draft.title || '—'}`,
    `Ort / Link: ${draft.locationOrLink || '—'}`,
    `Details: ${draft.details || '—'}`,
  ].join('\n');
}

export function renderIdeasSection(root: HTMLElement): void {
  let topic = IDEA_TOPICS[0].label;
  let title = '';
  let locationOrLink = '';
  let details = '';
  let copied = false;
  let savedNotice = false;
  let drafts = loadDrafts();

  const draw = (): void => {
    const pitchText = buildFormattedPitch({ topic, title, locationOrLink, details });
    const activeTopicMeta = IDEA_TOPICS.find((t) => t.label === topic);

    root.innerHTML = `
      <section class="module-banner">
        <div>
          <span class="badge">Modul 03 · Ideen &amp; Feedback</span>
          <h1>Vorschläge strukturieren</h1>
          <p>Erzeugt einen sauberen Abgabe-Entwurf ohne Backend – direkt kopierbar für Team oder E-Mail.</p>
        </div>
        <div class="module-banner__stat">
          <strong>${drafts.length}</strong>
          <span>Entwürfe</span>
        </div>
      </section>

      <div class="ideas-layout">
        <form class="ideas-form" data-idea-form="true">
          <div class="field">
            <label for="idea-topic">Kategorie</label>
            <select id="idea-topic" class="select-input" data-idea-topic="true">
              ${IDEA_TOPICS.map(
                (t) => `<option value="${escapeHtml(t.label)}" ${t.label === topic ? 'selected' : ''}>${escapeHtml(t.label)}</option>`
              ).join('')}
            </select>
            ${activeTopicMeta ? `<small class="field__hint">${escapeHtml(activeTopicMeta.hint)}</small>` : ''}
          </div>

          <div class="field">
            <label for="idea-title">Titel / Kurzbezeichnung</label>
            <input
              id="idea-title"
              type="text"
              class="search-input"
              placeholder="z. B. Sonderausstellung Kunsthalle oder Film-AG Abend"
              value="${escapeHtml(title)}"
              data-idea-title="true"
            />
          </div>

          <div class="field">
            <label for="idea-link">Ort, Zeitraum oder Link (optional)</label>
            <input
              id="idea-link"
              type="text"
              class="search-input"
              placeholder="z. B. Ingolstadt · März 2027"
              value="${escapeHtml(locationOrLink)}"
              data-idea-link="true"
            />
          </div>

          <div class="field">
            <label for="idea-details">Begründung &amp; Zielgruppe</label>
            <textarea
              id="idea-details"
              class="textarea-input"
              rows="4"
              placeholder="Warum passt das ins Kultur-Board? Für welche Klassenstufen ist es spannend?"
              data-idea-details="true"
            >${escapeHtml(details)}</textarea>
          </div>

          <div class="hero__actions">
            <button type="submit" class="btn btn--primary">
              ${savedNotice ? 'Entwurf gespeichert ✓' : 'Entwurf speichern'}
            </button>
            <button type="button" class="btn" data-idea-copy="true">
              ${copied ? 'Text kopiert ✓' : 'Text kopieren'}
            </button>
          </div>
        </form>

        <aside class="ideas-side">
          <div class="preview-box">
            <div class="preview-box__head">
              <span class="badge">Live-Vorschau</span>
              <span class="event-card__meta">Klartext</span>
            </div>
            <pre class="preview-box__pre">${escapeHtml(pitchText)}</pre>
          </div>

          <div class="drafts-box">
            <div class="preview-box__head">
              <span class="badge">Lokale Entwürfe</span>
              ${
                drafts.length > 0
                  ? '<button type="button" class="link-btn" data-idea-clear="true">Leeren</button>'
                  : ''
              }
            </div>
            ${
              drafts.length === 0
                ? '<p class="empty-state empty-state--compact">Noch keine Entwürfe lokal gespeichert.</p>'
                : `<ul class="drafts-list">
                    ${drafts
                      .map(
                        (d) => `
                          <li class="drafts-item">
                            <strong>${escapeHtml(d.title || d.topic)}</strong>
                            <span>${escapeHtml(d.topic)} · ${escapeHtml(d.createdAt)}</span>
                          </li>
                        `
                      )
                      .join('')}
                  </ul>`
            }
          </div>
        </aside>
      </div>
    `;

    root.querySelector<HTMLSelectElement>('[data-idea-topic="true"]')?.addEventListener('change', (e) => {
      topic = (e.currentTarget as HTMLSelectElement).value;
      copied = false;
      savedNotice = false;
      draw();
    });

    root.querySelector<HTMLInputElement>('[data-idea-title="true"]')?.addEventListener('input', (e) => {
      title = (e.currentTarget as HTMLInputElement).value;
    });

    root.querySelector<HTMLInputElement>('[data-idea-link="true"]')?.addEventListener('input', (e) => {
      locationOrLink = (e.currentTarget as HTMLInputElement).value;
    });

    root.querySelector<HTMLTextAreaElement>('[data-idea-details="true"]')?.addEventListener('input', (e) => {
      details = (e.currentTarget as HTMLTextAreaElement).value;
    });

    root.querySelector<HTMLFormElement>('[data-idea-form="true"]')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const entry: IdeaDraft = {
        id: `${Date.now()}`,
        topic,
        title: title.trim() || 'Unbenannter Vorschlag',
        locationOrLink: locationOrLink.trim(),
        details: details.trim(),
        createdAt: new Date().toLocaleDateString('de-DE'),
      };
      drafts = [entry, ...drafts];
      saveDrafts(drafts);
      savedNotice = true;
      draw();
    });

    root.querySelector<HTMLButtonElement>('[data-idea-copy="true"]')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(buildFormattedPitch({ topic, title, locationOrLink, details }));
        copied = true;
        draw();
      } catch {
        copied = false;
      }
    });

    root.querySelector<HTMLButtonElement>('[data-idea-clear="true"]')?.addEventListener('click', () => {
      drafts = [];
      saveDrafts(drafts);
      draw();
    });
  };

  draw();
}