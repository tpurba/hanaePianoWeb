import { Button } from "@/components/ui/button"
export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center">
      <h1 className="text-3xl font-bold">404</h1>
      <p className="text-lg">Page not found</p>
      <Button variant="outline" onClick={() => window.history.back()}>
        Go back
      </Button>
    </div>
  )
}