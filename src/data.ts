import type { Package, Review, Service, VehicleType } from './types'

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=85`
export const services: Service[] = [
  { slug: 'exterior-wash', name: 'Exterior Wash', category: 'Wash', description: 'A precise hand wash that leaves your paintwork clean, dry and protected.', duration: '35 min', price: 499, image: photo('photo-1552930294-6b595f4c2974'), features: ['pH balanced shampoo', 'Wheel and tyre clean', 'Microfibre dry'] },
  { slug: 'interior-reset', name: 'Interior Reset', category: 'Detailing', description: 'Freshen every surface with a thoughtful cabin clean, vacuum and finish.', duration: '60 min', price: 899, image: photo('photo-1605559424843-9e4c228bf1c2'), features: ['Deep vacuum', 'Dashboard treatment', 'Glass polish'] },
  { slug: 'foam-bath', name: 'Foam Bath', category: 'Wash', description: 'Thick snow foam lifts road film gently before a careful contact wash.', duration: '45 min', price: 699, image: photo('photo-1511919884226-fd3cad34687c'), features: ['Snow foam pre-wash', 'Hand wash', 'Hydrophobic rinse'] },
  { slug: 'complete-care', name: 'Complete Car Care', category: 'Detailing', description: 'The complete inside and out refresh for a car that feels newly delivered.', duration: '2 hr', price: 1799, image: photo('photo-1503376780353-7e6692767b70'), features: ['Exterior wash', 'Interior reset', 'Tyre dressing'] },
  { slug: 'paint-polish', name: 'Paint Polish', category: 'Protection', description: 'Bring clarity and gloss back to tired paint with a refined machine polish.', duration: '3 hr', price: 3499, image: photo('photo-1542282088-72c9c27ed0cd'), features: ['Paint decontamination', 'Machine polish', 'Sealant finish'] },
  { slug: 'ceramic-shield', name: 'Ceramic Shield', category: 'Protection', description: 'Long lasting gloss and protection with a professional ceramic coating.', duration: '5 hr', price: 7999, image: photo('photo-1492144534655-ae79c964c9d7'), features: ['Surface prep', 'Ceramic coating', 'Care guide'] },
  { slug: 'engine-clean', name: 'Engine Bay Clean', category: 'Detailing', description: 'A careful degrease and dressing for a cleaner, more considered engine bay.', duration: '50 min', price: 1199, image: photo('photo-1493238792000-8113da705763'), features: ['Low moisture clean', 'Degrease', 'Protective dressing'] },
  { slug: 'signature-detail', name: 'Signature Detail', category: 'Detailing', description: 'Our most complete treatment for owners who notice every last detail.', duration: '5 hr', price: 5999, image: photo('photo-1503736334956-4c8f8e92946d'), features: ['Full interior detail', 'Paint correction', 'Premium protection'] },
]
export const packages: Package[] = [
  { id: 'basic', name: 'Basic Wash', tagline: 'The everyday essential', prices: { Hatchback: 499, Sedan: 599, SUV: 699, Luxury: 899 }, features: ['Exterior water wash', 'Body cleaning', 'Wheel cleaning', 'Exterior drying'] },
  { id: 'premium', name: 'Premium Wash', tagline: 'Our most popular refresh', popular: true, prices: { Hatchback: 999, Sedan: 1199, SUV: 1399, Luxury: 1799 }, features: ['Everything in Basic', 'Foam wash', 'Interior vacuum', 'Dashboard cleaning', 'Glass cleaning'] },
  { id: 'ultimate', name: 'Ultimate Detail', tagline: 'For the full transformation', prices: { Hatchback: 2499, Sedan: 2999, SUV: 3499, Luxury: 4499 }, features: ['Everything in Premium', 'Deep interior cleaning', 'Wax polishing', 'Premium finishing'] },
]
export const vehicleTypes: VehicleType[] = ['Hatchback', 'Sedan', 'SUV', 'Luxury']
export const addOns = [{ id: 'tyre', name: 'Tyre dressing', price: 199 }, { id: 'sanitise', name: 'Cabin sanitisation', price: 299 }, { id: 'pickup', name: 'Doorstep pickup', price: 399 }]
export const testimonials: Review[] = [
  { name: 'Aarav Mehta', role: 'Sedan owner', quote: 'The finish was immaculate. It felt like getting my car back from the showroom.', rating: 5, date: 'May 2026' },
  { name: 'Ishita Rao', role: 'SUV owner', quote: 'Beautiful service from booking to handover. The team notices the details.', rating: 5, date: 'April 2026' },
  { name: 'Kabir Shah', role: 'Luxury car owner', quote: 'CleanXcarshine is now part of my monthly routine. Fast, calm and exceptionally thorough.', rating: 5, date: 'March 2026' },
]
export const faqs = [
  ['How does doorstep service work?', 'Choose a service, select a convenient time, and share your location. Our team arrives with everything required for a professional clean.'],
  ['How long does a service take?', 'Each service lists an estimated duration. A Basic Wash takes around 35 minutes, while a Signature Detail can take up to five hours.'],
  ['Can I track my booking?', 'Yes. Your confirmation includes a Track ID. Enter it with your registered mobile number on the Track Order page.'],
  ['Are these prices final?', 'Prices shown are sample values for this frontend demonstration and can be updated centrally when your business pricing is confirmed.'],
]
