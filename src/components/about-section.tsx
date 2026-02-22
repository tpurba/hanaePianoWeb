export function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative aspect-[3/4] overflow-hidden rounded-3xl">
            <img
              src="/images/profilePicture.jpg"
              alt="Elena Rossi at the piano"
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <p className="text-sm tracking-[0.3em] uppercase text-accent mb-4 font-serif">
              About
            </p>
            <h2 className="font-sans text-4xl md:text-5xl font-bold leading-tight text-foreground text-balance">
              A lifelong devotion to the piano
            </h2>

            <div className="mt-8 space-y-5 text-muted-foreground leading-relaxed font-serif">
              <p>
                With over 20 years of performance and teaching experience, Elena
                Rossi brings warmth, precision, and deep musicality to every
                lesson. A graduate of the Royal Academy of Music, she has
                performed across Europe and North America.
              </p>
              <p>
                Elena believes that music education is a transformative journey.
                Her approach blends classical technique with contemporary
                expression, ensuring every student develops both technical
                mastery and artistic voice.
              </p>
              <p>
                Whether you are a complete beginner or preparing for
                conservatory auditions, Elena tailors each lesson to your
                unique goals, pace, and musical passions.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-10">
              <div>
                <p className="font-sans text-3xl font-bold text-foreground">20+</p>
                <p className="mt-1 text-sm text-muted-foreground font-serif">
                  Years Teaching
                </p>
              </div>
              <div>
                <p className="font-sans text-3xl font-bold text-foreground">300+</p>
                <p className="mt-1 text-sm text-muted-foreground font-serif">
                  Students Taught
                </p>
              </div>
              <div>
                <p className="font-sans text-3xl font-bold text-foreground">50+</p>
                <p className="mt-1 text-sm text-muted-foreground font-serif">
                  Recitals Performed
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
