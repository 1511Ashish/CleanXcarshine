# Form and order API configuration

The site has no server or existing API, so requests fail with a clear configuration message until endpoints are supplied. Copy `.env.example` to `.env.local` for local development, or configure the variables in the deployment environment. These public endpoint URLs are bundled into the browser; never put API secrets in `VITE_*` variables.

## Appointment, contact, and franchise requests

Set `VITE_BOOKING_ENDPOINT`, `VITE_CONTACT_ENDPOINT`, and `VITE_FRANCHISE_ENDPOINT` to HTTPS endpoints. The site sends JSON `POST` requests and treats only a 2xx response as accepted. The server must validate all fields, apply spam/rate controls, store or route the submission, and return a useful non-2xx response on failure. CORS must allow the deployed site origin.

Booking JSON fields: `name`, `mobile`, `email`, `vehicleBrand`, `vehicleModel`, `service`, `date`, `time`, `requirements`.

Contact JSON fields: `name`, `email`, `mobile`, `message`.

Franchise JSON fields: `name`, `mobile`, `email`, `city`, `state`, `category`, `investmentRange`, `preferredLocation`, `existingBusiness`, `experience`, `message`.

## Order tracking

Set `VITE_TRACK_ORDER_ENDPOINT` to a read-only endpoint. The browser makes `GET {endpoint}?orderId={id}`. Return `404` when the ID is unknown. For a match return JSON with only customer-safe fields:

```json
{
  "orderId": "CleanXcarshine-12345",
  "serviceCategory": "Automobile Care",
  "selectedService": "Basic Car Wash",
  "bookingDate": "2026-12-10",
  "scheduledServiceDate": "2026-12-12",
  "currentStatus": "Booking Confirmed",
  "customerMessage": "Your service is scheduled."
}
```

Allowed statuses: `Order Received`, `Booking Confirmed`, `Customer Intake`, `Service in Progress`, `Quality Inspection`, `Ready for Handover`, `Completed`, `Cancelled`, `On Hold`. The API must not return names, phone numbers, email addresses, addresses, vehicle registrations, or other customer data. Add an appropriate verification/rate-limit mechanism server-side if order IDs are not sufficiently unguessable.
