"use client"

import dynamic from "next/dynamic"

const HQBookingWidget = dynamic(() => import("@/components/hq-booking-widget-inner"), {
  ssr: false,
  loading: () => <div className="min-h-[400px]" />,
})

export function BookingSection() {
  return (
    <section id="rent" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-[0.2em] text-accent mb-4">
            Reserve a Rental
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.1] mb-6 text-balance">
            Book your <span className="italic">rental car</span>
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
            Choose your dates and vehicle to book an economy rental in Lawrenceville, GA.
          </p>
        </div>

        <HQBookingWidget />
      </div>
    </section>
  )
}
