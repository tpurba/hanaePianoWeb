import { Play, Calendar, MapPin } from "lucide-react"

const performances = [
  {
    title: "Chopin Ballade No. 1 in G Minor",
    venue: "Steinway Hall, New York",
    date: "September 2025",
    description:
      "A deeply expressive performance of one of Chopin's most beloved and technically demanding works, captured live during the annual Steinway Recital Series.",
    image: "/images/performance-1.jpg",
  },
  {
    title: "Debussy - Clair de Lune",
    venue: "Carnegie Weill Recital Hall",
    date: "March 2025",
    description:
      "An intimate rendition of Debussy's iconic impressionist masterpiece, performed as part of the French Impressionism concert series to a sold-out audience.",
    image: "/images/performance-2.jpg",
  },
]

export function Performances() {
  return (
    <section id="performances" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Performances
          </p>
          <h2 className="mt-3 font-serif text-4xl font-bold tracking-tight text-foreground lg:text-5xl text-balance">
            Recent recitals & concerts
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Experience the artistry that informs every lesson. Here are
            highlights from recent performances.
          </p>
        </div>

        {/* Performance cards */}
        <div className="mt-16 flex flex-col gap-12">
          {performances.map((perf, index) => (
            <div
              key={perf.title}
              className={`group grid gap-8 md:grid-cols-2 md:items-center ${
                index % 2 !== 0 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden rounded-2xl">
                <img
                  src={perf.image}
                  alt={`${perf.title} performance at ${perf.venue}`}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {/* Play overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-foreground/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-card/90 shadow-lg backdrop-blur-sm">
                    <Play className="h-6 w-6 text-accent ml-1" />
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="flex flex-col gap-4">
                <h3 className="font-serif text-2xl font-bold text-foreground lg:text-3xl">
                  {perf.title}
                </h3>
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-accent" />
                    {perf.venue}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-accent" />
                    {perf.date}
                  </span>
                </div>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {perf.description}
                </p>
                <a
                  href="#"
                  className="mt-2 inline-flex w-fit items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
                >
                  <Play className="h-4 w-4" />
                  Watch Performance
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
