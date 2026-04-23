import Image from "next/image"
import { ArrowRight, Bug, ExternalLink } from "lucide-react"

export function Demo() {
  return (
    <section id="demo" className="min-h-full py-12 px-4 sm:px-6 lg:px-8 bg-secondary/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            See It In Action
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Watch how TicketFlow transforms a simple Slack message into a structured ticket
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Slack Message */}
          <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-[#4A154B] flex items-center justify-center">
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z"/>
                </svg>
              </div>
              <div>
                <p className="font-semibold text-foreground">Slack</p>
                <p className="text-xs text-muted-foreground">#engineering</p>
              </div>
            </div>
            <div className="bg-secondary rounded-lg p-4">
              <p className="text-sm text-foreground">
                <span className="font-semibold">@sarah:</span> Login is not working on mobile after the latest release 🐛
              </p>
              <p className="text-xs text-muted-foreground mt-2">2 mins ago</p>
            </div>
          </div>
          
          {/* Arrow */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="flex items-center gap-4">
              <div className="w-16 h-0.5 bg-gradient-to-r from-primary to-accent" />
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Image 
                  src="/logo.png" 
                  alt="TicketFlow" 
                  width={32} 
                  height={32}
                  className="w-8 h-8"
                />
              </div>
              <div className="w-16 h-0.5 bg-gradient-to-r from-accent to-[#10B981]" />
            </div>
          </div>
          
          <div className="flex lg:hidden items-center justify-center py-4">
            <ArrowRight className="w-8 h-8 text-primary rotate-90 lg:rotate-0" />
          </div>
          
          {/* Ticket Result */}
          <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-[#5E6AD2] flex items-center justify-center">
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 7.5L12 2l9 5.5v9L12 22l-9-5.5v-9z"/>
                </svg>
              </div>
              <div>
                <p className="font-semibold text-foreground">Linear</p>
                <p className="text-xs text-muted-foreground">ENG-456</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 text-xs font-medium rounded bg-red-500/15 text-red-600 dark:text-red-400">Bug</span>
                <span className="px-2 py-0.5 text-xs font-medium rounded bg-orange-500/15 text-orange-600 dark:text-orange-400">High</span>
              </div>
              <h4 className="font-semibold text-foreground">
                Login not functioning on mobile
              </h4>
              <p className="text-sm text-muted-foreground">
                After the latest release, users are unable to login on mobile devices. Reported by @sarah in #engineering.
              </p>
              <div className="flex items-center gap-2 pt-2">
                <a href="#" className="inline-flex items-center gap-1 text-sm text-primary hover:underline">
                  View ticket <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-12 p-6 rounded-2xl bg-card border border-border max-w-2xl mx-auto">
          <div className="flex items-start gap-4">
            <Image 
              src="/logo.png" 
              alt="TicketFlow" 
              width={40} 
              height={40}
              className="w-10 h-10"
            />
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="font-semibold text-foreground">TicketFlow</span>
                <span className="px-1.5 py-0.5 text-[10px] font-medium rounded bg-primary/10 text-primary">APP</span>
                <span className="text-xs text-muted-foreground">11:42 AM</span>
              </div>
              <p className="text-sm text-foreground mb-2">
                I&apos;ve created a ticket in your issue tracker.
              </p>
              <div className="flex items-center gap-2">
                <Bug className="w-4 h-4 text-red-500" />
                <a href="#" className="text-sm text-primary hover:underline">
                  Login not functioning on mobile
                </a>
              </div>
              <button className="mt-3 px-3 py-1.5 text-sm font-medium rounded border border-primary text-primary hover:bg-primary/5 transition-colors">
                View ticket
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
