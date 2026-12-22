import { IMPRINT_BLOCKS, IMPRINT_META } from '../data/imprint';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderImprintSection(root: HTMLElement): void {
  let copied = false;

  const plainText = [
    'IMPRESSUM — KULTUR-BOARD',
    `Stand: ${IMPRINT_META.lastUpdated} | ${IMPRINT_META.legalBasis}`,
    '',
    ...IMPRINT_BLOCKS.flatMap((b) => [b.title, ...b.lines.map((l) => `- ${l}`), '']),
  ].join('\n');

  const draw = (): void => {
    root.innerHTML = `
      <div class="section-head">
        <div>
          <h1>Impressum</h1>
          <p class="section-sub">${escapeHtml(IMPRINT_META.legalBasis)} · Stand ${escapeHtml(IMPRINT_META.lastUpdated)}</p>
        </div>
        <button type="button" class="btn" data-imprint-copy="true">
          ${copied ? 'Kopiert ✓' : 'Text kopieren'}
        </button>
      </div>

      <p class="imprint-note">${escapeHtml(IMPRINT_META.disclaimer)}</p>

      <div class="imprint-grid">
        ${IMPRINT_BLOCKS.map(
          (block) => `
            <section class="imprint-card">
              <div class="imprint-card__head">
                <span class="imprint-card__idx">${escapeHtml(block.label)}</span>
                <h2>${escapeHtml(block.title)}</h2>
              </div>
              <div class="imprint-card__body">
                ${block.lines.map((line) => `<p>${escapeHtml(line)}</p>`).join('')}
              </div>
            </section>
          `
        ).join('')}
      </div>
    `;

    root.querySelector<HTMLButtonElement>('[data-imprint-copy="true"]')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(plainText);
        copied = true;
        draw();
      } catch {
        copied = false;
      }
    });
  };

  draw();
}