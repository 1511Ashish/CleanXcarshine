import type { PricingItem } from './types'
import { services } from './serviceCatalog'

const priceRange: Record<PricingItem['category'], [number, number]> = {
  automotive: [250, 3600],
  'residential-office': [350, 5000],
  gym: [2500, 9000],
  commercial: [3000, 18000],
}

// Stable sample amounts keep the UI useful while approved rates are pending.
const sampleAmount = (slug: string, category: PricingItem['category']) => {
  const [minimum, maximum] = priceRange[category]
  const seed = [...slug].reduce((total, character) => total + character.charCodeAt(0), 0)
  return Math.round((minimum + (seed % (maximum - minimum))) / 50) * 50
}

export const pricing: PricingItem[] = services.map(service => ({
  serviceSlug: service.slug,
  category: service.category,
  name: service.name,
  unit: service.pricingUnit,
  amount: sampleAmount(service.slug, service.category),
  quoteOnly: service.customQuote,
  note: service.customQuote ? 'Final rate is confirmed after reviewing the service area, access and quantity.' : 'Final rate may vary with the size and condition of the service area.',
}))

export const formatINR = (amount: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)
