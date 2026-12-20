export type WorkspaceId = 'laptop' | 'monitor' | 'sofa' | 'dim'
export type ScreenTimeId = '2' | '5' | '8'
export type SymptomId = 'eyes' | 'neck' | 'wrist' | 'fog'

export interface Diagnosis {
  workspace: WorkspaceId
  screenTime: ScreenTimeId
  symptoms: SymptomId[]
}

export const WORKSPACES: { id: WorkspaceId; label: string }[] = [
  { id: 'laptop', label: 'Laptop on Desk' },
  { id: 'monitor', label: 'External Monitor' },
  { id: 'sofa', label: 'Working on Sofa / Bed' },
  { id: 'dim', label: 'Late-Night Dim Room' },
]

export const SCREEN_TIMES: { id: ScreenTimeId; label: string }[] = [
  { id: '2', label: '2 hrs' },
  { id: '5', label: '5 hrs' },
  { id: '8', label: '8+ hrs' },
]

export const SYMPTOMS: { id: SymptomId; label: string }[] = [
  { id: 'eyes', label: 'Dry / Burning Eyes' },
  { id: 'neck', label: 'Neck & Shoulder Tension' },
  { id: 'wrist', label: 'Wrist / Typing Fatigue' },
  { id: 'fog', label: 'Brain Fog & Dehydration' },
]

export const PRESETS: { id: string; label: string; diagnosis: Diagnosis }[] = [
  {
    id: 'hackathon',
    label: 'Load Hackathon Coding Marathon',
    diagnosis: { workspace: 'laptop', screenTime: '8', symptoms: ['eyes', 'neck', 'wrist'] },
  },
  {
    id: 'exam',
    label: 'Load Late-Night Exam Crammer',
    diagnosis: { workspace: 'dim', screenTime: '5', symptoms: ['eyes', 'fog'] },
  },
]

export const DEFAULT_DIAGNOSIS: Diagnosis = {
  workspace: 'laptop',
  screenTime: '5',
  symptoms: ['eyes', 'neck'],
}

const SCREEN_LOAD: Record<ScreenTimeId, number> = { '2': 14, '5': 30, '8': 44 }
const WORKSPACE_LOAD: Record<WorkspaceId, number> = { laptop: 13, monitor: 4, sofa: 20, dim: 17 }
const SYMPTOM_LOAD: Record<SymptomId, number> = { eyes: 10, neck: 10, wrist: 8, fog: 8 }

const LOAD_NAMES: Record<SymptomId, string> = {
  eyes: 'Ocular',
  neck: 'Cervical',
  wrist: 'Wrist',
  fog: 'Cognitive',
}

export type StrainLevel = 'low' | 'moderate' | 'high' | 'severe'

export interface Insight {
  title: string
  body: string
}

export interface StrainReport {
  score: number
  level: StrainLevel
  levelLabel: string
  headline: string
  insights: Insight[]
  eyeBreakGoal: number
}

const WORKSPACE_INSIGHTS: Record<WorkspaceId, Insight[]> = {
  laptop: [
    {
      title: 'Raise the screen to eye level',
      body: 'Laptop screens sit ~15 cm too low, forcing a forward head tilt. Stack books or use a stand so the top bezel meets your eyebrows, then add an external keyboard.',
    },
    {
      title: 'Balance ambient light',
      body: 'Match screen brightness to the room. A bright panel in a dimmer room makes pupils constantly resize — drop brightness 10–20% or add a soft side lamp.',
    },
  ],
  monitor: [
    {
      title: 'Set monitor at arm’s length',
      body: 'Place the monitor 50–70 cm away with the top line of text at or just below eye level. Tilt it back 10–15° to reduce glare and neck flexion.',
    },
    {
      title: 'Center your primary screen',
      body: 'If you use two displays, put the one you read most directly in front of you to avoid sustained neck rotation.',
    },
  ],
  sofa: [
    {
      title: 'Prop, don’t slump',
      body: 'Soft seating collapses your lumbar curve. Wedge a firm cushion behind your lower back and rest the device on a pillow or lap desk to lift the screen.',
    },
    {
      title: 'Switch positions every 25 minutes',
      body: 'Without a desk, static postures load the neck fast. Alternate sitting, standing at a counter, and lying supported to spread the strain.',
    },
  ],
  dim: [
    {
      title: 'Add a bias light',
      body: 'A dim room with a bright screen spikes eye fatigue. Place a warm lamp behind or beside the screen so it is not the only light source.',
    },
    {
      title: 'Warm the color temperature',
      body: 'Enable night mode (≈3400K) after sunset and lower brightness to roughly match a sheet of paper in the room.',
    },
  ],
}

const SYMPTOM_INSIGHTS: Record<SymptomId, Insight> = {
  eyes: {
    title: 'Blink on purpose',
    body: 'Screen focus cuts blink rate by up to 60%. Pair every 20-20-20 break with 10 slow, full blinks to re-coat the tear film.',
  },
  neck: {
    title: 'Unload your neck',
    body: 'Each inch of forward head posture adds load to your cervical spine. Chin tucks every hour retrain the deep neck flexors.',
  },
  wrist: {
    title: 'Float your wrists',
    body: 'Keep wrists neutral and hovering while typing; rest only on the palm heel during pauses. Nerve glides restore median nerve mobility.',
  },
  fog: {
    title: 'Hydrate before caffeine',
    body: 'Even 1–2% dehydration dulls focus. Drink 250 ml now and pair each break with a sip to keep cognition sharp.',
  },
}

const SCREEN_INSIGHT: Record<ScreenTimeId, Insight> = {
  '2': {
    title: 'Light session — build the habit',
    body: 'Short sessions are the best time to lock in break rhythms before fatigue accumulates. Aim for 3 eye breaks today.',
  },
  '5': {
    title: 'Mid-length load',
    body: 'Five hours means roughly 15 missed eye breaks if you skip the 20-20-20 rule. Target at least 6 guided breaks today.',
  },
  '8': {
    title: 'Marathon load detected',
    body: '8+ hours compounds ocular and postural strain. Take a guided eye break every 20 minutes and a full stretch every hour.',
  },
}

export function analyze(d: Diagnosis): StrainReport {
  const raw =
    SCREEN_LOAD[d.screenTime] +
    WORKSPACE_LOAD[d.workspace] +
    d.symptoms.reduce((sum, s) => sum + SYMPTOM_LOAD[s], 0)
  const score = Math.max(8, Math.min(98, raw))

  const level: StrainLevel =
    score < 35 ? 'low' : score < 60 ? 'moderate' : score < 80 ? 'high' : 'severe'
  const levelLabel = { low: 'Low', moderate: 'Moderate', high: 'High', severe: 'Severe' }[level]

  const loadParts = d.symptoms.length
    ? d.symptoms.slice(0, 2).map((s) => LOAD_NAMES[s])
    : ['Postural']
  const headline = `${levelLabel} ${loadParts.join(' & ')} Load`

  const insights = [
    ...WORKSPACE_INSIGHTS[d.workspace],
    ...d.symptoms.map((s) => SYMPTOM_INSIGHTS[s]),
    SCREEN_INSIGHT[d.screenTime],
  ].slice(0, 4)

  const eyeBreakGoal = d.screenTime === '2' ? 3 : d.screenTime === '5' ? 4 : 5

  return { score, level, levelLabel, headline, insights, eyeBreakGoal }
}

export interface ExerciseStep {
  text: string
  cue: string
}

export interface Exercise {
  id: string
  name: string
  target: SymptomId
  summary: string
  steps: ExerciseStep[]
}

const EXERCISES: Exercise[] = [
  {
    id: 'palming',
    name: 'Palming & Blink Reset',
    target: 'eyes',
    summary: 'Warm darkness relaxes the ciliary muscles and restores tear film.',
    steps: [
      { text: 'Rub your palms together briskly for warmth.', cue: 'Rub your palms together until they feel warm.' },
      { text: 'Cup palms over closed eyes without pressing. Breathe slowly.', cue: 'Gently cup your palms over your closed eyes. Breathe slowly.' },
      { text: 'Release and blink slowly 10 times, fully closing the lids.', cue: 'Lower your hands. Blink slowly, ten full blinks.' },
      { text: 'Look far into the distance and let your gaze soften.', cue: 'Look far away and let your gaze go soft.' },
    ],
  },
  {
    id: 'focus-shift',
    name: 'Near–Far Focus Shift',
    target: 'eyes',
    summary: 'Trains the focusing muscles locked by fixed screen distance.',
    steps: [
      { text: 'Hold a thumb 25 cm from your face and focus on it.', cue: 'Hold your thumb close and focus on it.' },
      { text: 'Shift focus to an object at least 6 m away.', cue: 'Now shift your focus to something far away.' },
      { text: 'Alternate near and far every 3 seconds.', cue: 'Alternate near and far, every few seconds.' },
      { text: 'Close your eyes and roll them slowly in a circle.', cue: 'Close your eyes and slowly roll them in a circle.' },
    ],
  },
  {
    id: 'chin-tuck',
    name: 'Chin Tucks for Tech Neck',
    target: 'neck',
    summary: 'Re-activates deep neck flexors to reverse forward head posture.',
    steps: [
      { text: 'Sit tall, shoulders relaxed, eyes looking forward.', cue: 'Sit tall and relax your shoulders.' },
      { text: 'Glide your chin straight back, making a gentle double chin. Hold 3s.', cue: 'Glide your chin straight back. Hold for three.' },
      { text: 'Release and repeat 5 slow reps.', cue: 'Release, and repeat slowly.' },
      { text: 'Finish with 3 slow shoulder rolls backward.', cue: 'Roll your shoulders back, slowly, three times.' },
    ],
  },
  {
    id: 'upper-trap',
    name: 'Upper Trap Release',
    target: 'neck',
    summary: 'Lengthens the shoulder muscles that tighten under stress.',
    steps: [
      { text: 'Hold the side of your chair with your right hand.', cue: 'Hold the side of your chair with your right hand.' },
      { text: 'Tilt your left ear toward your left shoulder. Breathe.', cue: 'Tilt your left ear toward your left shoulder. Breathe.' },
      { text: 'Switch sides: left hand on chair, right ear to shoulder.', cue: 'Switch sides now.' },
      { text: 'Return to center and drop your shoulders away from your ears.', cue: 'Return to center and let your shoulders drop.' },
    ],
  },
  {
    id: 'nerve-glide',
    name: 'Median Nerve Wrist Glide',
    target: 'wrist',
    summary: 'Restores nerve mobility through the carpal tunnel.',
    steps: [
      { text: 'Make a loose fist with your thumb outside, wrist neutral.', cue: 'Make a loose fist, thumb outside.' },
      { text: 'Open the hand, fingers and thumb straight and together.', cue: 'Open your hand, fingers straight.' },
      { text: 'Extend the wrist back, then gently pull the thumb outward.', cue: 'Bend your wrist back and gently ease the thumb out.' },
      { text: 'Repeat on the other hand, moving slowly.', cue: 'Switch hands and repeat slowly.' },
    ],
  },
  {
    id: 'prayer',
    name: 'Reverse Prayer Wrist Stretch',
    target: 'wrist',
    summary: 'Opens the forearm flexors that tighten while typing.',
    steps: [
      { text: 'Press palms together in front of your chest.', cue: 'Press your palms together in front of your chest.' },
      { text: 'Slowly lower hands toward your waist until you feel a stretch.', cue: 'Slowly lower your hands until you feel a stretch.' },
      { text: 'Flip to backs of hands together and lift gently.', cue: 'Flip to the backs of your hands and lift gently.' },
      { text: 'Shake hands out loosely.', cue: 'Shake your hands out loosely.' },
    ],
  },
  {
    id: 'thoracic',
    name: 'Seated Thoracic Twist',
    target: 'fog',
    summary: 'Mobilizes the mid-back and boosts circulation to clear brain fog.',
    steps: [
      { text: 'Sit tall, feet flat, arms crossed over your chest.', cue: 'Sit tall with your arms crossed over your chest.' },
      { text: 'Inhale to lengthen, exhale and rotate right from your ribs.', cue: 'Inhale tall. Exhale, and rotate to the right.' },
      { text: 'Return to center and rotate left.', cue: 'Back to center, and rotate to the left.' },
      { text: 'Stand up, take a deep breath and a sip of water.', cue: 'Stand up, breathe deeply, and take a sip of water.' },
    ],
  },
  {
    id: 'box-breath',
    name: 'Box Breathing Reset',
    target: 'fog',
    summary: 'Steadies the nervous system and sharpens attention.',
    steps: [
      { text: 'Breathe in through your nose for 4 counts.', cue: 'Breathe in for four.' },
      { text: 'Hold gently for 4 counts.', cue: 'Hold for four.' },
      { text: 'Exhale slowly for 4 counts.', cue: 'Breathe out for four.' },
      { text: 'Hold empty for 4 counts, then repeat.', cue: 'Hold, and repeat the cycle.' },
    ],
  },
]

const DEFAULT_ORDER: SymptomId[] = ['eyes', 'neck', 'wrist', 'fog']

export function buildRoutine(d: Diagnosis): Exercise[] {
  const byTarget = (s: SymptomId) => EXERCISES.filter((e) => e.target === s)
  const selected = d.symptoms.length ? d.symptoms : DEFAULT_ORDER
  const primaries = selected.map((s) => byTarget(s)[0])
  const topSecondary = byTarget(selected[0])[1]
  const others = DEFAULT_ORDER.filter((s) => !selected.includes(s)).map((s) => byTarget(s)[0])
  return [...new Set([...primaries, topSecondary, ...others])].slice(0, 4)
}

export const SYMPTOM_LABEL: Record<SymptomId, string> = Object.fromEntries(
  SYMPTOMS.map((s) => [s.id, s.label]),
) as Record<SymptomId, string>

export const HYDRATION_GOAL = 2000
export const GLASS_ML = 250

export function wellnessScore(eyeBreaks: number, eyeGoal: number, stretches: number, waterMl: number) {
  const eye = (Math.min(eyeBreaks, eyeGoal) / eyeGoal) * 35
  const stretch = (Math.min(stretches, 4) / 4) * 40
  const water = (Math.min(waterMl, HYDRATION_GOAL) / HYDRATION_GOAL) * 25
  return Math.round(eye + stretch + water)
}
