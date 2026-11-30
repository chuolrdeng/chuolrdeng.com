import { HIDE_BANKEROM_PRICING_FOR_SCHOOL_REVIEW } from '../siteFlags'
import { bankeromOffers, bankeromQuizAreas } from './consultingData'

const SLOTS_KEY = 'bankerom-booked-slots-v1'

export function pad2(n) {
  return String(n).padStart(2, '0')
}

export function formatSlotDate(d) {
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}

export function slotKey(d, time) {
  return `${d.getFullYear()}${pad2(d.getMonth() + 1)}${pad2(d.getDate())}-${time.replace(/[: ]/g, '')}`
}

export function bookingDays() {
  const out = []
  const t = new Date()
  while (out.length < 7) {
    t.setDate(t.getDate() + 1)
    if (t.getDay() % 6 !== 0) out.push(new Date(t))
  }
  return out
}

export function readTakenSlots() {
  try {
    const raw = localStorage.getItem(SLOTS_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return new Set(Array.isArray(parsed) ? parsed : [])
  } catch {
    return new Set()
  }
}

export function markSlotTaken(key) {
  const set = readTakenSlots()
  set.add(key)
  try {
    localStorage.setItem(SLOTS_KEY, JSON.stringify([...set]))
  } catch {
    /* ignore */
  }
}

export function suggestPackageFromAnswers(answers) {
  const tot = answers.reduce((x, y) => x + y, 0)
  let key = 'bot'
  if (tot <= 6 || answers[3] <= 1) key = 'fit'
  else {
    const weak = [
      [answers[0], 'fit'],
      [answers[1], 'data'],
      [answers[4], 'team'],
    ].sort((a, b) => a[0] - b[0])[0]
    if (weak[0] <= 1) key = weak[1]
    else if (tot > 12) key = 'auto'
  }
  return { tot, stage: tot <= 6 ? 'Exploring' : tot <= 12 ? 'Preparing' : 'Ready', key }
}

export function scorecardText(answers, tot, stage, offerKey) {
  const offer = bankeromOffers[offerKey]
  return [
    'Bankerom AI readiness scorecard',
    `Score: ${tot} out of 18 (${stage})`,
    '',
    ...bankeromQuizAreas.map((n, i) => `${n}: ${answers[i]} of 3`),
    '',
    HIDE_BANKEROM_PRICING_FOR_SCHOOL_REVIEW
      ? `Suggested start: ${offer.n} (${offer.t})`
      : `Suggested start: ${offer.n} (${offer.t}, ${offer.p.toLowerCase()})`,
    '',
  ].join('\n')
}

export function googleCalendarUrl(pkgKey, date, time) {
  const offer = bankeromOffers[pkgKey]
  if (!offer || !date || !time) return ''
  let [hm, ap] = time.split(' ')
  let [h, m] = hm.split(':').map(Number)
  if (ap === 'PM' && h < 12) h += 12
  const y = `${date.getFullYear()}${pad2(date.getMonth() + 1)}${pad2(date.getDate())}`
  const end = new Date(2000, 0, 1, h, m + 30)
  const title = encodeURIComponent(`Bankerom intro call: ${offer.n}`)
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${y}T${pad2(h)}${pad2(m)}00/${y}T${pad2(end.getHours())}${pad2(end.getMinutes())}00&ctz=America/Los_Angeles`
}

export function icsContent(pkgKey, date, time) {
  const offer = bankeromOffers[pkgKey]
  const gcal = googleCalendarUrl(pkgKey, date, time)
  const match = gcal.match(/dates=([^&]+)/)
  if (!match) return ''
  const [start, end] = match[1].split('/')
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Bankerom//EN',
    'BEGIN:VEVENT',
    `UID:${slotKey(date, time)}@bankerom`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`,
    `DTSTART;TZID=America/Los_Angeles:${start}`,
    `DTEND;TZID=America/Los_Angeles:${end}`,
    `SUMMARY:Bankerom intro call: ${offer.n}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
}

export function downloadTextFile(filename, text) {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export function downloadIcs(filename, content) {
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
