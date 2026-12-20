'use client'

import { Volume2, VolumeX } from 'lucide-react'
import type { SpeechControls } from '@/hooks/use-speech'
import { cn } from '@/lib/utils'

export function VoiceToggle({ speech, tone = 'light' }: { speech: SpeechControls; tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'

  if (!speech.supported) {
    return (
      <p className={cn('text-xs', dark ? 'opacity-80' : 'text-muted-foreground')}>
        Voice guide isn&apos;t supported in this browser — visual cues will still guide you.
      </p>
    )
  }

  const Icon = speech.enabled ? Volume2 : VolumeX

  return (
    <div
      className={cn(
        'flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5',
        dark ? 'bg-pine-foreground/10' : 'bg-muted',
      )}
    >
      <span className={cn('flex items-center gap-2 text-sm font-medium', dark ? '' : 'text-foreground')}>
        <Icon className="size-4" aria-hidden="true" />
        Voice Guide
        <span className={cn('text-xs font-normal', dark ? 'opacity-75' : 'text-muted-foreground')}>
          {speech.enabled ? 'Speaking cues aloud' : 'Muted'}
        </span>
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={speech.enabled}
        aria-label="Voice guide"
        onClick={() => speech.setEnabled(!speech.enabled)}
        className={cn(
          'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2',
          speech.enabled ? 'bg-primary' : dark ? 'bg-pine-foreground/30' : 'bg-input',
          dark ? 'focus-visible:outline-pine-foreground' : 'focus-visible:outline-ring',
        )}
      >
        <span
          className={cn(
            'inline-block size-5 rounded-full bg-card shadow transition-transform',
            speech.enabled ? 'translate-x-5.5' : 'translate-x-0.5',
          )}
        />
      </button>
    </div>
  )
}
