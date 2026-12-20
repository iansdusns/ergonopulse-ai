'use client'

import { CircleCheck, Eye, Pause, Play, RotateCcw } from 'lucide-react'
import { useCountdown } from '@/hooks/use-countdown'
import type { SpeechControls } from '@/hooks/use-speech'
import { VoiceToggle } from './voice-toggle'

const DURATION = 20
const RING_R = 54
const RING_C = 2 * Math.PI * RING_R

const CUES: Record<number, string> = {
  15: 'Keep your gaze far away. Breathe slowly.',
  10: 'Halfway there. Let your focus soften.',
  5: 'Five more seconds. Blink gently.',
}

interface EyeBreakTimerProps {
  speech: SpeechControls
  completed: number
  goal: number
  onComplete: () => void
}

export function EyeBreakTimer({ speech, completed, goal, onComplete }: EyeBreakTimerProps) {
  const timer = useCountdown(DURATION, {
    onTick: (r) => {
      if (CUES[r]) speech.speak(CUES[r])
    },
    onFinish: () => {
      speech.speak('Break complete. Blink slowly a few times, and welcome back.')
      onComplete()
    },
  })

  const { remaining, running } = timer
  const progress = (DURATION - remaining) / DURATION
  const fresh = remaining === DURATION
  const done = remaining === 0 && !running

  const handleStart = () => {
    if (fresh || done) {
      speech.speak('Eye break starting. Look at something about twenty feet away, and let your eyes relax.')
    } else {
      speech.speak('Resuming. Keep looking far away.')
    }
    timer.start()
  }

  const status = running
    ? 'Look 20 feet away — the voice guide will tell you when to return'
    : done
      ? 'Break logged. Wellness Score boosted.'
      : fresh
        ? 'Every 20 minutes, look 20 feet away for 20 seconds'
        : 'Paused'

  return (
    <article className="flex flex-col gap-5 rounded-3xl bg-pine p-5 text-pine-foreground md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 font-heading text-lg font-bold">
          <Eye className="size-5" aria-hidden="true" />
          Eyes-Free 20-20-20 Timer
        </h3>
        <span className="rounded-full bg-pine-foreground/15 px-3 py-1 text-xs font-semibold tabular-nums">
          {Math.min(completed, goal)} / {goal} breaks today
        </span>
      </div>

      <div className="flex flex-col items-center gap-4">
        <div className="relative size-52">
          <svg viewBox="0 0 128 128" className="size-full -rotate-90" aria-hidden="true">
            <circle cx="64" cy="64" r={RING_R} fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="8" />
            <circle
              cx="64"
              cy="64"
              r={RING_R}
              fill="none"
              stroke="var(--primary-soft)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={RING_C}
              strokeDashoffset={RING_C * (1 - progress)}
              style={{ transition: 'stroke-dashoffset 1s linear' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-heading text-6xl font-extrabold tabular-nums" aria-hidden="true">
              {remaining}
            </span>
            <span className="text-xs font-medium tracking-wide uppercase opacity-80">seconds</span>
          </div>
          {running && (
            <span
              className="absolute inset-4 animate-ping rounded-full border border-pine-foreground/20 [animation-duration:4s]"
              aria-hidden="true"
            />
          )}
        </div>
        <p className="text-center text-sm leading-relaxed text-pretty opacity-90" aria-live="polite">
          <span className="sr-only">{remaining} seconds remaining. </span>
          {status}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {running ? (
          <button
            type="button"
            onClick={timer.pause}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-pine-foreground/15 px-3 py-3 text-sm font-semibold transition-colors hover:bg-pine-foreground/25 focus-visible:outline-2 focus-visible:outline-pine-foreground"
          >
            <Pause className="size-4" aria-hidden="true" />
            Pause
          </button>
        ) : (
          <button
            type="button"
            onClick={handleStart}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary px-3 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:brightness-110 focus-visible:outline-2 focus-visible:outline-pine-foreground"
          >
            <Play className="size-4" aria-hidden="true" />
            {fresh || done ? 'Start' : 'Resume'}
          </button>
        )}
        <button
          type="button"
          onClick={timer.complete}
          disabled={done}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-pine-foreground/15 px-3 py-3 text-sm font-semibold transition-colors hover:bg-pine-foreground/25 focus-visible:outline-2 focus-visible:outline-pine-foreground disabled:opacity-40"
        >
          <CircleCheck className="size-4" aria-hidden="true" />
          Complete
        </button>
        <button
          type="button"
          onClick={() => {
            speech.cancel()
            timer.reset()
          }}
          disabled={fresh && !running}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-pine-foreground/15 px-3 py-3 text-sm font-semibold transition-colors hover:bg-pine-foreground/25 focus-visible:outline-2 focus-visible:outline-pine-foreground disabled:opacity-40"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Reset
        </button>
      </div>

      <VoiceToggle speech={speech} tone="dark" />
    </article>
  )
}
