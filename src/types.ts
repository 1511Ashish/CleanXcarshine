export type ServiceCategoryId = 'automotive' | 'residential-office' | 'gym' | 'commercial'

export interface ServiceCategory {
  id: ServiceCategoryId
  name: string
  summary: string
  image: string
}

export interface Service {
  slug: string
  name: string
  category: ServiceCategoryId
  shortDescription: string
  description: string
  image: string
  benefits: string[]
  inclusions: string[]
  duration?: string
  pricingUnit: string
  customQuote?: boolean
}

export interface PricingItem {
  serviceSlug: string
  category: ServiceCategoryId
  name: string
  unit: string
  amount: number | null
  quoteOnly?: boolean
  note?: string
}

export interface ProcessStep {
  title: string
  description: string
  icon: string
}

export interface GalleryItem {
  title: string
  description: string
  category: string
  image: string
  alt: string
  illustrative: true
}

export interface PublishedReview {
  content: string
  name: string
  service: string
  published: true
}

export interface ReviewSlide extends PublishedReview {
  sample?: true
}

export type OrderStatus = 'Order Received' | 'Booking Confirmed' | 'Customer Intake' | 'Service in Progress' | 'Quality Inspection' | 'Ready for Handover' | 'Completed' | 'Cancelled' | 'On Hold'

export interface PublicOrderStatus {
  orderId: string
  serviceCategory: string
  selectedService: string
  bookingDate: string
  scheduledServiceDate: string
  currentStatus: OrderStatus
  customerMessage?: string
}
