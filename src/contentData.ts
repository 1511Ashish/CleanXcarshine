import type { GalleryItem, ProcessStep, PublishedReview, ReviewSlide } from './types'
export const galleryCategories = ['All', 'Car Wash', 'Home Cleaning', 'Gym Cleaning', 'Commercial Cleaning']

const galleryImage = (title: string, category: string, file: string): Omit<GalleryItem, 'illustrative'> => ({
  title,
  category,
  image: `/${file}`,
  alt: `${title}, illustrative ${category.toLowerCase()} service image`,
  description: `Illustrative image for ${title.toLowerCase()}.`,
})

const galleryRecords: Omit<GalleryItem, 'illustrative'>[] = [
  ...[
    ['Dry Wash', 'car-dry-wash.jpg'],
    ['Basic Wash', 'car-detailing.jpg'],
    ['Dry + Polish', 'car-polishing.jpg'],
    ['Basic + Polish', 'car-detailing.jpg'],
    ['Detailing', 'car-interior-cleaning.jpg'],
    ['Deep Cleaning', 'car-interior-cleaning.jpg'],
    ['Two Wheeler Wash', 'bike-cleaning.jpg'],
  ].map(([title, file]) => galleryImage(title, 'Car Wash', file)),
  ...[
    ['Sofa Cleaning', 'sofa-cleaning.jpg'],
    ['Carpet Cleaning', 'floor-cleaning.jpg'],
    ['Doormat Cleaning', 'tiles-cleaning.jpg'],
    ['AC Cleaning', 'ac-cleaning.jpg'],
    ['Water Tank Cleaning', 'water-tank-cleaning.jpg'],
    ['Solar Panel Cleaning', 'solar-panel-cleaning.jpg'],
    ['Chimney Cleaning', 'chimney-cleaning.jpg'],
    ['Tiles Cleaning', 'tiles-cleaning.jpg'],
    ['Wall Cleaning', 'floor-cleaning.jpg'],
    ['Floor Tiles Cleaning', 'floor-cleaning.jpg'],
    ['Kitchen Basic Cleaning', 'kitchen-basic-cleaning.jpg'],
    ['Kitchen Deep Cleaning', 'kitchen-deep-cleaning.jpg'],
  ].map(([title, file]) => galleryImage(title, 'Home Cleaning', file)),
  ...[
    ['Gym Basic Cleaning', 'gym-basic-clean.jpg'],
    ['Gym Deep Cleaning', 'gym-deep-clean.jpg'],
  ].map(([title, file]) => galleryImage(title, 'Gym Cleaning', file)),
  ...[
    ['Truck Cleaning', 'truck-cleaning.jpg'],
    ['Dumper Cleaning', 'container-cleaning.jpg'],
    ['Luxury Bus Cleaning', 'bus-cleaning.jpg'],
  ].map(([title, file]) => galleryImage(title, 'Commercial Cleaning', file)),
]

// These are service illustrations, not photographs of completed Premia Carwash jobs.
export const gallery: GalleryItem[] = galleryRecords.map(item => ({ ...item, illustrative: true }))

export const processByCategory: Record<string, ProcessStep[]> = {
  automotive: [
    { title: 'Customer intake', description: 'Understand the request, inspect the vehicle, record its details and agree the service and quote.', icon: 'clipboard' },
    { title: 'Initial inspection', description: 'Review vehicle condition, stains, dirt and any special care requirements with the customer.', icon: 'search' },
    { title: 'Initial wash', description: 'Remove loose dust, apply suitable cleaning solution and rinse where the selected service requires it.', icon: 'droplets' },
    { title: 'Scrubbing and cleaning', description: 'Clean exterior panels, wheels, tyres and other agreed areas with suitable tools and cloths.', icon: 'brush' },
    { title: 'Steam cleaning', description: 'Use steam only where appropriate for the selected service and vehicle materials.', icon: 'wind' },
    { title: 'Polishing and finishing', description: 'Apply polish or finishing treatment when included, then clean glass and mirrors.', icon: 'sparkles' },
    { title: 'Quality inspection', description: 'Check the completed service against the agreed scope before handover.', icon: 'check' },
    { title: 'Customer handover', description: 'Walk through the result, confirm satisfaction and complete payment and receipt steps.', icon: 'handshake' },
  ],
  residential: [
    { title: 'Understand the home', description: 'Confirm rooms, materials, access, concerns and the customer’s preferred timing.', icon: 'clipboard' },
    { title: 'Inspect surfaces', description: 'Review fabric, flooring, appliances or other surfaces and agree a clear cleaning scope.', icon: 'search' },
    { title: 'Prepare the area', description: 'Protect nearby belongings and prepare methods and products suited to the surfaces.', icon: 'brush' },
    { title: 'Clean and finish', description: 'Complete the agreed cleaning and allow suitable time for drying where required.', icon: 'sparkles' },
    { title: 'Customer walkthrough', description: 'Review completed areas with the customer and note any follow-up requirements.', icon: 'check' },
  ],
  office: [
    { title: 'Consult the site contact', description: 'Agree priorities, access, operating hours and the workplace cleaning schedule.', icon: 'clipboard' },
    { title: 'Walkthrough and scope', description: 'Review workstations, floors, shared spaces and materials, then confirm the checklist.', icon: 'search' },
    { title: 'Prepare the workspace', description: 'Coordinate access and prepare suitable equipment around staff and site operations.', icon: 'brush' },
    { title: 'Clean by zone', description: 'Complete the agreed office tasks in an order that suits the site schedule.', icon: 'sparkles' },
    { title: 'Review and maintain', description: 'Walk through the result with the site contact and adjust the next scheduled visit.', icon: 'check' },
  ],
  gym: [
    { title: 'Plan around facility use', description: 'Agree cleaning zones, access, operating hours and maintenance frequency.', icon: 'clipboard' },
    { title: 'Inspect touchpoints', description: 'Identify equipment surfaces, floors and shared spaces requiring attention.', icon: 'search' },
    { title: 'Clean by zone', description: 'Work through equipment, floors, mirrors and changing areas using suitable methods.', icon: 'brush' },
    { title: 'Hygiene and quality check', description: 'Inspect completed areas and confirm they are ready for facility use.', icon: 'check' },
  ],
  commercial: [
    { title: 'Site consultation', description: 'Understand the business, site access, traffic and cleaning priorities.', icon: 'clipboard' },
    { title: 'Walkthrough and quotation', description: 'Assess area, surfaces and schedule needs before confirming a custom scope.', icon: 'search' },
    { title: 'Scheduled service', description: 'Clean agreed areas around the site operating plan and service checklist.', icon: 'brush' },
    { title: 'Inspection and review', description: 'Review completion and adjust future schedules with the site contact.', icon: 'check' },
  ],
}

export const faqs: [string, string][] = [
  ['Which services does CleanXcarshine provide?', 'CleanXcarshine offers automobile care, residential and office cleaning, gym cleaning and commercial cleaning. Available scope is confirmed with the team.'],
  ['How do I book a service?', 'Send a request through the booking form. CleanXcarshine will follow up to confirm service scope, pricing and availability.'],
  ['How is the price determined?', 'Rates are being configured. Until approved rates are published, the team confirms a quote based on service type, size, condition, access and quantity.'],
  ['Can you clean a fleet or commercial site?', 'Fleet, gym and commercial work can be scoped for one-time or scheduled service. Contact CleanXcarshine to discuss requirements.'],
  ['Are the gallery photographs CleanXcarshine projects?', 'No. Current gallery pictures are illustrative service imagery, not photographs of completed CleanXcarshine jobs.'],
]

// Clearly labeled examples requested for the review carousel; these are not customer testimonials.
export const publishedReviews: PublishedReview[] = []
export const reviewSamples: ReviewSlide[] = [
  { name: 'Sample customer 01', service: 'Car washing', content: 'The wash left the car looking refreshed, and the service felt careful from start to finish.', published: true, sample: true },
  { name: 'Sample customer 02', service: 'Residential cleaning', content: 'The team worked through the agreed areas neatly and made the whole visit feel straightforward.', published: true, sample: true },
  { name: 'Sample customer 03', service: 'Gym cleaning', content: 'The equipment and shared areas looked clean and ready for members after the service.', published: true, sample: true },
  { name: 'Sample customer 04', service: 'Office cleaning', content: 'A well-organized cleaning visit helped leave the workspace tidy for the next day.', published: true, sample: true },
]
