import { Button } from "@/components/ui/button"
export default function About() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center">
      <h1 className="text-3xl font-bold">About</h1>
      <p className="text-lg">This is the about page</p>
      <Button variant="outline" onClick={() => window.history.back()}>
        Go back
      </Button>
    </div>
  )
}