import { Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "Elena has an extraordinary ability to make complex pieces feel approachable. My daughter went from beginner to performing Chopin in two years.",
    name: "Margaret Lin",
    role: "Parent of student, age 12",
  },
  {
    quote:
      "As an adult learner, I was nervous about starting piano. Elena made every lesson a joy. Her patience and expertise gave me the confidence to play at my first recital.",
    name: "David Hartwell",
    role: "Adult student, 3 years",
  },
  {
    quote:
      "Elena's teaching transformed my understanding of music entirely. She prepared me for my conservatory audition, and I was accepted on my first try.",
    name: "Sophie Marchand",
    role: "Advanced student, now at RCM",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-24 md:py-32 bg-secondary">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-accent mb-4 font-serif">
            Testimonials
          </p>
          <h2 className="font-sans text-4xl md:text-5xl font-bold leading-tight text-foreground text-balance">
            Words from students
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <blockquote
              key={t.name}
              className="flex flex-col bg-card rounded-lg border border-border p-8"
            >
              <Quote className="h-8 w-8 text-accent/40 mb-4" aria-hidden="true" />
              <p className="flex-1 text-foreground leading-relaxed font-serif italic">
                {`"${t.quote}"`}
              </p>
              <footer className="mt-6 pt-6 border-t border-border">
                <p className="font-sans font-bold text-foreground text-sm">
                  {t.name}
                </p>
                <p className="text-xs text-muted-foreground mt-1 font-serif">
                  {t.role}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
