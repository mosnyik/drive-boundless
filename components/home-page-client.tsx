import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { BookingSection } from "@/components/booking-section"
import { Footer } from "@/components/footer"

export function HomePageClient() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <BookingSection />
      </main>
      <Footer />
    </>
  )
}
