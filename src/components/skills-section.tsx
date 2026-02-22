import { Music, BookOpen, Headphones, Award, Users, Sparkles } from "lucide-react"

const skills = [
  {
    icon: Music,
    title: "Technical Foundation",
    description:
      "Build a rock-solid foundation with scales, arpeggios, finger exercises, and proper hand positioning. Develop the dexterity needed to play with confidence and control.",
  },
  {
    icon: BookOpen,
    title: "Music Theory",
    description:
      "Understand the language behind the music. Learn to read sheet music fluently, analyze chord progressions, and grasp harmonic structures that bring compositions to life.",
  },
  {
    icon: Headphones,
    title: "Ear Training",
    description:
      "Sharpen your musical ear with interval recognition, chord identification, and rhythmic dictation. Develop the ability to play by ear and improvise with confidence.",
  },
  {
    icon: Sparkles,
    title: "Artistic Expression",
    description:
      "Go beyond the notes. Learn phrasing, dynamics, and pedaling to infuse your playing with emotion and personal style. Make every performance uniquely yours.",
  },
  {
    icon: Award,
    title: "Repertoire Building",
    description:
      "Explore a rich catalog spanning Baroque to contemporary, from Bach and Mozart to Einaudi and jazz standards. Build a diverse and impressive repertoire.",
  },
  {
    icon: Users,
    title: "Performance Preparation",
    description:
      "Prepare for recitals, exams, and auditions with stage presence coaching, memorization strategies, and techniques to manage performance anxiety.",
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-accent mb-4 font-serif">
            What You Will Learn
          </p>
          <h2 className="font-sans text-4xl md:text-5xl font-bold leading-tight text-foreground text-balance">
            Skills that last a lifetime
          </h2>
          <p className="mt-4 max-w-lg mx-auto text-muted-foreground leading-relaxed font-serif">
            A comprehensive curriculum designed to develop well-rounded,
            expressive pianists at every stage.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill) => {
            const Icon = skill.icon
            return (
              <div
                key={skill.title}
                className="group rounded-lg border border-border bg-card p-8 hover:border-accent/50 hover:shadow-md transition-all"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-accent/10 text-accent mb-6 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-sans text-lg font-bold text-foreground">
                  {skill.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed font-serif">
                  {skill.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
