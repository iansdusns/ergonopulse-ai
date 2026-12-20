'use client'

import { useCallback, useEffect, useEffectEvent, useState } from 'react'

interface CountdownOptions {
  onTick?: (remaining: number) => void
  onFinish?: () => void
}

export function useCountdown(duration: number, { onTick, onFinish }: CountdownOptions = {}) {
  const [remaining, setRemaining] = useState(duration)
  const [running, setRunning] = useState(false)

  const tick = useEffectEvent((value: number) => {
    if (running) onTick?.(value)
  })
  const finish = useEffectEvent(() => onFinish?.())

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      setRemaining((r) => Math.max(0, r - 1))
    }, 1000)
    return () => window.clearInterval(id)
  }, [running])

  useEffect(() => {
    tick(remaining)
  }, [remaining])

  useEffect(() => {
    if (running && remaining === 0) {
      setRunning(false)
      finish()
    }
  }, [running, remaining])

  const start = useCallback(() => {
    setRemaining((r) => (r === 0 ? duration : r))
    setRunning(true)
  }, [duration])

  const pause = useCallback(() => setRunning(false), [])

  const reset = useCallback(() => {
    setRunning(false)
    setRemaining(duration)
  }, [duration])

  // Jumping to zero while "running" lets the finish effect fire exactly once.
  const complete = useCallback(() => {
    setRemaining(0)
    setRunning(true)
  }, [])

  return { remaining, running, start, pause, reset, complete, duration }
}
