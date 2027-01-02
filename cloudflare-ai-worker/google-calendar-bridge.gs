/**
 * Google Calendar + Google Meet Bridge for juanpablogd.com AI Assistant
 * Host account (Meet Pro / Gemini AI Pro): juanpabgd2@gmail.com
 * Official contact copy (invite CC): contact.juannppgd@gmail.com
 *
 * Setup (90 seconds):
 * 1. Open https://script.google.com signed in as juanpabgd2@gmail.com
 * 2. Create a new project and paste this entire file into Code.gs
 * 3. Left sidebar -> Services (+) -> add "Google Calendar API" (Calendar v3)
 * 4. Project Settings -> Script Properties -> add BOOKING_SECRET = <your secret>
 *    (or run setBookingSecret() once after replacing the value below)
 * 5. Deploy -> New deployment -> Web app
 *    - Execute as: Me (juanpabgd2@gmail.com)
 *    - Who has access: Anyone
 * 6. Authorize permissions and copy the https://script.google.com/macros/s/.../exec URL
 */

const CALENDAR_ID = 'primary'
const CONTACT_COPY_EMAIL = 'contact.juannppgd@gmail.com'
const TIME_ZONE = 'America/Bogota'
const COT_OFFSET = '-05:00'
const MIN_NOTICE_HOURS = 2
const MAX_DAYS_AHEAD = 30
const INTERNAL_BLOCK_MINUTES = 30
const DAY_START_HOUR = 7
const DAY_END_HOUR = 21 // Last slot starts at 20:30
const FALLBACK_SECRET = 'REPLACE_WITH_BOOKING_SECRET'

function getExpectedSecret() {
  const stored = PropertiesService.getScriptProperties().getProperty('BOOKING_SECRET')
  return (stored || FALLBACK_SECRET || '').trim()
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON)
}

function pad2(n) {
  return n < 10 ? '0' + n : String(n)
}

function getCotParts(dateObj) {
  const d = dateObj || new Date()
  const formatted = Utilities.formatDate(d, TIME_ZONE, 'yyyy-MM-dd HH:mm')
  const parts = formatted.split(' ')
  const dateStr = parts[0]
  const timeStr = parts[1]
  const hm = timeStr.split(':')
  return {
    dateStr: dateStr,
    hour: parseInt(hm[0], 10),
    minute: parseInt(hm[1], 10),
    timeStr: timeStr,
  }
}

function parseDateStr(dateStr) {
  if (typeof dateStr !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return null
  }
  const parts = dateStr.split('-').map(function (p) { return parseInt(p, 10) })
  const y = parts[0]
  const m = parts[1]
  const d = parts[2]
  if (m < 1 || m > 12 || d < 1 || d > 31) return null
  const test = new Date(Date.UTC(y, m - 1, d, 12, 0, 0))
  if (
    test.getUTCFullYear() !== y ||
    test.getUTCMonth() !== m - 1 ||
    test.getUTCDate() !== d
  ) {
    return null
  }
  return { year: y, month: m, day: d }
}

function addDaysToDateStr(dateStr, days) {
  const p = parseDateStr(dateStr)
  if (!p) return getCotParts(new Date()).dateStr
  const dt = new Date(Date.UTC(p.year, p.month - 1, p.day + days, 12, 0, 0))
  return (
    dt.getUTCFullYear() +
    '-' +
    pad2(dt.getUTCMonth() + 1) +
    '-' +
    pad2(dt.getUTCDate())
  )
}

function buildCotIso(dateStr, minutesFromMidnight) {
  const h = Math.floor(minutesFromMidnight / 60)
  const m = minutesFromMidnight % 60
  return dateStr + 'T' + pad2(h) + ':' + pad2(m) + ':00' + COT_OFFSET
}

function formatCotIsoFromMs(ms) {
  const formatted = Utilities.formatDate(new Date(ms), TIME_ZONE, "yyyy-MM-dd'T'HH:mm:ss")
  return formatted + COT_OFFSET
}

function format12Hour(minutesFromMidnight) {
  const h24 = Math.floor(minutesFromMidnight / 60)
  const m = minutesFromMidnight % 60
  const suffix = h24 >= 12 ? 'p.m.' : 'a.m.'
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12
  return h12 + ':' + pad2(m) + ' ' + suffix
}

function parseTimeToMinutes(timeStr) {
  if (typeof timeStr !== 'string') return null
  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})$/)
  if (!match) return null
  const h = parseInt(match[1], 10)
  const m = parseInt(match[2], 10)
  if (h < 0 || h > 23 || m < 0 || m > 59) return null
  return h * 60 + m
}

function getBusyIntervals(timeMinIso, timeMaxIso) {
  const result = Calendar.Freebusy.query({
    timeMin: timeMinIso,
    timeMax: timeMaxIso,
    timeZone: TIME_ZONE,
    items: [{ id: CALENDAR_ID }],
  })
  const calData = result && result.calendars && result.calendars[CALENDAR_ID]
  const busy = calData && Array.isArray(calData.busy) ? calData.busy : []
  return busy.map(function (item) {
    return {
      startMs: new Date(item.start).getTime(),
      endMs: new Date(item.end).getTime(),
    }
  })
}

function isSlotFree(slotStartMs, slotEndMs, busyIntervals) {
  for (var i = 0; i < busyIntervals.length; i++) {
    var b = busyIntervals[i]
    if (slotStartMs < b.endMs && slotEndMs > b.startMs) {
      return false
    }
  }
  return true
}

function getFreeSlotsForDay(dateStr, minStartMs) {
  var dayMinIso = dateStr + 'T' + pad2(DAY_START_HOUR) + ':00:00' + COT_OFFSET
  var dayMaxIso = dateStr + 'T' + pad2(DAY_END_HOUR) + ':00:00' + COT_OFFSET
  var busyIntervals = getBusyIntervals(dayMinIso, dayMaxIso)

  var free = []
  var startMin = DAY_START_HOUR * 60
  var lastStartMin = DAY_END_HOUR * 60 - INTERNAL_BLOCK_MINUTES

  for (var mins = startMin; mins <= lastStartMin; mins += 30) {
    var startIso = buildCotIso(dateStr, mins)
    var endIso = buildCotIso(dateStr, mins + INTERNAL_BLOCK_MINUTES)
    var startMs = new Date(startIso).getTime()
    var endMs = new Date(endIso).getTime()

    if (startMs < minStartMs) continue
    if (isSlotFree(startMs, endMs, busyIntervals)) {
      free.push({
        mins: mins,
        startIso: startIso,
        endIso: endIso,
        timeCot: pad2(Math.floor(mins / 60)) + ':' + pad2(mins % 60),
        labelCot: format12Hour(mins),
      })
    }
  }
  return free
}

function pickSpaced(candidates, maxCount, minGapMinutes) {
  var chosen = []
  for (var i = 0; i < candidates.length && chosen.length < maxCount; i++) {
    var c = candidates[i]
    var tooClose = false
    for (var j = 0; j < chosen.length; j++) {
      if (Math.abs(chosen[j].mins - c.mins) < minGapMinutes) {
        tooClose = true
        break
      }
    }
    if (!tooClose) chosen.push(c)
  }
  if (chosen.length < maxCount) {
    for (var k = 0; k < candidates.length && chosen.length < maxCount; k++) {
      var cand = candidates[k]
      var exists = false
      for (var m = 0; m < chosen.length; m++) {
        if (chosen[m].mins === cand.mins) {
          exists = true
          break
        }
      }
      if (!exists) chosen.push(cand)
    }
  }
  return chosen
}

function curateSlots(freeSlots, dateStr, preferredTime, period) {
  var maxSlots = 3
  var exactAvailable = false
  var selected = []

  var preferredMins = parseTimeToMinutes(preferredTime)

  if (preferredMins !== null) {
    for (var i = 0; i < freeSlots.length; i++) {
      if (Math.abs(freeSlots[i].mins - preferredMins) === 0) {
        exactAvailable = true
        break
      }
    }
    var sortedByProximity = freeSlots.slice().sort(function (a, b) {
      var diffA = Math.abs(a.mins - preferredMins)
      var diffB = Math.abs(b.mins - preferredMins)
      if (diffA !== diffB) return diffA - diffB
      return a.mins - b.mins
    })
    selected = pickSpaced(sortedByProximity, maxSlots, 60)
  } else if (period === 'morning' || period === 'afternoon' || period === 'evening') {
    var rangeMin = 8 * 60 + 30
    var rangeMax = 11 * 60 + 30
    if (period === 'afternoon') {
      rangeMin = 14 * 60
      rangeMax = 17 * 60 + 30
    } else if (period === 'evening') {
      rangeMin = 18 * 60
      rangeMax = 20 * 60 + 30
    }
    var inPeriod = freeSlots.filter(function (s) {
      return s.mins >= rangeMin && s.mins <= rangeMax
    })
    var pool = inPeriod.length > 0 ? inPeriod : freeSlots
    selected = pickSpaced(pool, maxSlots, 90)
  } else {
    var dateParts = parseDateStr(dateStr)
    var seed = dateParts ? dateParts.day % 2 : 0
    var targetMins = seed === 0
      ? [9 * 60 + 30, 14 * 60 + 30, 17 * 60]
      : [10 * 60, 15 * 60, 18 * 60]

    var pickedByTarget = []
    for (var t = 0; t < targetMins.length; t++) {
      var target = targetMins[t]
      var ranked = freeSlots.slice().sort(function (a, b) {
        return Math.abs(a.mins - target) - Math.abs(b.mins - target)
      })
      for (var r = 0; r < ranked.length; r++) {
        var candidate = ranked[r]
        var already = pickedByTarget.some(function (p) { return p.mins === candidate.mins })
        if (!already) {
          var farEnough = pickedByTarget.every(function (p) { return Math.abs(p.mins - candidate.mins) >= 90 })
          if (farEnough || r === ranked.length - 1) {
            pickedByTarget.push(candidate)
            break
          }
        }
      }
    }
    selected = pickSpaced(pickedByTarget.length > 0 ? pickedByTarget : freeSlots, maxSlots, 90)
  }

  selected.sort(function (a, b) { return a.mins - b.mins })
  return {
    exactAvailable: exactAvailable,
    slots: selected.map(function (s) {
      return {
        startIso: s.startIso,
        endIso: s.endIso,
        timeCot: s.timeCot,
        labelCot: s.labelCot,
      }
    }),
  }
}

function handleCheckAvailability(payload) {
  var nowMs = Date.now()
  var minStartMs = nowMs + MIN_NOTICE_HOURS * 60 * 60 * 1000
  var todayCot = getCotParts(new Date(nowMs)).dateStr
  var maxDateCot = addDaysToDateStr(todayCot, MAX_DAYS_AHEAD)

  var requestedDate = typeof payload.date === 'string' && parseDateStr(payload.date)
    ? payload.date
    : todayCot

  if (requestedDate < todayCot) {
    requestedDate = todayCot
  }
  if (requestedDate > maxDateCot) {
    requestedDate = maxDateCot
  }

  var targetDate = requestedDate
  var shiftedToNextDay = false
  var freeSlots = getFreeSlotsForDay(targetDate, minStartMs)

  for (var offset = 1; offset <= 7 && freeSlots.length === 0; offset++) {
    var nextDate = addDaysToDateStr(requestedDate, offset)
    if (nextDate > maxDateCot) break
    freeSlots = getFreeSlotsForDay(nextDate, minStartMs)
    if (freeSlots.length > 0) {
      targetDate = nextDate
      shiftedToNextDay = true
    }
  }

  if (freeSlots.length === 0) {
    return {
      ok: true,
      date: targetDate,
      exactAvailable: false,
      shiftedToNextDay: shiftedToNextDay,
      timezone: TIME_ZONE,
      slots: [],
    }
  }

  var curated = curateSlots(
    freeSlots,
    targetDate,
    shiftedToNextDay ? '' : payload.preferredTime,
    payload.period
  )

  return {
    ok: true,
    date: targetDate,
    exactAvailable: curated.exactAvailable,
    shiftedToNextDay: shiftedToNextDay,
    timezone: TIME_ZONE,
    slots: curated.slots,
  }
}

function handleBookMeeting(payload) {
  var clientName = typeof payload.clientName === 'string' ? payload.clientName.trim().slice(0, 80) : ''
  var clientEmail = typeof payload.clientEmail === 'string' ? payload.clientEmail.trim().toLowerCase().slice(0, 120) : ''
  var topic = typeof payload.topic === 'string' ? payload.topic.trim().slice(0, 300) : ''
  var lang = payload.lang === 'en' ? 'en' : 'es'
  var clientTimezone = typeof payload.clientTimezone === 'string' ? payload.clientTimezone.trim().slice(0, 64) : TIME_ZONE
  var startIsoInput = typeof payload.startIso === 'string' ? payload.startIso.trim() : ''

  if (clientName.length < 2) {
    return { ok: false, code: 'INVALID_NAME', error: 'Please provide a valid name (2 to 80 characters).' }
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clientEmail)) {
    return { ok: false, code: 'INVALID_EMAIL', error: 'Please provide a valid email address.' }
  }

  var startDate = new Date(startIsoInput)
  var startMs = startDate.getTime()
  if (isNaN(startMs)) {
    return { ok: false, code: 'INVALID_DATE', error: 'Invalid start date/time.' }
  }

  var nowMs = Date.now()
  var minAllowedMs = nowMs + (MIN_NOTICE_HOURS * 60 - 5) * 60 * 1000
  var maxAllowedMs = nowMs + MAX_DAYS_AHEAD * 24 * 60 * 60 * 1000

  if (startMs < minAllowedMs) {
    return { ok: false, code: 'TOO_SOON', error: 'Meetings require at least 2 hours advance notice.' }
  }
  if (startMs > maxAllowedMs) {
    return { ok: false, code: 'TOO_FAR', error: 'Please pick a date within the next 30 days.' }
  }

  var startIso = formatCotIsoFromMs(startMs)
  var endIso = formatCotIsoFromMs(startMs + INTERNAL_BLOCK_MINUTES * 60 * 1000)

  var busyIntervals = getBusyIntervals(startIso, endIso)
  if (!isSlotFree(startMs, startMs + INTERNAL_BLOCK_MINUTES * 60 * 1000, busyIntervals)) {
    return { ok: false, code: 'SLOT_TAKEN', error: 'That time slot is no longer available.' }
  }

  var summary = lang === 'en'
    ? 'Meeting with Juan Pablo · ' + clientName
    : 'Reunión con Juan Pablo · ' + clientName

  var descLines = lang === 'en'
    ? [
        'Meeting scheduled via juanpablogd.com AI Assistant.',
        '',
        'Client: ' + clientName,
        'Email: ' + clientEmail,
        'Topic: ' + (topic || 'General consultation'),
        'Client timezone: ' + clientTimezone,
        'Official contact: ' + CONTACT_COPY_EMAIL,
        'Source: https://juanpablogd.com',
      ]
    : [
        'Reunión agendada desde el asistente de IA de juanpablogd.com.',
        '',
        'Cliente: ' + clientName,
        'Correo: ' + clientEmail,
        'Tema: ' + (topic || 'Asesoría general'),
        'Zona horaria del cliente: ' + clientTimezone,
        'Contacto oficial: ' + CONTACT_COPY_EMAIL,
        'Origen: https://juanpablogd.com',
      ]

  var attendees = [
    { email: clientEmail, displayName: clientName },
  ]
  if (clientEmail !== CONTACT_COPY_EMAIL) {
    attendees.push({ email: CONTACT_COPY_EMAIL, displayName: 'Juan Pablo Gutiérrez' })
  }

  var eventResource = {
    summary: summary,
    description: descLines.join('\n'),
    start: {
      dateTime: startIso,
      timeZone: TIME_ZONE,
    },
    end: {
      dateTime: endIso,
      timeZone: TIME_ZONE,
    },
    attendees: attendees,
    conferenceData: {
      createRequest: {
        requestId: Utilities.getUuid(),
        conferenceSolutionKey: {
          type: 'hangoutsMeet',
        },
      },
    },
    guestsCanModify: false,
    guestsCanInviteOthers: false,
    guestsCanSeeOtherGuests: false,
    reminders: {
      useDefault: false,
      overrides: [
        { method: 'email', minutes: 60 },
        { method: 'popup', minutes: 15 },
      ],
    },
  }

  var created = Calendar.Events.insert(eventResource, CALENDAR_ID, {
    conferenceDataVersion: 1,
    sendUpdates: 'all',
  })

  var meetLink = created.hangoutLink || ''
  if (!meetLink && created.conferenceData && Array.isArray(created.conferenceData.entryPoints)) {
    for (var i = 0; i < created.conferenceData.entryPoints.length; i++) {
      var ep = created.conferenceData.entryPoints[i]
      if (ep.entryPointType === 'video' && ep.uri) {
        meetLink = ep.uri
        break
      }
    }
  }

  return {
    ok: true,
    eventId: created.id || '',
    summary: created.summary || summary,
    startIso: startIso,
    endIso: endIso,
    meetLink: meetLink,
    calendarLink: created.htmlLink || '',
    clientName: clientName,
    clientEmail: clientEmail,
    timezone: TIME_ZONE,
  }
}

function doGet() {
  return jsonResponse({
    ok: true,
    service: 'juanpablogd-calendar-bridge',
    status: 'Use POST with valid secret',
  })
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, code: 'EMPTY_BODY', error: 'Empty request body' })
    }

    var payload = JSON.parse(e.postData.contents)
    var expected = getExpectedSecret()
    if (!expected || expected === 'REPLACE_WITH_BOOKING_SECRET' || payload.secret !== expected) {
      return jsonResponse({ ok: false, code: 'UNAUTHORIZED', error: 'Unauthorized' })
    }

    var action = payload.action || ''
    if (action === 'ping') {
      return jsonResponse({
        ok: true,
        service: 'juanpablogd-calendar-bridge',
        timezone: TIME_ZONE,
        now: new Date().toISOString(),
      })
    }

    if (action === 'check_availability') {
      return jsonResponse(handleCheckAvailability(payload))
    }

    if (action === 'book_meeting') {
      return jsonResponse(handleBookMeeting(payload))
    }

    return jsonResponse({ ok: false, code: 'UNKNOWN_ACTION', error: 'Unknown action: ' + action })
  } catch (err) {
    return jsonResponse({
      ok: false,
      code: 'INTERNAL_ERROR',
      error: err && err.message ? String(err.message) : String(err),
    })
  }
}
