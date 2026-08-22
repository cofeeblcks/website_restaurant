import { useMemo } from 'react'
import type { Schedule } from '@/lib/api/types'
import { groupedSchedules, isOpenNow } from '@/lib/schedule'
import { cn } from '@/lib/utils'

interface SchedulesSectionProps {
  schedules: Schedule[]
}

function formatTimeRange(startTime: string, endTime: string): string {
  return `${startTime} – ${endTime}`
}

export function SchedulesSection({ schedules }: SchedulesSectionProps) {
  const grouped = useMemo(() => groupedSchedules(schedules), [schedules])
  const openNow = useMemo(() => isOpenNow(schedules), [schedules])
  const today = new Date().getDay()

  if (grouped.length === 0) return null

  return (
    <section
      id="horarios"
      className="bg-ink px-6 py-20 md:px-10"
      aria-labelledby="horarios-heading"
    >
      <div className="mx-auto max-w-7xl">
        <h2
          id="horarios-heading"
          className="animate-fade-up text-center font-display text-4xl tracking-wide text-white md:text-5xl"
        >
          Nuestro horario
        </h2>

        <div className="animate-fade-up animate-delay-1 mb-10 mt-6 flex justify-center">
          <span
            className={
              openNow
                ? 'border border-emerald-500/40 bg-emerald-500/15 px-4 py-1.5 text-sm font-medium tracking-wide text-emerald-300 shadow-xl shadow-black/25 backdrop-blur-md'
                : 'border border-brand/40 bg-brand/15 px-4 py-1.5 text-sm font-medium tracking-wide text-brand shadow-xl shadow-black/25 backdrop-blur-md'
            }
          >
            {openNow ? 'Abierto ahora' : 'Cerrado'}
          </span>
        </div>

        <div
          className={cn(
            'animate-fade-up animate-delay-2 grid grid-cols-1 gap-3',
            grouped.length === 1 && 'md:max-w-md md:grid-cols-1',
            grouped.length === 2 && 'md:grid-cols-2',
            grouped.length >= 3 && 'md:grid-cols-2 lg:grid-cols-3',
          )}
        >
          {grouped.map((schedule) => {
            const isToday = schedule.dayOfWeeks.includes(today)
            const hasTimes = schedule.times !== null && schedule.times.length > 0

            return (
              <article
                key={`${schedule.dayOfWeeks.join('-')}-${schedule.label}`}
                className={cn(
                  'flex flex-col gap-3 rounded-2xl p-4 shadow-xl shadow-black/25 backdrop-blur-md transition-transform hover:-translate-y-1',
                  isToday
                    ? 'bg-brand text-white ring-1 ring-brand'
                    : 'border border-white/10 bg-ink-soft/90 text-cream',
                )}
              >
                <h3
                  className={cn(
                    'font-display text-xl tracking-wide',
                    isToday ? 'text-white' : 'text-white/95',
                  )}
                >
                  {schedule.label}
                </h3>

                <div className="mt-auto space-y-1">
                  {!hasTimes ? (
                    <p
                      className={cn(
                        'text-sm',
                        isToday ? 'text-white/80' : 'text-muted',
                      )}
                    >
                      Cerrado
                    </p>
                  ) : (
                    schedule.times!.map((time, timeIndex) => (
                      <p
                        key={`${time.startTime}-${time.endTime}-${timeIndex}`}
                        className={cn(
                          'font-mono text-sm tabular-nums',
                          isToday ? 'text-white' : 'text-cream',
                        )}
                      >
                        {formatTimeRange(time.startTime, time.endTime)}
                      </p>
                    ))
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
