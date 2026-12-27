import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { VehicleFleet, type Vehicle } from "@/components/vehicle-fleet"
import { BookingSection } from "@/components/booking-section"
import { Footer } from "@/components/footer"

interface HomePageClientProps {
  vehicles: Vehicle[]
}

export function HomePageClient({ vehicles }: HomePageClientProps) {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <VehicleFleet vehicles={vehicles} />
        <BookingSection />
      </main>
      <Footer />
    </>
  )
}
