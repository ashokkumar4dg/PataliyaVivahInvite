export interface CalendarEvent {
  id: string;
  title: string;
  icsStart: string;
  icsEnd: string;
  description: string;
  location: string;
}

function buildVEvent(ev: CalendarEvent): string {
  return [
    'BEGIN:VEVENT',
    `UID:${ev.id}@pataliya-wedding-2026`,
    `DTSTART;TZID=Asia/Kolkata:${ev.icsStart}`,
    `DTEND;TZID=Asia/Kolkata:${ev.icsEnd}`,
    `SUMMARY:${ev.title}`,
    `DESCRIPTION:${ev.description} (Time as per shubh lagna)`,
    `LOCATION:${ev.location}`,
    'END:VEVENT',
  ].join('\r\n');
}

export function downloadIcs(events: CalendarEvent[], filename: string) {
  const body = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Pataliya Family Wedding//EN',
    'CALSCALE:GREGORIAN',
    ...events.map(buildVEvent),
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([body], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
