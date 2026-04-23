import Image from "next/image"
import { Sparkles } from "lucide-react"
import { TypewriterWord } from "@/components/typewriter-word"
import { SeeItInActionButton } from "@/components/see-it-in-action-button"

export function Hero() {
  return (
    <section className="h-full flex flex-col justify-center px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
          <Sparkles className="w-4 h-4" />
          AI-Powered Workflow Automation
        </div>
        
        <div className="flex justify-center mb-8">
          <Image 
            src="/logo.png" 
            alt="TicketFlow" 
            width={120} 
            height={120}
            className="w-28 h-28 md:w-32 md:h-32"
          />
        </div>
        
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
          From Slack to <TypewriterWord />{" "}
          <span className="bg-gradient-to-r from-primary via-accent to-[#10B981] bg-clip-text text-transparent">
            Automatically
          </span>
        </h1>
        
        <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed text-pretty">
          Turn Slack conversations into tickets—and even code.
        </p>
        
        <div className="flex items-center justify-center">
          <SeeItInActionButton />
        </div>
        
        <p className="mt-6 text-sm text-muted-foreground">
          Works with Slack, Jira, Linear, and GitHub
        </p>
      </div>
    </section>
  )
}
