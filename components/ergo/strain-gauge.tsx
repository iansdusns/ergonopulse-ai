import { Lightbulb, TriangleAlert } from 'lucide-react'
import { SCREEN_TIMES, SYMPTOM_LABEL, WORKSPACES, type Diagnosis, type StrainReport } from '@/lib/ergo-engine'
import { cn } from '@/lib/utils'

const RADIUS = 80
const ARC = Math.PI * RADIUS

export function StrainGauge({ report, diagnosis }: { report: StrainReport; diagnosis: Diagnosis }) {
  const alert = report.level === 'high' || report.level === 'severe'
  const offset = ARC * (1 - report.score / 100)
  const workspace = WORKSPACES.find((w) => w.id === diagnosis.workspace)?.label
  const hours = SCREEN_TIMES.find((t) => t.id === diagnosis.screenTime)?.label

  return (
    <article className="flex flex-col gap-6 rounded-3xl border border-border bg-card p-5 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-heading text-lg font-bold text-pine">Ergonomic Strain Score</h3>
        {alert ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-alert-soft px-3 py-1 text-xs font-bold tracking-wide text-alert-foreground uppercase">
            <TriangleAlert className="size-3.5 text-alert" aria-hidden="true" />
            Strain Alert
          </span>
        ) : (
          <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-bold tracking-wide text-pine uppercase">
            Manageable
          </span>
        )}
      </div>

      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
        <div className="relative w-56 shrink-0">
          <svg viewBox="0 0 200 116" className="w-full" role="img" aria-label={`Strain score ${report.score} out of 100`}>
            <path
              d={`M 20 100 A ${RADIUS} ${RADIUS} 0 0 1 180 100`}
              fill="none"
              stroke="var(--muted)"
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              d={`M 20 100 A ${RADIUS} ${RADIUS} 0 0 1 180 100`}
              fill="none"
              stroke={alert ? 'var(--alert)' : 'var(--primary)'}
              strokeWidth="16"
              strokeLinecap="round"
              strokeDasharray={ARC}
              strokeDashoffset={offset}
              style={{ transition: 'stroke-dashoffset 900ms cubic-bezier(.2,.8,.2,1)' }}
            />
          </svg>
          <div className="absolute inset-x-0 bottom-1 flex flex-col items-center">
            <span className="font-heading text-5xl leading-none font-extrabold text-pine tabular-nums">
              {report.score}
            </span>
            <span className="text-xs font-medium text-muted-foreground">out of 100</span>
          </div>
        </div>

        <div className="flex flex-col gap-2 text-center sm:text-left">
          <p className={cn('font-heading text-xl font-bold text-balance', alert ? 'text-alert-foreground' : 'text-pine')}>
            {report.score} / 100 — {report.headline}
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {workspace} · {hours}
            {diagnosis.symptoms.length > 0 && ` · ${diagnosis.symptoms.map((s) => SYMPTOM_LABEL[s]).join(', ')}`}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Lightbulb className="size-4 text-primary" aria-hidden="true" />
          AI setup insights for your workspace
        </h4>
        <ul className="grid gap-3 md:grid-cols-2">
          {report.insights.map((tip) => (
            <li key={tip.title} className="rounded-2xl bg-muted p-4">
              <p className="text-sm font-semibold text-pine">{tip.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{tip.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
