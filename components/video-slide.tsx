export function VideoSlide() {
  return (
    <section id="video-slide" className="h-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
            See It In Action
          </h2>
          <p className="text-lg text-muted-foreground">
            Watch how TicketFlow turns a Slack message into a ticket in seconds
          </p>
        </div>
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border border-border">
          <iframe
            src="https://www.youtube.com/embed/wJ8iq0S7XXs"
            title="TicketFlow Demo"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        </div>
      </div>
    </section>
  )
}
