import type { Schedule } from '@/lib/api/types'

/** Monday → Sunday display order (Sunday last). */
export const WEEKDAY_ORDER = [1, 2, 3, 4, 5, 6, 0] as const

export const WEEKDAY_LABELS: Record<number, string> = {
  0: 'Domingo',
  1: 'Lunes',
  2: 'Martes',
  3: 'Miércoles',
  4: 'Jueves',
  5: 'Viernes',
  6: 'Sábado',
}

export interface GroupedSchedule {
  label: string
  dayOfWeeks: number[]
  times: { startTime: string; endTime: string }[] | null
}

function toMinutes(time: string): number | null {
  const match = /^(\d{1,2}):(\d{2})/.exec(time)
  if (!match) return null

  const hours = Number(match[1])
  const minutes = Number(match[2])
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return null

  return hours * 60 + minutes
}

function scheduleFingerprint(schedule: Schedule): string {
  if (schedule.isClosed || !schedule.opensAt || !schedule.closesAt) {
    return 'closed'
  }

  return `${schedule.opensAt.slice(0, 5)}-${schedule.closesAt.slice(0, 5)}`
}

function scheduleTimes(
  schedule: Schedule,
): { startTime: string; endTime: string }[] | null {
  if (schedule.isClosed || !schedule.opensAt || !schedule.closesAt) {
    return null
  }

  return [
    {
      startTime: schedule.opensAt.slice(0, 5),
      endTime: schedule.closesAt.slice(0, 5),
    },
  ]
}

function weekdayDisplayIndex(dayOfWeek: number): number {
  return WEEKDAY_ORDER.indexOf(dayOfWeek as (typeof WEEKDAY_ORDER)[number])
}

function formatDayRange(fromDay: number, toDay: number): string {
  const fromLabel = WEEKDAY_LABELS[fromDay]
  const toLabel = WEEKDAY_LABELS[toDay]

  return fromDay === toDay ? fromLabel : `${fromLabel} a ${toLabel}`
}

export function formatScheduleHours(schedule: Schedule): string {
  if (schedule.isClosed || !schedule.opensAt || !schedule.closesAt) {
    return 'Cerrado'
  }

  return `${schedule.opensAt.slice(0, 5)} – ${schedule.closesAt.slice(0, 5)}`
}

export function isOpenNow(
  schedules: Schedule[],
  now: Date = new Date(),
): boolean {
  const today = schedules.find((item) => item.dayOfWeek === now.getDay())
  if (!today || today.isClosed || !today.opensAt || !today.closesAt) {
    return false
  }

  const opens = toMinutes(today.opensAt)
  const closes = toMinutes(today.closesAt)
  if (opens === null || closes === null) return false

  const current = now.getHours() * 60 + now.getMinutes()
  return current >= opens && current < closes
}

export function orderedSchedules(schedules: Schedule[]): Schedule[] {
  const byDay = new Map(schedules.map((item) => [item.dayOfWeek, item]))

  return WEEKDAY_ORDER.flatMap((day) => {
    const found = byDay.get(day)
    return found ? [found] : []
  })
}

export function groupedSchedules(schedules: Schedule[]): GroupedSchedule[] {
  const ordered = orderedSchedules(schedules)
  if (ordered.length === 0) return []

  const groups: Array<{
    dayOfWeeks: number[]
    fingerprint: string
    times: { startTime: string; endTime: string }[] | null
  }> = []

  for (const schedule of ordered) {
    const fingerprint = scheduleFingerprint(schedule)
    const last = groups.at(-1)
    const displayIndex = weekdayDisplayIndex(schedule.dayOfWeek)
    const lastDisplayIndex = last
      ? weekdayDisplayIndex(last.dayOfWeeks.at(-1)!)
      : -1

    if (
      last &&
      last.fingerprint === fingerprint &&
      displayIndex === lastDisplayIndex + 1
    ) {
      last.dayOfWeeks.push(schedule.dayOfWeek)
      continue
    }

    groups.push({
      dayOfWeeks: [schedule.dayOfWeek],
      fingerprint,
      times: scheduleTimes(schedule),
    })
  }

  return groups.map((group) => ({
    label: formatDayRange(
      group.dayOfWeeks[0],
      group.dayOfWeeks[group.dayOfWeeks.length - 1],
    ),
    dayOfWeeks: group.dayOfWeeks,
    times: group.times,
  }))
}
