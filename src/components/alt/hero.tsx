import { ArrowDown } from "lucide-react"

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-20">
      {/* Background pattern - subtle piano key motif */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent,transparent_60px,var(--foreground)_60px,var(--foreground)_61px)]" />
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:gap-16 lg:py-28">
        {/* Text content */}
        <div className="flex flex-col gap-6">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Award-Winning Pianist & Instructor
          </p>
          <h1 className="font-serif text-5xl font-bold leading-tight tracking-tight text-foreground lg:text-7xl text-balance">
            The art of piano, taught with heart
          </h1>
          <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
            With over 20 years of performance and teaching experience, I help
            students of all levels discover the joy and discipline of piano.
            From first notes to concert stages.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#contact"
              className="inline-flex items-center rounded-lg bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Start Your Journey
            </a>
            <a
              href="#performances"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              Watch Performances
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Portrait */}
        <div className="relative mx-auto w-full max-w-md md:max-w-none">
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
            <img
              src="/images/profilePicture.jpg"
              alt="Elena Marcetti seated at a grand piano"
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          {/* Decorative accent card */}
          <div className="absolute -bottom-6 -left-6 rounded-xl bg-card p-5 shadow-lg border border-border">
            <p className="font-serif text-3xl font-bold text-foreground">20+</p>
            <p className="text-sm text-muted-foreground">Years of Experience</p>
          </div>
        </div>
      </div>
    </section>
  )
}
