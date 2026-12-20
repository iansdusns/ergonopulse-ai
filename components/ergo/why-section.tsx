import { AudioLines, ScanSearch, StretchHorizontal, type LucideIcon } from 'lucide-react'

const COLUMNS: { icon: LucideIcon; title: string; basic: string; ours: string }[] = [
  {
    icon: ScanSearch,
    title: 'Symptom & Workspace AI Triage',
    basic: 'Basic timers ring the same alarm for everyone.',
    ours: 'ErgonoPulse scores your strain from screen hours, setup, and symptoms, then tailors fixes like screen height and ambient light.',
  },
  {
    icon: AudioLines,
    title: 'Eyes-Free Audio Break Coaching',
    basic: 'Basic timers make you stare at a countdown — defeating the point of an eye break.',
    ours: 'Calm voice cues guide every 20-20-20 break so your eyes stay on the horizon, not the screen.',
  },
  {
    icon: StretchHorizontal,
    title: 'Targeted 60-Second Mobility Routines',
    basic: 'Basic timers say “take a break” with no idea what to do.',
    ours: 'Four step-by-step stretches prioritized for your dry eyes, tech neck, wrists, or brain fog.',
  },
]

export function WhySection() {
  return (
    <section id="why" aria-labelledby="why-title" className="scroll-mt-20 bg-card">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
        <h2 id="why-title" className="max-w-2xl font-heading text-3xl font-bold text-balance text-pine md:text-4xl">
          Why ErgonoPulse AI Beats Basic Timers
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
          {COLUMNS.map(({ icon: Icon, title, basic, ours }) => (
            <article key={title} className="flex flex-col gap-4 border-t-2 border-primary pt-6">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-primary-soft text-pine">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-lg font-bold text-pine">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground line-through decoration-muted-foreground/40">
                {basic}
              </p>
              <p className="text-sm leading-relaxed text-foreground">{ours}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-center text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-6 md:text-left">
        <p className="font-heading font-semibold text-pine">ErgonoPulse AI</p>
        <p>Wellness &amp; productivity tool — not medical advice. Consult a professional for persistent pain.</p>
      </div>
    </footer>
  )
}
