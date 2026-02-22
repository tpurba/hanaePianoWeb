import { ArrowDown } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/piano-keys.jpg"
          alt=""
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-background/70" />
      </div>

      <div className="mx-auto max-w-6xl px-6 py-24 text-center">
        <p className="text-sm tracking-[0.3em] uppercase text-accent mb-6 font-serif">
          Private Piano Instruction
        </p>
        <h1 className="font-sans text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] text-foreground text-balance">
          Where music meets{" "}
          <span className="italic font-normal">artistry</span>
        </h1>
        <p className="mt-8 max-w-xl mx-auto text-lg leading-relaxed text-muted-foreground font-serif">
          Personalized piano lessons for all ages and skill levels. From your
          very first notes to the concert stage, discover the joy and discipline
          of musical mastery.
        </p>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#about"
            className="inline-flex items-center justify-center rounded-md bg-accent px-8 py-3 text-sm font-medium tracking-widest uppercase text-accent-foreground hover:bg-accent/90 transition-colors"
          >
            Discover More
          </a>
          <a
            href="#performances"
            className="inline-flex items-center justify-center rounded-md border border-border px-8 py-3 text-sm font-medium tracking-widest uppercase text-foreground hover:bg-secondary transition-colors"
          >
            Watch Performances
          </a>
        </div>

        <a
          href="#about"
          className="mt-20 inline-flex animate-bounce text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Scroll down"
        >
          <ArrowDown className="h-6 w-6" />
        </a>
      </div>
    </section>
  )
}
