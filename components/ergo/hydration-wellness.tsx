import { Droplets, GlassWater, HeartPulse, Minus, Plus } from 'lucide-react'
import { GLASS_ML, HYDRATION_GOAL } from '@/lib/ergo-engine'
import { cn } from '@/lib/utils'

interface HydrationWellnessProps {
  waterMl: number
  onAdd: () => void
  onRemove: () => void
  wellness: number
  eyeBreaks: number
  eyeGoal: number
  stretches: number
}

export function HydrationWellness({
  waterMl,
  onAdd,
  onRemove,
  wellness,
  eyeBreaks,
  eyeGoal,
  stretches,
}: HydrationWellnessProps) {
  const glasses = HYDRATION_GOAL / GLASS_ML
  const filled = Math.floor(waterMl / GLASS_ML)
  const pct = Math.min(100, Math.round((waterMl / HYDRATION_GOAL) * 100))

  const rows = [
    { label: '20-20-20 eye breaks', value: `${Math.min(eyeBreaks, eyeGoal)} / ${eyeGoal}`, pct: Math.min(1, eyeBreaks / eyeGoal) },
    { label: 'Guided stretches', value: `${Math.min(stretches, 4)} / 4`, pct: Math.min(1, stretches / 4) },
    { label: 'Hydration goal', value: `${pct}%`, pct: pct / 100 },
  ]

  const message =
    wellness >= 100
      ? 'Perfect day — your body thanks you.'
      : wellness >= 70
        ? 'Strong recovery. Keep the rhythm going.'
        : wellness >= 35
          ? 'Good momentum. A stretch or two will push you higher.'
          : 'Start a break, stretch, or glass of water to climb.'

  return (
    <section id="hydration" aria-labelledby="hydration-title" className="grid scroll-mt-20 gap-4 lg:grid-cols-2">
      <article className="flex flex-col gap-5 rounded-3xl border border-border bg-card p-5 md:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="hydration-title" className="flex items-center gap-2 font-heading text-lg font-bold text-pine">
            <Droplets className="size-5 text-hydration" aria-hidden="true" />
            Hydration Logger
          </h2>
          <span className="rounded-full bg-hydration-soft px-3 py-1 text-sm font-semibold text-hydration tabular-nums">
            {waterMl.toLocaleString()} / {HYDRATION_GOAL.toLocaleString()} ml
          </span>
        </div>

        <ul className="grid grid-cols-8 gap-1.5" aria-label={`${filled} of ${glasses} glasses logged`}>
          {Array.from({ length: glasses }, (_, i) => (
            <li
              key={i}
              className={cn(
                'flex aspect-[3/4] items-center justify-center rounded-xl border transition-colors',
                i < filled ? 'border-hydration bg-hydration text-primary-foreground' : 'border-border bg-hydration-soft text-hydration/40',
              )}
            >
              <GlassWater className="size-5" aria-hidden="true" />
            </li>
          ))}
        </ul>

        <div className="h-2.5 overflow-hidden rounded-full bg-hydration-soft">
          <div className="h-full rounded-full bg-hydration transition-[width] duration-500" style={{ width: `${pct}%` }} />
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={onAdd}
            disabled={waterMl >= HYDRATION_GOAL}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-hydration px-4 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hydration disabled:opacity-50"
          >
            <Plus className="size-4" aria-hidden="true" />
            {waterMl >= HYDRATION_GOAL ? 'Goal reached' : `Log glass (+${GLASS_ML} ml)`}
          </button>
          <button
            type="button"
            onClick={onRemove}
            disabled={waterMl === 0}
            aria-label={`Remove ${GLASS_ML} ml`}
            className="inline-flex items-center justify-center rounded-xl border border-border px-4 py-3 text-hydration transition-colors hover:bg-hydration-soft focus-visible:outline-2 focus-visible:outline-hydration disabled:opacity-40"
          >
            <Minus className="size-4" aria-hidden="true" />
          </button>
        </div>
      </article>

      <article className="flex flex-col gap-5 rounded-3xl border border-border bg-card p-5 md:p-7">
        <div className="flex items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-pine">
            <HeartPulse className="size-5 text-primary" aria-hidden="true" />
            Live Wellness Score
          </h2>
          <span className="font-heading text-3xl font-extrabold text-pine tabular-nums">
            {wellness}
            <span className="text-base font-semibold text-muted-foreground">/100</span>
          </span>
        </div>

        <div
          className="h-4 overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-label="Wellness score"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={wellness}
        >
          <div className="h-full rounded-full bg-primary transition-[width] duration-700" style={{ width: `${wellness}%` }} />
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground" aria-live="polite">
          {message}
        </p>

        <ul className="flex flex-col gap-3">
          {rows.map((r) => (
            <li key={r.label} className="flex items-center gap-3">
              <span className="w-40 shrink-0 text-sm text-foreground">{r.label}</span>
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                <span className="block h-full rounded-full bg-pine transition-[width] duration-500" style={{ width: `${r.pct * 100}%` }} />
              </span>
              <span className="w-12 text-right text-sm font-semibold text-pine tabular-nums">{r.value}</span>
            </li>
          ))}
        </ul>
      </article>
    </section>
  )
}
