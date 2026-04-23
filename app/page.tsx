import { SlideShow } from "@/components/slide-show"
import { Hero } from "@/components/hero"
import { VideoSlide } from "@/components/video-slide"
import { HowItWorks } from "@/components/how-it-works"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <SlideShow>
      <Hero />
      <VideoSlide />
      <HowItWorks />
      <Footer />
    </SlideShow>
  )
}
