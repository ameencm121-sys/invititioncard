// All invitation details live here — edit this file to update the site.
export const wedding = {
  groom: 'Ameen Yasir',
  bride: 'Zulfa Janees',
  groomShort: 'Ameen',
  brideShort: 'Zulfa',
  // Optional: shown as "S/O ..." and "D/O ..." on the Nikah card. Leave empty to hide.
  groomParents: '',
  brideParents: '',
  // 17 January 2027, Noon India Standard Time
  date: new Date('2027-01-17T12:00:00+05:30'),
  dateLabel: 'Sunday, 17 January 2027',
  timeLabel: 'Noon',
  venue: 'Hilton Auditorium',
  city: 'Manjeri, Malappuram, Kerala',
  mapQuery: 'Hilton Auditorium Manjeri',
}

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(wedding.mapQuery)}`
export const mapsEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(wedding.mapQuery)}&z=15&output=embed`

const fmt = (d) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
const start = wedding.date
const end = new Date(start.getTime() + 4 * 60 * 60 * 1000)
const title = `Wedding of ${wedding.groom} & ${wedding.bride}`
const location = `${wedding.venue}, ${wedding.city}`

export const googleCalendarLink =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  `&text=${encodeURIComponent(title)}` +
  `&dates=${fmt(start)}/${fmt(end)}` +
  `&details=${encodeURIComponent('We joyfully invite you to celebrate our Nikah.')}` +
  `&location=${encodeURIComponent(location)}`

export function downloadICS() {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wedding Invitation//EN',
    'BEGIN:VEVENT',
    `UID:ameen-zulfa-20270117@invite`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${title}`,
    `LOCATION:${location}`,
    'DESCRIPTION:We joyfully invite you to celebrate our Nikah.',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  const blob = new Blob([ics], { type: 'text/calendar' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'ameen-zulfa-wedding.ics'
  a.click()
  URL.revokeObjectURL(url)
}
