import type { PublicOrderStatus } from './types'

type EndpointKey = 'VITE_BOOKING_ENDPOINT' | 'VITE_CONTACT_ENDPOINT' | 'VITE_FRANCHISE_ENDPOINT' | 'VITE_TRACK_ORDER_ENDPOINT'
type PublicForm = Record<string, string | boolean>
const env = (import.meta as ImportMeta & { env: Record<string, string | undefined> }).env
const endpoint = (key: EndpointKey) => env[key]?.trim()

async function readError(response: Response, fallback: string) {
  try {
    const body = await response.json() as { message?: string; error?: string }
    if (body.message || body.error) return body.message || body.error!
  } catch { /* A non-JSON error response uses the generic message. */ }
  return fallback
}

export async function submitRequest(kind: 'booking' | 'contact' | 'franchise', form: PublicForm) {
  const key: EndpointKey = kind === 'booking' ? 'VITE_BOOKING_ENDPOINT' : kind === 'contact' ? 'VITE_CONTACT_ENDPOINT' : 'VITE_FRANCHISE_ENDPOINT'
  const url = endpoint(key)
  if (!url) throw new Error(`${kind === 'booking' ? 'Appointment' : kind === 'contact' ? 'Contact' : 'Franchise'} requests are not connected yet. Configure ${key} or contact CleanXcarshine directly.`)
  const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(form) })
  if (!response.ok) throw new Error(await readError(response, 'Your request could not be sent. Please try again.'))
  return true
}

const statuses = ['Order Received', 'Booking Confirmed', 'Customer Intake', 'Service in Progress', 'Quality Inspection', 'Ready for Handover', 'Completed', 'Cancelled', 'On Hold'] as const
function isPublicOrder(value: unknown): value is PublicOrderStatus {
  if (!value || typeof value !== 'object') return false
  const order = value as Record<string, unknown>
  return typeof order.orderId === 'string'
    && typeof order.serviceCategory === 'string'
    && typeof order.selectedService === 'string'
    && typeof order.bookingDate === 'string'
    && typeof order.scheduledServiceDate === 'string'
    && statuses.includes(order.currentStatus as typeof statuses[number])
    && (order.customerMessage === undefined || typeof order.customerMessage === 'string')
}

export async function lookupOrder(orderId: string): Promise<PublicOrderStatus | null> {
  const url = endpoint('VITE_TRACK_ORDER_ENDPOINT')
  if (!url) throw new Error('Order tracking is not connected yet. Configure VITE_TRACK_ORDER_ENDPOINT.')
  const target = new URL(url, window.location.origin)
  target.searchParams.set('orderId', orderId.trim())
  const response = await fetch(target, { headers: { Accept: 'application/json' } })
  if (response.status === 404) return null
  if (!response.ok) throw new Error(await readError(response, 'Order status could not be retrieved. Please try again.'))
  const payload: unknown = await response.json()
  const record = payload && typeof payload === 'object' && 'order' in payload ? (payload as { order: unknown }).order : payload
  if (!isPublicOrder(record)) throw new Error('The tracking service returned an unsupported response.')
  return {
    orderId: record.orderId,
    serviceCategory: record.serviceCategory,
    selectedService: record.selectedService,
    bookingDate: record.bookingDate,
    scheduledServiceDate: record.scheduledServiceDate,
    currentStatus: record.currentStatus,
    ...(record.customerMessage ? { customerMessage: record.customerMessage } : {}),
  }
}
