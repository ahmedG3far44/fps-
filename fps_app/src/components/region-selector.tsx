"use client"

import { useState, useEffect } from "react"
import { Globe } from "lucide-react"
import { COUNTRIES, CURRENCY_SYMBOLS } from "@/lib/currency"

export function RegionSelector() {
  const [countryCode, setCountryCode] = useState<string>("")
  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/settings")
        if (res.ok) {
          const data = await res.json()
          if (data.countryCode) setCountryCode(data.countryCode)
        }
      } catch {
        // defaults
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  async function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const code = e.target.value
    setCountryCode(code)
    const res = await fetch("/api/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ countryCode: code || null }),
    })
    if (res.ok) {
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    }
  }

  const selectedCountry = COUNTRIES.find((c) => c.code === countryCode)

  if (loading) {
    return (
      <div className="kinetic-card p-4 md:p-5">
        <div className="flex items-center gap-2 text-label-caps text-on-surface-variant mb-4">
          <Globe className="size-3.5" />
          REGION
        </div>
        <div className="h-10 w-full animate-pulse rounded-lg bg-surface-container-high" />
      </div>
    )
  }

  return (
    <div className="kinetic-card p-4 md:p-5">
      <div className="flex items-center gap-2 text-label-caps text-on-surface-variant mb-4">
        <Globe className="size-3.5" />
        REGION
      </div>
      <select
        value={countryCode}
        onChange={handleChange}
        className="kinetic-input w-full appearance-none"
      >
        <option value="" className="bg-surface">Auto-detect from IP</option>
        {COUNTRIES.map((country) => (
          <option key={country.code} value={country.code} className="bg-surface">
            {country.name} ({country.code})
            {CURRENCY_SYMBOLS[country.currency] ? ` ${CURRENCY_SYMBOLS[country.currency]} ${country.currency}` : ""}
          </option>
        ))}
      </select>
      {selectedCountry && (
        <p className="mt-1.5 text-xs text-on-surface-variant">
          Currency: {CURRENCY_SYMBOLS[selectedCountry.currency] ?? selectedCountry.currency} {selectedCountry.currency}
        </p>
      )}
      {saved && (
        <p className="mt-1.5 text-xs text-fps-excellent">Region saved!</p>
      )}
    </div>
  )
}
