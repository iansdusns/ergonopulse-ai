import { CircleCheck, Play, Timer } from 'lucide-react'
import { SYMPTOM_LABEL, type Exercise } from '@/lib/ergo-engine'
import { cn } from '@/lib/utils'

interface StretchCardsProps {
  routine: Exercise[]
  completed: Set<string>
  onOpen: (exercise: Exercise) => void
}

export function StretchCards({ routine, completed, onOpen }: StretchCardsProps) {
  const doneCount = routine.filter((e) => completed.has(e.id)).length

  return (
    <section id="stretches" aria-labelledby="stretches-title" className="scroll-mt-20">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2 id="stretches-title" className="font-heading text-2xl font-bold text-balance text-pine md:text-3xl">
            Your 60-Second Desk Mobility Routine
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Prioritized by your symptoms. Each move is guided step by step with optional voice cues.
          </p>
        </div>
        <span className="rounded-full bg-primary-soft px-3 py-1 text-sm font-semibold text-pine tabular-nums">
          {doneCount} / {routine.length} completed
        </span>
      </div>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {routine.map((ex, i) => {
          const done = completed.has(ex.id)
          return (
            <li
              key={ex.id}
              className={cn(
                'flex flex-col gap-4 rounded-3xl border bg-card p-5 transition-colors',
                done ? 'border-primary' : 'border-border',
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                  {SYMPTOM_LABEL[ex.target]}
                </span>
                {done ? (
                  <CircleCheck className="size-5 text-primary" aria-label="Completed" />
                ) : (
                  i === 0 && (
                    <span className="text-xs font-semibold text-alert-foreground">Top priority</span>
                  )
                )}
              </div>
              <div className="flex flex-1 flex-col gap-1.5">
                <h3 className="font-heading text-base font-bold text-pine">{ex.name}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{ex.summary}</p>
              </div>
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Timer className="size-3.5" aria-hidden="true" />4 steps · 60 seconds
              </p>
              <button
                type="button"
                onClick={() => onOpen(ex)}
                className={cn(
                  'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                  done
                    ? 'border border-border bg-secondary text-secondary-foreground hover:border-primary/60'
                    : 'bg-primary text-primary-foreground hover:bg-pine',
                )}
              >
                <Play className="size-4" aria-hidden="true" />
                {done ? 'Repeat Stretch' : 'Start Guided Stretch (60s)'}
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
