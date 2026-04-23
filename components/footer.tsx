import { Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="h-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 border-t border-border">
      <p className="flex items-center gap-3 text-foreground text-2xl sm:text-3xl font-semibold">
        Made with <Heart className="w-7 h-7 fill-red-500 text-red-500" /> for the Kelsus Camp 2026 Hackathon
      </p>
    </footer>
  )
}
