import { Shield, Zap, Brain, Rocket } from "lucide-react"

const benefits = [
  {
    icon: Shield,
    title: "Never lose important work",
    description: "Bugs, tasks, and key decisions are automatically captured before they get lost in chat.",
    gradient: "from-primary to-accent",
  },
  {
    icon: Zap,
    title: "Eliminate manual ticket creation",
    description: "No more copying messages into Jira, Linear, or any ticket tool.",
    gradient: "from-accent to-[#10B981]",
  },
  {
    icon: Brain,
    title: "AI-powered understanding",
    description: "Detects bugs, tasks, and decisions—then generates structured tickets or even Pull Requests when there's enough context.",
    gradient: "from-primary to-[#10B981]",
  },
  {
    icon: Rocket,
    title: "Faster execution",
    description: "From conversation to tickets, PRs, and code—in seconds.",
    gradient: "from-[#10B981] to-accent",
  },
]

export function Benefits() {
  return (
    <section id="benefits" className="h-full flex flex-col justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Why Teams Love TicketFlow
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Teams do their work in Slack—but execution happens elsewhere. 
            TicketFlow bridges that gap.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {benefits.map((benefit) => (
            <div 
              key={benefit.title}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center mb-6`}>
                <benefit.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
