import { Mail, MapPin, Phone } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <p className="text-sm tracking-[0.3em] uppercase text-accent mb-4 font-serif">
              Contact
            </p>
            <h2 className="font-sans text-4xl md:text-5xl font-bold leading-tight text-foreground text-balance">
              Begin your musical journey
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed font-serif max-w-md">
              Ready to start? Get in touch to schedule an introductory lesson or
              ask any questions about lessons, pricing, and availability.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent/10 text-accent">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-sans font-bold text-foreground text-sm">Email</p>
                  <a
                    href="mailto:takun.purba@gmail.com"
                    className="text-sm text-muted-foreground hover:text-accent transition-colors font-serif"
                  >
                    takun.purba@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent/10 text-accent">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-sans font-bold text-foreground text-sm">Phone</p>
                  <a
                    href="tel:971-379-4193"
                    className="text-sm text-muted-foreground hover:text-accent transition-colors font-serif"
                  >
                    971-379-4193
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent/10 text-accent">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-sans font-bold text-foreground text-sm">Studio</p>
                  <p className="text-sm text-muted-foreground font-serif">
                    Somewhere
                  </p>
                </div>
              </div>
            </div>
          </div>

          <form
            className="rounded-lg border border-border bg-card p-8"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-sans font-bold text-foreground mb-2"
                >
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm font-serif text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-sans font-bold text-foreground mb-2"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm font-serif text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <div>
                <label
                  htmlFor="experience"
                  className="block text-sm font-sans font-bold text-foreground mb-2"
                >
                  Experience Level
                </label>
                <select
                  id="experience"
                  className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm font-serif text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select your level
                  </option>
                  <option value="beginner">Complete Beginner</option>
                  <option value="elementary">Elementary</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-sans font-bold text-foreground mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Tell me about your goals..."
                  className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm font-serif text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-md bg-accent px-8 py-3 text-sm font-medium tracking-widest uppercase text-accent-foreground hover:bg-accent/90 transition-colors"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
