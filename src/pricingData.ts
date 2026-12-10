import type { PricingItem } from './types'
import { services } from './serviceCatalog'

// Rates are intentionally unset until CleanXcarshine supplies approved pricing.
// Set `amount` in INR to publish a fixed rate; leave null for an enquiry quote.
export const pricing: PricingItem[] = services.map(service => ({
  serviceSlug: service.slug,
  category: service.category,
  name: service.name,
  unit: service.pricingUnit,
  amount: null,
  quoteOnly: service.customQuote,
  note: service.customQuote ? 'Price depends on size, condition, access or quantity.' : 'Rate to be configured by CleanXcarshine.',
}))

export const formatINR = (amount: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)
