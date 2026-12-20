import { HeartPulse, Sprout } from 'lucide-react'

const NAV = [
  { href: '#diagnose', label: 'Diagnose' },
  { href: '#plan', label: 'Plan' },
  { href: '#stretches', label: 'Stretches' },
  { href: '#hydration', label: 'Hydration' },
  { href: '#why', label: 'Why us' },
]

export function SiteHeader({ wellness }: { wellness: number }) {
  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-xl bg-pine text-pine-foreground">
            <Sprout className="size-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-heading text-base font-bold text-pine">ErgonoPulse AI</span>
            <span className="hidden text-xs text-muted-foreground sm:block">Smart Desk Wellness Coach</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-pine"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#hydration"
          className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-sm font-semibold text-pine shadow-sm"
          aria-label={`Wellness score ${wellness} out of 100`}
        >
          <HeartPulse className="size-4 text-primary" aria-hidden="true" />
          <span className="tabular-nums">{wellness}</span>
          <span className="text-muted-foreground">/ 100</span>
        </a>
      </div>
    </header>
  )
}
