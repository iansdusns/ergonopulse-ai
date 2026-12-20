'use client'

import { useCallback, useState, useSyncExternalStore } from 'react'

const noopSubscribe = () => () => {}

export interface SpeechControls {
  supported: boolean
  enabled: boolean
  setEnabled: (value: boolean) => void
  speak: (text: string, options?: { force?: boolean }) => void
  cancel: () => void
}

export function useSpeech(): SpeechControls {
  const supported = useSyncExternalStore(
    noopSubscribe,
    () => typeof window !== 'undefined' && 'speechSynthesis' in window,
    () => false,
  )
  const [enabled, setEnabledState] = useState(true)

  const cancel = useCallback(() => {
    if (supported) window.speechSynthesis.cancel()
  }, [supported])

  const speak = useCallback(
    (text: string, options?: { force?: boolean }) => {
      if (!supported || (!enabled && !options?.force)) return
      const synth = window.speechSynthesis
      synth.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.9
      utterance.pitch = 1
      utterance.volume = 1
      const voice = synth
        .getVoices()
        .find((v) => v.lang.startsWith('en') && /female|samantha|google us|aria|jenny/i.test(v.name))
      if (voice) utterance.voice = voice
      synth.speak(utterance)
    },
    [supported, enabled],
  )

  const setEnabled = useCallback(
    (value: boolean) => {
      setEnabledState(value)
      if (!value && supported) window.speechSynthesis.cancel()
    },
    [supported],
  )

  return { supported, enabled, setEnabled, speak, cancel }
}
