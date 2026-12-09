export type VehicleType = 'Hatchback' | 'Sedan' | 'SUV' | 'Luxury'
export type BookingStatus = 'Booking received' | 'Confirmed' | 'Vehicle received' | 'Washing in progress' | 'Quality check' | 'Ready for delivery' | 'Completed'

export interface Service { slug: string; name: string; category: string; description: string; duration: string; price: number; image: string; features: string[] }
export interface Package { id: string; name: string; tagline: string; prices: Record<VehicleType, number>; features: string[]; popular?: boolean }
export interface Booking { id: string; trackId: string; name: string; mobile: string; email: string; vehicle: string; vehicleType: VehicleType; service: string; packageName: string; date: string; time: string; location: string; total: number; status: BookingStatus; createdAt: string }
export interface Review { name: string; role: string; quote: string; rating: number; date?: string }
