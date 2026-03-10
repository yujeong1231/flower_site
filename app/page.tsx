import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Marquee } from "@/components/marquee"
import { Collections } from "@/components/collections"
import { Seasonal } from "@/components/seasonal"
import { About } from "@/components/about"
import { Testimonials } from "@/components/testimonials"
import { Newsletter } from "@/components/newsletter"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main>
      <Header />
      <Hero />
      <Marquee />
      <Collections />
      <Seasonal />
      <About />
      <Testimonials />
      <Newsletter />
      <Footer />
    </main>
  )
}
