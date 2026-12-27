"use client"

import { useEffect } from "react"

const HQ_INTEGRATION_URL = "https://drive-boundless.hqrentals.app/public/car-rental/integrations"
const HQ_SCRIPT_SRC = `${HQ_INTEGRATION_URL}/assets/integrator`
const HQ_BRAND_UUID = "9d5yqjis-ggp0-x04n-szjn-p0lvjvpundyd"

function triggerIntegrator() {
  document.dispatchEvent(new CustomEvent("hqrs:integrator:trigger"))
}

export default function HQBookingWidgetInner() {
  useEffect(() => {
    if (document.querySelector(`script[src="${HQ_SCRIPT_SRC}"]`)) {
      triggerIntegrator()
      return
    }

    // Deliberately not removed on unmount: re-adding the script breaks the
    // widget's internal state when navigating back to the page.
    const script = document.createElement("script")
    script.src = HQ_SCRIPT_SRC
    script.async = false
    script.onload = triggerIntegrator
    document.body.appendChild(script)
  }, [])

  // The scroll margin keeps the iframe clear of the fixed site header when HQ
  // scrolls it into view between booking steps.
  return (
    <div
      className="hq-rental-software-integration min-h-[400px] [&_iframe]:scroll-mt-24"
      data-integrator_link={HQ_INTEGRATION_URL}
      data-brand={HQ_BRAND_UUID}
      data-snippet="reservations"
      data-skip_language=""
      data-rate_type_uuid=""
      data-referral=""
      data-enable_auto_language_update=""
    />
  )
}
