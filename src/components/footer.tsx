import { Music } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Music className="h-5 w-5 text-accent" />
            <span className="font-sans text-lg font-bold text-foreground">
              Hanae Purba
            </span>
          </div>

          <nav className="flex items-center gap-8" aria-label="Footer navigation">
            <a
              href="#about"
              className="text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              About
            </a>
            <a
              href="#performances"
              className="text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              Performances
            </a>
            <a
              href="#skills"
              className="text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              Skills
            </a>
            <a
              href="#contact"
              className="text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              Contact
            </a>
          </nav>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-xs text-muted-foreground font-serif">
            {"Hanae Purba Piano Studio. All rights reserved."}
          </p>
        </div>
      </div>
    </footer>
  )
}
