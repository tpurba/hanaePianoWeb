import { Music } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-center md:flex-row md:justify-between md:text-left">
        <a href="#" className="flex items-center gap-2">
          <Music className="h-5 w-5 text-accent" />
          <span className="font-serif text-lg font-semibold text-foreground">
            Hanae Purba
          </span>
        </a>
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Hanae Purba. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
