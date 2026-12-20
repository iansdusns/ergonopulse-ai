'use client'

import { useEffect, useRef } from 'react'
import { CircleCheck, Pause, Play, RotateCcw, Volume2, X } from 'lucide-react'
import { useCountdown } from '@/hooks/use-countdown'
import type { SpeechControls } from '@/hooks/use-speech'
import type { Exercise } from '@/lib/ergo-engine'
import { cn } from '@/lib/utils'
import { VoiceToggle } from './voice-toggle'

const DURATION = 60
const STEP_SECONDS = 15

interface StretchModalProps {
  exercise: Exercise
  speech: SpeechControls
  onClose: () => void
  onComplete: (id: string) => void
}

export function StretchModal({ exercise, speech, onClose, onComplete }: StretchModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  const stepAt = (r: number) => Math.min(exercise.steps.length - 1, Math.floor((DURATION - r) / STEP_SECONDS))

  const timer = useCountdown(DURATION, {
    onTick: (r) => {
      const elapsed = DURATION - r
      if (elapsed > 0 && elapsed % STEP_SECONDS === 0 && r > 0) {
        speech.speak(exercise.steps[stepAt(r)].cue)
      }
    },
    onFinish: () => speech.speak(`${exercise.name} complete. Nice work.`),
  })

  const { remaining, running } = timer
  const currentStep = stepAt(remaining)
  const fresh = remaining === DURATION
  const finished = remaining === 0

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
    return () => window.speechSynthesis?.cancel()
  }, [])

  const handleStart = () => {
    if (fresh || finished) speech.speak(exercise.steps[0].cue)
    timer.start()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="stretch-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) dialogRef.current?.close()
      }}
      className="m-auto w-[min(100%-2rem,32rem)] rounded-3xl border border-border bg-card p-0 text-card-foreground shadow-2xl backdrop:bg-pine/40 backdrop:backdrop-blur-sm"
    >
      <div className="flex flex-col gap-5 p-5 md:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <p className="text-xs font-semibold tracking-wide text-primary uppercase">Guided stretch · 60s</p>
            <h2 id="stretch-title" className="font-heading text-xl font-bold text-pine">
              {exercise.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-pine focus-visible:outline-2 focus-visible:outline-ring"
            aria-label="Close"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-4 rounded-2xl bg-muted p-4">
          <span className="font-heading text-4xl font-extrabold text-pine tabular-nums" aria-hidden="true">
            {String(Math.floor(remaining / 60)).padStart(1, '0')}:{String(remaining % 60).padStart(2, '0')}
          </span>
          <div className="flex flex-1 flex-col gap-2">
            <div
              className="h-2 overflow-hidden rounded-full bg-border"
              role="progressbar"
              aria-label="Stretch progress"
              aria-valuemin={0}
              aria-valuemax={DURATION}
              aria-valuenow={DURATION - remaining}
            >
              <div
                className="h-full rounded-full bg-primary transition-[width] duration-1000 ease-linear"
                style={{ width: `${((DURATION - remaining) / DURATION) * 100}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground" aria-live="polite">
              {finished ? 'Routine finished — mark it completed.' : `Step ${currentStep + 1} of ${exercise.steps.length}`}
            </p>
          </div>
        </div>

        <ol className="flex flex-col gap-2">
          {exercise.steps.map((step, i) => {
            const active = !finished && i === currentStep && !fresh
            const past = finished || i < currentStep
            return (
              <li
                key={step.text}
                className={cn(
                  'flex items-start gap-3 rounded-xl border px-3.5 py-3 text-sm leading-relaxed transition-colors',
                  active ? 'border-primary bg-primary-soft text-pine' : 'border-transparent',
                  past && 'text-muted-foreground',
                )}
              >
                <span
                  className={cn(
                    'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                    past ? 'bg-primary text-primary-foreground' : active ? 'bg-pine text-pine-foreground' : 'bg-muted text-muted-foreground',
                  )}
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <span className="flex-1">{step.text}</span>
                <button
                  type="button"
                  onClick={() => speech.speak(step.cue, { force: true })}
                  disabled={!speech.supported}
                  className="rounded-full p-1 text-muted-foreground transition-colors hover:bg-card hover:text-primary focus-visible:outline-2 focus-visible:outline-ring disabled:hidden"
                  aria-label={`Speak step ${i + 1}`}
                >
                  <Volume2 className="size-4" aria-hidden="true" />
                </button>
              </li>
            )
          })}
        </ol>

        <VoiceToggle speech={speech} />

        <div className="grid grid-cols-2 gap-2">
          {running ? (
            <button
              type="button"
              onClick={timer.pause}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-secondary px-4 py-3 text-sm font-semibold text-secondary-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              <Pause className="size-4" aria-hidden="true" />
              Pause
            </button>
          ) : finished ? (
            <button
              type="button"
              onClick={timer.reset}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-secondary px-4 py-3 text-sm font-semibold text-secondary-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Restart
            </button>
          ) : (
            <button
              type="button"
              onClick={handleStart}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-secondary px-4 py-3 text-sm font-semibold text-secondary-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              <Play className="size-4" aria-hidden="true" />
              {fresh ? 'Start Timer' : 'Resume'}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              onComplete(exercise.id)
              dialogRef.current?.close()
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <CircleCheck className="size-4" aria-hidden="true" />
            Mark Completed
          </button>
        </div>
      </div>
    </dialog>
  )
}
