'use client'

import { useMemo, useRef, useState } from 'react'
import { Sparkles } from 'lucide-react'
import { useSpeech } from '@/hooks/use-speech'
import {
  DEFAULT_DIAGNOSIS,
  GLASS_ML,
  HYDRATION_GOAL,
  analyze,
  buildRoutine,
  wellnessScore,
  type Diagnosis,
  type Exercise,
} from '@/lib/ergo-engine'
import { EyeBreakTimer } from './eye-break-timer'
import { HeroDiagnostic } from './hero-diagnostic'
import { HydrationWellness } from './hydration-wellness'
import { SiteHeader } from './site-header'
import { StrainGauge } from './strain-gauge'
import { StretchCards } from './stretch-cards'
import { StretchModal } from './stretch-modal'
import { SiteFooter, WhySection } from './why-section'

export function ErgoApp() {
  const speech = useSpeech()
  const [draft, setDraft] = useState<Diagnosis>(DEFAULT_DIAGNOSIS)
  const [plan, setPlan] = useState<Diagnosis>(DEFAULT_DIAGNOSIS)
  const [planVersion, setPlanVersion] = useState(0)
  const [eyeBreaks, setEyeBreaks] = useState(0)
  const [completedStretches, setCompletedStretches] = useState<Set<string>>(() => new Set())
  const [waterMl, setWaterMl] = useState(0)
  const [activeExercise, setActiveExercise] = useState<Exercise | null>(null)
  const planRef = useRef<HTMLElement>(null)

  const report = useMemo(() => analyze(plan), [plan])
  const routine = useMemo(() => buildRoutine(plan), [plan])
  const stretchesDone = routine.filter((e) => completedStretches.has(e.id)).length
  const wellness = wellnessScore(eyeBreaks, report.eyeBreakGoal, stretchesDone, waterMl)

  const commit = (d: Diagnosis) => {
    setPlan(d)
    setPlanVersion((v) => v + 1)
    requestAnimationFrame(() => planRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  const loadPreset = (d: Diagnosis) => {
    setDraft(d)
    commit(d)
  }

  return (
    <>
      <SiteHeader wellness={wellness} />
      <main id="top">
        <HeroDiagnostic draft={draft} onChange={setDraft} onBuild={() => commit(draft)} onPreset={loadPreset} />

        <section
          id="plan"
          ref={planRef}
          aria-labelledby="plan-title"
          className="scroll-mt-20 border-t border-border/70"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-14 md:px-6">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-primary uppercase">
                  <Sparkles className="size-3.5" aria-hidden="true" />
                  {planVersion === 0 ? 'Sample plan · build yours above' : 'Your personalized plan'}
                </p>
                <h2 id="plan-title" className="font-heading text-2xl font-bold text-balance text-pine md:text-3xl">
                  AI Fatigue Score &amp; Eyes-Free Break Coach
                </h2>
              </div>
              <div
                key={planVersion}
                className="grid gap-4 animate-in fade-in slide-in-from-bottom-2 duration-500 lg:grid-cols-[1.4fr_1fr]"
              >
                <StrainGauge report={report} diagnosis={plan} />
                <EyeBreakTimer
                  speech={speech}
                  completed={eyeBreaks}
                  goal={report.eyeBreakGoal}
                  onComplete={() => setEyeBreaks((n) => n + 1)}
                />
              </div>
            </div>

            <StretchCards routine={routine} completed={completedStretches} onOpen={setActiveExercise} />

            <HydrationWellness
              waterMl={waterMl}
              onAdd={() => setWaterMl((ml) => Math.min(HYDRATION_GOAL, ml + GLASS_ML))}
              onRemove={() => setWaterMl((ml) => Math.max(0, ml - GLASS_ML))}
              wellness={wellness}
              eyeBreaks={eyeBreaks}
              eyeGoal={report.eyeBreakGoal}
              stretches={stretchesDone}
            />
          </div>
        </section>

        <WhySection />
      </main>
      <SiteFooter />

      {activeExercise && (
        <StretchModal
          key={activeExercise.id}
          exercise={activeExercise}
          speech={speech}
          onClose={() => setActiveExercise(null)}
          onComplete={(id) => setCompletedStretches((prev) => new Set(prev).add(id))}
        />
      )}
    </>
  )
}
