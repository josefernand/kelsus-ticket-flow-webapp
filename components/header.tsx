import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Image 
              src="/logo.png" 
              alt="TicketFlow" 
              width={36} 
              height={36}
              className="w-9 h-9"
            />
            <span className="text-xl font-semibold text-foreground">
              Ticket<span className="text-primary">Flow</span>
            </span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">
              How it works
            </a>
            <a href="#benefits" className="text-muted-foreground hover:text-foreground transition-colors">
              Benefits
            </a>
            <a href="#demo" className="text-muted-foreground hover:text-foreground transition-colors">
              Demo
            </a>
          </nav>
          
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button variant="ghost" className="hidden sm:inline-flex">
              See it in action
            </Button>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Try TicketFlow
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
