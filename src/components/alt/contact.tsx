'use client';

import { Mail, Phone, MapPin, Clock } from "lucide-react"

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "elena@elenamarcetti.com",
    href: "mailto:elena@elenamarcetti.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "(212) 555-0147",
    href: "tel:+12125550147",
  },
  {
    icon: MapPin,
    label: "Studio",
    value: "Upper West Side, New York, NY",
    href: "#",
  },
  {
    icon: Clock,
    label: "Availability",
    value: "Mon - Sat, 9am - 7pm",
    href: "#",
  },
]

export function Contact() {
  return (
    <section id="contact" className="bg-primary py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 md:grid-cols-2 md:items-start">
          {/* Left - info */}
          <div className="flex flex-col gap-6">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
              Get in Touch
            </p>
            <h2 className="font-serif text-4xl font-bold tracking-tight text-primary-foreground lg:text-5xl text-balance">
              Ready to begin your musical journey?
            </h2>
            <p className="text-lg leading-relaxed text-primary-foreground/70">
              Whether you are a complete beginner or an advanced pianist
              seeking refinement, I would love to hear from you. Reach out to
              schedule a free consultation lesson.
            </p>

            <div className="mt-4 flex flex-col gap-5">
              {contactDetails.map((detail) => (
                <a
                  key={detail.label}
                  href={detail.href}
                  className="flex items-center gap-4 text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-foreground/10">
                    <detail.icon className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-primary-foreground/50">
                      {detail.label}
                    </p>
                    <p className="font-medium">{detail.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right - form */}
          <form
            className="flex flex-col gap-5 rounded-2xl bg-card p-8 shadow-lg"
            onSubmit={(e) => e.preventDefault()}
          >
            <h3 className="font-serif text-xl font-semibold text-foreground">
              Book a Free Consultation
            </h3>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="name"
                className="text-sm font-medium text-foreground"
              >
                Full Name
              </label>
              <input
                id="name"
                type="text"
                placeholder="Your name"
                className="rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="email"
                className="text-sm font-medium text-foreground"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="level"
                className="text-sm font-medium text-foreground"
              >
                Experience Level
              </label>
              <select
                id="level"
                className="rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-accent"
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

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="message"
                className="text-sm font-medium text-foreground"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                placeholder="Tell me about your musical goals..."
                className="resize-none rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <button
              type="submit"
              className="mt-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
