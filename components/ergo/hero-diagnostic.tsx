'use client'

import {
  Brain,
  Code,
  Eye,
  GraduationCap,
  Hand,
  Laptop,
  Monitor,
  MoonStar,
  PersonStanding,
  Sofa,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'
import {
  PRESETS,
  SCREEN_TIMES,
  SYMPTOMS,
  WORKSPACES,
  type Diagnosis,
  type SymptomId,
  type WorkspaceId,
} from '@/lib/ergo-engine'
import { cn } from '@/lib/utils'

const WORKSPACE_ICONS: Record<WorkspaceId, LucideIcon> = {
  laptop: Laptop,
  monitor: Monitor,
  sofa: Sofa,
  dim: MoonStar,
}

const SYMPTOM_ICONS: Record<SymptomId, LucideIcon> = {
  eyes: Eye,
  neck: PersonStanding,
  wrist: Hand,
  fog: Brain,
}

const PRESET_ICONS: Record<string, LucideIcon> = {
  hackathon: Code,
  exam: GraduationCap,
}

interface HeroDiagnosticProps {
  draft: Diagnosis
  onChange: (d: Diagnosis) => void
  onBuild: () => void
  onPreset: (d: Diagnosis) => void
}

const pillBase =
  'inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'
const pillOn = 'border-primary bg-primary text-primary-foreground shadow-sm'
const pillOff = 'border-border bg-card text-foreground hover:border-primary/60 hover:bg-primary-soft'

export function HeroDiagnostic({ draft, onChange, onBuild, onPreset }: HeroDiagnosticProps) {
  const toggleSymptom = (id: SymptomId) => {
    const has = draft.symptoms.includes(id)
    onChange({
      ...draft,
      symptoms: has ? draft.symptoms.filter((s) => s !== id) : [...draft.symptoms, id],
    })
  }

  return (
    <section id="diagnose" aria-labelledby="hero-title" className="scroll-mt-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-10 pb-14 md:px-6 md:pt-16 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-14">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold tracking-wide text-pine uppercase">
            <Sparkles className="size-3.5" aria-hidden="true" />
            AI Desk Wellness Coach
          </span>
          <h1
            id="hero-title"
            className="font-heading text-4xl leading-tight font-extrabold text-balance text-pine md:text-5xl lg:text-[3.4rem]"
          >
            Prevent Eye Strain &amp; Tech Neck with an AI Desk Coach
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
            Select your screen hours, workspace setup, and physical symptoms—ErgonoPulse AI builds a
            personalized recovery routine with eyes-free voice guidance.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-foreground">
            <li className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
              Strain score in one tap
            </li>
            <li className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
              Spoken 20-20-20 breaks
            </li>
            <li className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
              60-second desk stretches
            </li>
          </ul>
        </div>

        <div className="rounded-3xl border border-border bg-card p-5 shadow-[0_20px_50px_-30px_rgba(17,94,89,0.45)] md:p-7">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-heading text-lg font-bold text-pine">Workspace Diagnostics</h2>
            <span className="text-xs font-medium text-muted-foreground">Step 1 of 1</span>
          </div>

          <div className="mt-5 flex flex-col gap-6">
            <fieldset className="flex flex-col gap-3">
              <legend className="mb-3 text-sm font-semibold text-foreground">Your workspace</legend>
              <div role="radiogroup" aria-label="Workspace" className="flex flex-wrap gap-2">
                {WORKSPACES.map((w) => {
                  const Icon = WORKSPACE_ICONS[w.id]
                  const on = draft.workspace === w.id
                  return (
                    <button
                      key={w.id}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => onChange({ ...draft, workspace: w.id })}
                      className={cn(pillBase, on ? pillOn : pillOff)}
                    >
                      <Icon className="size-4" aria-hidden="true" />
                      {w.label}
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <fieldset className="flex flex-col gap-3">
              <legend className="mb-3 text-sm font-semibold text-foreground">Screen time today</legend>
              <div
                role="radiogroup"
                aria-label="Screen time"
                className="grid grid-cols-3 gap-1 rounded-full bg-muted p-1"
              >
                {SCREEN_TIMES.map((t) => {
                  const on = draft.screenTime === t.id
                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => onChange({ ...draft, screenTime: t.id })}
                      className={cn(
                        'rounded-full py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-ring',
                        on ? 'bg-card text-pine shadow-sm' : 'text-muted-foreground hover:text-pine',
                      )}
                    >
                      {t.label}
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <fieldset className="flex flex-col gap-3">
              <legend className="mb-3 text-sm font-semibold text-foreground">
                Symptoms <span className="font-normal text-muted-foreground">(select all that apply)</span>
              </legend>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {SYMPTOMS.map((s) => {
                  const Icon = SYMPTOM_ICONS[s.id]
                  const on = draft.symptoms.includes(s.id)
                  return (
                    <button
                      key={s.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggleSymptom(s.id)}
                      className={cn(
                        'flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                        on
                          ? 'border-alert bg-alert-soft text-alert-foreground'
                          : 'border-border bg-card text-foreground hover:border-alert/60',
                      )}
                    >
                      <Icon className={cn('size-4 shrink-0', on ? 'text-alert' : 'text-muted-foreground')} aria-hidden="true" />
                      {s.label}
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={onBuild}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-base font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Sparkles className="size-5" aria-hidden="true" />
                Build My AI Recovery Plan
              </button>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {PRESETS.map((p) => {
                  const Icon = PRESET_ICONS[p.id]
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onPreset(p.diagnosis)}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-secondary px-3 py-2.5 text-sm font-medium text-secondary-foreground transition-colors hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      <Icon className="size-4" aria-hidden="true" />
                      {p.label}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
