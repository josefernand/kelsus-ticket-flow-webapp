import Image from "next/image"

export function Footer() {
  return (
    <footer className="h-full flex flex-col justify-center px-4 sm:px-6 lg:px-8 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Image 
              src="/logo.png" 
              alt="TicketFlow" 
              width={32} 
              height={32}
              className="w-8 h-8"
            />
            <span className="text-lg font-semibold text-foreground">
              Ticket<span className="text-primary">Flow</span>
            </span>
          </div>
          
          <nav className="flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Documentation</a>
            <a href="#" className="hover:text-foreground transition-colors">Support</a>
          </nav>
          
          <p className="text-sm text-muted-foreground">
            © 2026 TicketFlow. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
