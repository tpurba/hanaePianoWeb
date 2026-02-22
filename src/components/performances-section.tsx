import { Play } from "lucide-react"

const performances = [
  {
    title: "Beyond the Time - Hiroyuki Sawano",
    description:
      "Gundam Hathaway movie 1 ending song",
    videoUrl: "https://www.youtube.com/embed/G2CgHxxz-GM",
    thumbnail: "/images/beyondTheTime.png",
    venue: "Tokyo, Japan",
    year: "2025",
  },
  {
    title: "Lasso by Phenoix",
    description:
      "Iconic drum beat at the beginning ",
    videoUrl: "https://www.youtube.com/embed/LjYM3310eTM",
    thumbnail: "/images/phenoixLasso.png",
    venue: "Some Where in America, USA",
    year: "2025",
  },
]

export function PerformancesSection() {
  return (
    <section id="performances" className="py-24 md:py-32 bg-secondary">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-accent mb-4 font-serif">
            Performances
          </p>
          <h2 className="font-sans text-4xl md:text-5xl font-bold leading-tight text-foreground text-balance">
            Hear the music come alive
          </h2>
          <p className="mt-4 max-w-lg mx-auto text-muted-foreground leading-relaxed font-serif">
            Selected recordings from concert halls and intimate recitals across
            Europe.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {performances.map((perf) => (
            <article
              key={perf.title}
              className="group bg-card rounded-lg overflow-hidden border border-border hover:shadow-lg transition-shadow"
            >
                {/* uncomment if we want redirect */}
              {/* <a
                href={perf.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block aspect-video overflow-hidden"
                aria-label={`Watch ${perf.title}`}
              >
                <img
                  src={perf.thumbnail}
                  alt={`Performance: ${perf.title}`}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-foreground/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-accent-foreground">
                    <Play className="h-7 w-7 ml-1" />
                  </div>
                </div>
              </a> */}

              <div className="relative block aspect-video overflow-hidden bg-black">
                <iframe
                  width="100%"
                  height="100%"
                  src={perf.videoUrl}
                  title={perf.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0"
                />
              </div>

              <div className="p-6">
                <div className="flex items-center gap-3 text-xs tracking-widest uppercase text-muted-foreground font-serif mb-3">
                  <span>{perf.venue}</span>
                  <span aria-hidden="true" className="text-border">|</span>
                  <span>{perf.year}</span>
                </div>
                <h3 className="font-sans text-xl font-bold text-foreground">
                  {perf.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed font-serif">
                  {perf.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
