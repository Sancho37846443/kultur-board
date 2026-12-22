import type { CultureEvent } from '../data/events';

function toIcsUtc(input: string): string {
  const date = new Date(input);
  if (Number.isNaN(date.getTime())) {
    return '20270118T120000Z';
  }
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

function escapeIcs(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n');
}

export function downloadEventIcs(ev: CultureEvent): void {
  const dtStart = toIcsUtc(ev.startDate);
  const dtEnd = ev.endDate ? toIcsUtc(ev.endDate) : toIcsUtc(ev.startDate);
  const uid = `${ev.id}@kultur-board.local`;

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Kultur-Board//Ingolstadt//DE',
    'BEGIN:VEVENT',
    `UID:${escapeIcs(uid)}`,
    `DTSTAMP:${toIcsUtc(new Date().toISOString())}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${escapeIcs(ev.title)}`,
    `LOCATION:${escapeIcs(ev.location)}`,
    `DESCRIPTION:${escapeIcs(`${ev.summary} (${ev.priceLabel})`)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${ev.id}.ics`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}