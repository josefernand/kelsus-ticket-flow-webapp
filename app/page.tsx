import { SlideShow } from "@/components/slide-show"
import { Hero } from "@/components/hero"
import { HowItWorks } from "@/components/how-it-works"
import { Benefits } from "@/components/benefits"
import { Demo } from "@/components/demo"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <SlideShow>
      <Hero />
      <HowItWorks />
      <Benefits />
      <Demo />
      <CTA />
      <Footer />
    </SlideShow>
  )
}
