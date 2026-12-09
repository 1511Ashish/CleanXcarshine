import type { Booking } from './types'

const key = 'CleanXcarshine-bookings'
export const bookingService = {
  list: (): Booking[] => JSON.parse(localStorage.getItem(key) || '[]'),
  save: (booking: Booking) => localStorage.setItem(key, JSON.stringify([booking, ...bookingService.list()])),
  find: (query: string, mobile: string) => bookingService.list().find((booking) => (booking.id.toLowerCase() === query.toLowerCase() || booking.trackId.toLowerCase() === query.toLowerCase()) && booking.mobile === mobile),
}
export const makeId = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
