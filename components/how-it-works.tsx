import { MessageSquare, Sparkles, ListChecks, Send, Link2 } from "lucide-react"

const steps = [
  {
    icon: MessageSquare,
    title: "Capture",
    description: "TicketFlow listens to Slack messages or is triggered by a user.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Sparkles,
    title: "Analyze",
    description: "AI detects bugs, tasks, and key decisions from the conversation.",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: ListChecks,
    title: "Structure",
    description: "It generates a title, description, and priority.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Send,
    title: "Create",
    description: "A ticket is created in your issue tracker — and if there's enough context, a PR too.",
    color: "text-[#10B981]",
    bgColor: "bg-[#10B981]/10",
  },
  {
    icon: Link2,
    title: "Notify",
    description: "A summary and link are posted back in Slack.",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="h-full flex flex-col justify-center px-4 sm:px-6 lg:px-8 bg-secondary/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Five simple steps to turn conversations into execution
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {steps.map((step, index) => (
            <div key={step.title} className="relative">
              <div className="flex flex-col items-center text-center">
                <div className={`w-16 h-16 rounded-2xl ${step.bgColor} flex items-center justify-center mb-4`}>
                  <step.icon className={`w-8 h-8 ${step.color}`} />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-0.5 bg-border">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t-2 border-r-2 border-border rotate-45" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
