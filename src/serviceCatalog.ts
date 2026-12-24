import type { Service, ServiceCategory } from './types'

const image = (path: string) => `/${path}`

export const serviceCategories: ServiceCategory[] = [
  { id: 'automotive', name: 'Car Wash', summary: 'Vehicle washing, detailing and fleet care for cars, bikes and commercial vehicles.', image: image('car-detailing.jpg') },
  { id: 'residential-office', name: 'Home Cleaning', summary: 'Fabric, appliance, floor and workspace cleaning for homes and workplaces.', image: image('kitchen-cleaning.jpg') },
  { id: 'gym', name: 'Gym Cleaning', summary: 'Routine and deep cleaning for workout areas, equipment and changing facilities.', image: image('gym-deep-clean.jpg') },
  { id: 'commercial', name: 'Commercial Cleaning', summary: 'One-time and scheduled cleaning for customer-facing and shared commercial spaces.', image: image('container-cleaning.jpg') },
]

const serviceImage = (slug: string, category: Service['category']) => {
  if (category === 'automotive') {
    if (slug.includes('bike')) return image('bike-cleaning.jpg')
    if (slug.includes('interior')) return image('car-interior-cleaning.jpg')
    if (slug.includes('polish')) return image('car-polishing.jpg')
    if (slug.includes('detail')) return image('car-detailing.jpg')
    return image('car-dry-wash.jpg')
  }
  if (slug.includes('sofa')) return image('sofa-cleaning.jpg')
  if (slug.includes('kitchen')) return image('kitchen-cleaning.jpg')
  if (slug.includes('tile')) return image('tiles-cleaning.jpg')
  if (slug.includes('tank')) return image('water-tank-cleaning.jpg')
  if (slug.includes('ac')) return image('ac-cleaning.jpg')
  if (slug.includes('gym')) return image('gym-basic-clean.jpg')
  if (slug.includes('floor')) return image('floor-cleaning.jpg')
  if (slug.includes('truck')) return image('truck-cleaning.jpg')
  if (slug.includes('dumper')) return image('container-cleaning.jpg')
  if (slug.includes('bus')) return image('bus-cleaning.jpg')
  // if (category === 'commercial') return image('pexels-alonssus-4401535.jpg')
  // return image('kitchen-cleaning.jpg')
}

const makeService = (slug: string, name: string, category: Service['category'], description: string, _photoId: string, inclusions: string[], pricingUnit: string, customQuote = false): Service => ({
  slug, name, category, shortDescription: description, description: `${description} The CleanXcarshine team confirms the service scope, suitable cleaning method and final quote after understanding the site or vehicle requirements.`, image: serviceImage(slug, category), benefits: ['A scope agreed before work begins', 'Cleaning methods selected for the surface and condition', 'A final quality check before handover'], inclusions, pricingUnit, customQuote,
})

export const services: Service[] = [
  makeService('dry-wash', 'Dry Wash', 'automotive', 'A low-water exterior clean for light dust and everyday surface dirt.', 'photo-1552930294-6b595f4c2974', ['Exterior dust and surface clean', 'Body panels and exterior glass', 'Final microfiber wipe'], 'per vehicle'),
  makeService('basic-car-wash', 'Basic Car Wash', 'automotive', 'An exterior wash for regular vehicle upkeep.', 'photo-1511919884226-fd3cad34687c', ['Exterior pre-rinse', 'Body wash', 'Wheel and tyre clean', 'Exterior dry'], 'per vehicle'),
  makeService('dry-wash-polish', 'Dry Wash + Polish', 'automotive', 'A dry wash followed by a polish finish when suitable for the paintwork.', 'photo-1542282088-72c9c27ed0cd', ['Dry exterior clean', 'Surface condition check', 'Polish application', 'Final buff'], 'per vehicle'),
  makeService('basic-wash-polish', 'Basic Wash + Polish', 'automotive', 'An exterior wash with a polish finish for a refreshed appearance.', 'photo-1503376780353-7e6692767b70', ['Basic exterior wash', 'Wheel and tyre clean', 'Polish application', 'Final inspection'], 'per vehicle'),
  makeService('car-detailing', 'Car Detailing', 'automotive', 'A detailed clean for vehicle surfaces inside and out, tailored to its condition.', 'photo-1605559424843-9e4c228bf1c2', ['Interior vacuum and wipe down', 'Exterior wash', 'Glass and trim attention', 'Final inspection'], 'per vehicle'),
  makeService('car-deep-cleaning', 'Car Deep Cleaning', 'automotive', 'A deeper interior and exterior clean for vehicles needing extra attention.', 'photo-1503736334956-4c8f8e92946d', ['Interior deep clean', 'Seats and mats cleaned as suitable', 'Exterior wash', 'Vehicle-specific inspection'], 'per vehicle'),
  makeService('bike-washing', 'Bike Washing', 'automotive', 'Careful cleaning for motorcycles, with attention to accessible components.', 'photo-1558981806-ec527fa84c39', ['Bodywork wash', 'Wheel cleaning', 'Accessible detail areas', 'Dry and finish'], 'per vehicle'),
  // makeService('container-cleaning', 'Container Cleaning', 'automotive', 'Interior or exterior container cleaning scoped to vehicle size and condition.', 'photo-1601584115197-04ecc0da31d7', ['Pre-clean inspection', 'Agreed wash scope', 'Exterior or interior cleaning', 'Handover check'], 'custom quotation', true),
  // makeService('bus-washing', 'Bus Washing', 'automotive', 'Commercial bus cleaning for operators, with fleet and schedule requirements agreed in advance.', 'photo-1570125909232-eb263c188f7e', ['Exterior body wash', 'Glass and accessible trim', 'Wheels and lower panels', 'Fleet schedule by agreement'], 'custom quotation', true),
  // makeService('truck-washing', 'Truck Washing', 'automotive', 'Truck cleaning planned around vehicle size, access and operating schedule.', 'photo-1586191582151-f73872dfd183', ['Pre-clean walkaround', 'Exterior wash', 'Cab glass and accessible trim', 'Fleet options by agreement'], 'custom quotation', true),
  // makeService('heavy-vehicle-washing', 'Other Heavy Vehicle Washing', 'automotive', 'Cleaning for heavy commercial vehicles scoped to vehicle type and site access.', 'photo-1601584115197-04ecc0da31d7', ['Vehicle and site assessment', 'Agreed cleaning scope', 'Suitable wash approach', 'Custom schedule available'], 'custom quotation', true),

  makeService('sofa-cleaning', 'Sofa Cleaning', 'residential-office', 'Fabric sofa cleaning using a method chosen for the upholstery and its condition.', 'photo-1555041469-a586c61ea9bc', ['Fabric and condition check', 'Vacuum and pre-treatment', 'Suitable fabric cleaning', 'Drying guidance'], 'per seat'),
  makeService('floor-cleaning', 'Carpet Cleaning', 'residential-office', 'Carpet cleaning for routine care or a deeper refresh, based on material and area.', 'photo-1600210492486-724fe5c67fb0', ['Area and fibre check', 'Vacuum and spot treatment', 'Carpet cleaning', 'Drying guidance'], 'per square foot'),
  makeService('floor-cleaning', 'Doormat Cleaning', 'residential-office', 'Cleaning for household and workplace entry mats.', 'photo-1581578731548-c64695cc6952', ['Material check', 'Dust and debris removal', 'Wash or clean as suitable', 'Drying guidance'], 'per mat'),
  makeService('ac-cleaning', 'AC Cleaning', 'residential-office', 'Air-conditioner cleaning scoped to the unit type and access requirements.', 'photo-1621905251918-48416bd8575a', ['Unit inspection', 'Accessible filter cleaning', 'External unit wipe down', 'Operational handover check'], 'per unit'),
  makeService('water-tank-cleaning', 'Water Tank Cleaning', 'residential-office', 'Water tank cleaning based on capacity, access and site conditions.', 'photo-1584622650111-993a426fbf0a', ['Tank and access assessment', 'Drain and sediment removal', 'Interior cleaning', 'Rinse and handover check'], 'per tank', true),
  makeService('tiles-cleaning', 'Wall Cleaning', 'residential-office', 'Wall surface cleaning with a method appropriate to the finish and soil level.', 'photo-1581578731548-c64695cc6952', ['Surface assessment', 'Spot test where suitable', 'Agreed area cleaning', 'Final inspection'], 'per square foot'),
  makeService('tiles-cleaning', 'Tiles Cleaning', 'residential-office', 'Tile and grout cleaning for kitchens, bathrooms and other agreed areas.', 'photo-1600607687939-ce8a6c25118c', ['Surface assessment', 'Tile and grout clean', 'Rinse and dry', 'Final inspection'], 'per square foot'),
  makeService('floor-cleaning', 'Floor Cleaning', 'residential-office', 'Floor cleaning for residential and office spaces, matched to the floor type.', 'photo-1600607687939-ce8a6c25118c', ['Floor type check', 'Dust and debris removal', 'Suitable floor clean', 'Final walkthrough'], 'per square foot'),
  // makeService('office-furniture-cleaning', 'Office Furniture Cleaning', 'residential-office', 'Cleaning for office furniture and shared surfaces.', 'photo-1497366754035-f200968a6e72', ['Furniture and material check', 'Desk and surface wipe down', 'Chair cleaning as scoped', 'Work area handover'], 'per item'),
  // makeService('office-floor-cleaning', 'Office Floor Cleaning', 'residential-office', 'Scheduled or one-time floor cleaning for offices and workspaces.', 'photo-1497366811353-6870744d04b2', ['Area and floor check', 'Dust and debris removal', 'Floor cleaning', 'Walkthrough'], 'per square foot'),
  // makeService('workstation-cleaning', 'Workstation Cleaning', 'residential-office', 'Cleaning for desks and workstation touchpoints, scheduled around workplace needs.', 'photo-1497366216548-37526070297c', ['Desk surface clean', 'High-touch areas', 'Chair and accessible fixtures', 'Waste area tidy'], 'per workstation'),
  // makeService('general-office-cleaning', 'General Office Cleaning', 'residential-office', 'Routine cleaning for offices, with task lists agreed for each site.', 'photo-1497366754035-f200968a6e72', ['Shared surface cleaning', 'Floor care', 'Common area tidy', 'Schedule by agreement'], 'per visit', true),

  makeService('gym-basic-cleaning', 'Gym Basic Cleaning', 'gym', 'Basic cleaning planned for workout spaces and their usage patterns.', 'photo-1534438327276-14e5300c3a48', ['gym basic clean', 'Dust and debris removal', 'Suitable floor clean', 'Dry floor check'], 'per square foot'),
  makeService('gym-deep-cleaning', 'Gym Deep Cleaning', 'gym', 'Cleaning gym deep and shared touchpoints with suitable surface care.', 'photo-1571902943202-507ec2618e8f', ['gym deep clean', 'High-touch point cleaning', 'Suitable product use', 'Quality walkthrough'], 'per item'),
  

  makeService('commercial-truck-cleaning', 'Truck Cleaning', 'commercial', 'Commercial truck cleaning planned around vehicle size, access and operating schedule.', 'photo-1586191582151-f73872dfd183', ['Pre-clean walkaround', 'Exterior wash', 'Cab glass and accessible trim', 'Fleet options by agreement'], 'custom quotation', true),
  makeService('commercial-dumper-cleaning', 'Dumper Cleaning', 'commercial', 'Dumper cleaning scoped to vehicle condition, site access and operating requirements.', 'photo-1601584115197-04ecc0da31d7', ['Vehicle and site assessment', 'Agreed cleaning scope', 'Suitable wash approach', 'Custom schedule available'], 'custom quotation', true),
  makeService('commercial-luxury-bus-cleaning', 'Luxury Bus Cleaning', 'commercial', 'Luxury bus cleaning for operators, with fleet and schedule requirements agreed in advance.', 'photo-1570125909232-eb263c188f7e', ['Exterior body wash', 'Glass and accessible trim', 'Wheels and lower panels', 'Fleet schedule by agreement'], 'custom quotation', true),
]

export const getService = (slug: string | null | undefined) => services.find(service => service.slug === slug)
