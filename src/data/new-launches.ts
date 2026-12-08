/**
 * The launches the app treats as new launches, and the projects added with them.
 *
 * newLaunchSlugs is the single source of truth for the launch flag: the store's launchSlugs
 * and the project data both read it, so the launches page, the home slider and any launch
 * badge cannot disagree. Edit this list when the live launch list changes.
 *
 * A phase takes its pictures from its parent development; nothing else is inherited here.
 */
import type { Compound } from "./compounds";
import { projectImages } from "./project-images";

/**
 * A phase takes its pictures from the parent development: the parent's gallery when it has
 * one, the area photo otherwise.
 */
const phaseImages = (parentSlug: string, fallback: string) => {
  const images = projectImages[parentSlug] ?? [];
  return images.length > 0
    ? { hero: images[0], gallery: images }
    : { hero: fallback, gallery: [fallback] };
};

export const newLaunchSlugs: string[] = [
  "ainava",
  "ranches",
  "lush-valley",
  "park-sight",
  "commonhaus",
  "rock-capital-ii",
  "the-village-views",
  "levora-tower",
  "collage-seasons",
];

export const newLaunchProjects: Compound[] = [
  {
    slug: "ainava",
    name: "Ainava Mall",
    destination: "new-administrative-capital",
    lat: 29.968876,
    lng: 31.715289,
    developer: "Akam Developments",
    developerSlug: "akam-developments",
    priceFrom: 0, // sold by the square metre, not per unit: see highlights
    priceFromPerSqm: 220000,
    deliveryYear: 0,
    status: "Off-Plan",
    type: "Commercial",
    types: ["Retail", "Office", "Clinic"],
    unitSizes: "Retail 40–288 m², offices and clinics 34–108 m²",
    amenities: [],
    hero: "/projects/ainava/1.jpg",
    gallery: ["/projects/ainava/1.jpg", "/projects/ainava/2.jpg", "/projects/ainava/3.jpg", "/projects/ainava/4.jpg"],
    blurb:
      "Ainava Mall by Akam Developments is a commercial development on plot R7 in the New Administrative Capital, now collecting expressions of interest. Retail units run from 40 to 288 m², offices and clinics from 34 to 108 m². Coffee Lab and Cairo's are already signed as tenants, and facility management is by EFS Misr.",
    highlights: [
      "Retail from EGP 220,000 per m² on the ground floor, outdoor space included",
      "First floor retail EGP 175,000 per m², finished",
      "Offices and clinics EGP 128,000 per m², finished, air conditioning included",
      "Expression of interest: EGP 100,000 for retail, EGP 50,000 for offices and clinics",
      "Coffee Lab and Cairo's signed as tenants",
      "Shares in Coffee Lab available, details to follow",
      "Facility management by EFS Misr",
    ],
    paymentPlan: "",
  },
  {
    slug: "ranches",
    name: "Ranches",
    destination: "new-zayed",
    lat: 30.0141,
    lng: 30.9372,
    developer: "Dorra Group",
    developerSlug: "dorra-group",
    priceFrom: 24,
    deliveryYear: 0,
    status: "Off-Plan",
    type: "Residential",
    types: ["Townhouse", "Twin House", "Standalone Villa"],
    amenities: [],
    hero: "/projects/ranches/1.jpg",
    gallery: ["/projects/ranches/1.jpg", "/projects/ranches/2.jpg", "/projects/ranches/3.jpg"],
    blurb:
      "Ranches by Dorra Group is a residential development in New Zayed, launching with Phase I and now collecting expressions of interest. Townhouses start from EGP 24M, twin houses from EGP 32M and standalones from EGP 44M, with a 5% down payment over 9 years.",
    highlights: [
      "Phase I now launching, expressions of interest open",
      "Expression of interest: EGP 250,000 for twin houses and townhouses, EGP 500,000 for standalones and one-storey villas, refundable",
      "Starting prices: townhouses EGP 24M, twin houses EGP 32M, standalones EGP 44M",
      "5% down payment over 9 years of instalments",
      "Delivery in 4 years",
    ],
    paymentPlan: "5% down payment, 9 years of instalments",
  },
  {
    slug: "lush-valley",
    name: "Lush Valley",
    destination: "new-cairo",
    lat: 30.02927,
    lng: 31.516997,
    developer: "City Edge Developments",
    developerSlug: "city-edge-developments",
    priceFrom: 0, // sold by unit type at an average price: see highlights
    deliveryYear: 0,
    status: "Off-Plan",
    type: "Residential",
    types: ["Studio", "Apartment"],
    unitSizes: "Studios 60–62 m², 1-bed 95 m², 2-bed 110–124 m², 3-bed 136–167 m²",
    amenities: [],
    hero: "/projects/lush-valley/1.jpg",
    gallery: ["/projects/lush-valley/1.jpg", "/projects/lush-valley/2.jpg", "/projects/lush-valley/3.jpg", "/projects/lush-valley/4.jpg"],
    blurb:
      "Lush Valley by City Edge Developments is a new residential phase in New Cairo, with a new ground-plus-five building now collecting expressions of interest. Average prices on the 10-year plan run from EGP 4,703,667 for a studio to EGP 9,922,444 for a three-bedroom.",
    highlights: [
      "New phase launching, expressions of interest at EGP 100,000",
      "Studio 60–62 m²: EGP 4,703,667 average on the 10-year plan",
      "1 bedroom 95 m²: EGP 6,331,667 average on the 10-year plan",
      "2 bedrooms 110–124 m²: EGP 8,579,500 average on the 10-year plan",
      "3 bedrooms 136–167 m²: EGP 9,922,444 average on the 10-year plan",
      "Ground to fifth floor",
      "Payment plan: 10 years, 5% reservation, 5% on contract after 3 months, equal quarterly instalments",
      "41% discount on cash payment",
      "Delivery in 4 years",
    ],
    paymentPlan: "10 years, 5% reservation, 5% on contract after 3 months, equal quarterly instalments",
  },
  {
    slug: "rock-capital-ii",
    name: "Rock Capital II",
    destination: "new-administrative-capital",
    lat: 30.019,
    lng: 31.734,
    developer: "Rock Developments",
    developerSlug: "rock-developments",
    priceFrom: 0, // no unit prices published: see highlights
    deliveryYear: 0,
    status: "Off-Plan",
    type: "Commercial",
    types: ["Office", "Retail"],
    unitSizes: "Administrative from 35 m², commercial from 53 m²",
    amenities: [],
    hero: "/projects/rock-capital-ii/1.jpg",
    gallery: ["/projects/rock-capital-ii/1.jpg", "/projects/rock-capital-ii/2.jpg"],
    blurb:
      "Rock Capital II by Rock Developments is a commercial and administrative project on plot MU12 in the New Administrative Capital, directly on the southern Bin Zayed axis facing the Green River. Administrative units start from 35 m² and commercial units from 53 m², with expressions of interest from EGP 100,000.",
    highlights: [
      "Plot MU12, directly on the southern Bin Zayed axis, facing the Green River",
      "Expression of interest from EGP 100,000, fully refundable",
      "Brokers: meetings held without CIL",
      "Brokers: commissions plus extra incentives",
      "Brokers: priority access before the official launch",
      "Brokers: first-launch prices and exclusive discounts",
      "Limited units allocated by EOI priority",
      "Large advertising campaign running, with full marketing and sales support materials",
    ],
    paymentPlan: "",
  },
  {
    slug: "the-village-views",
    name: "The Village Views",
    destination: "sheikh-zayed",
    lat: 30.047264,
    lng: 31.005689,
    developer: "Ora Developers",
    developerSlug: "ora-developers",
    priceFrom: 6.4,
    deliveryYear: 0,
    status: "Off-Plan",
    type: "Residential",
    types: ["Apartment", "Studio"],
    unitSizes: "Studios 51–57 m², 1-bed 65–68 m², 2-bed 87–89 m², 2-bed plus nanny 96–100 m²",
    amenities: ["Air conditioning"],
    ...phaseImages("zed-west", "/destinations/zayed.jpg"),
    blurb:
      "The Village Views by Ora Developers is a residential phase inside ZED West in Sheikh Zayed, a ground-plus-nine building, fully finished with air conditioning. Studios start from EGP 6.4M, one-bedrooms from EGP 8M, two-bedrooms from EGP 11M and two-bedrooms with a nanny room from EGP 12.4M.",
    highlights: [
      "Phase inside ZED West, building G+9",
      "Studio 51–57 m²: EGP 6.4M",
      "1 bedroom 65–68 m²: EGP 8M",
      "2 bedrooms 87–89 m²: EGP 11M",
      "2 bedrooms plus nanny 96–100 m²: EGP 12.4M",
      "Fully finished with air conditioning",
      "Payment plan: 5% plus 5% down payment, instalments over 10 years",
      "Delivery in 4 years",
      "2% incentive",
    ],
    paymentPlan: "5% plus 5% down payment, instalments over 10 years",
  },
  {
    slug: "levora-tower",
    name: "Levora Tower",
    destination: "6th-settlement",
    lat: 30.005,
    lng: 31.536,
    developer: "Ora Developers",
    developerSlug: "ora-developers",
    priceFrom: 13.5,
    deliveryYear: 0,
    status: "Off-Plan",
    type: "Residential",
    types: ["Apartment"],
    unitSizes: "1-bed 64 m², 2-bed 95 m², 3-bed 146 m²",
    amenities: ["Serviced apartments", "Air conditioning", "Kitchen cabinets"],
    ...phaseImages("zed-east", "/destinations/new-cairo.jpg"),
    blurb:
      "Levora Tower is a serviced-apartment phase inside ZED East, a ground-plus-thirty building, fully finished with air conditioning and kitchen cabinets. One-bedroom units start from EGP 13.5M, two-bedrooms from EGP 20.5M and three-bedrooms from EGP 30.5M.",
    highlights: [
      "Phase inside ZED East, building G+30",
      "Serviced apartments",
      "1 bedroom 64 m²: EGP 13.5M",
      "2 bedrooms 95 m²: EGP 20.5M",
      "3 bedrooms 146 m²: EGP 30.5M",
      "Fully finished with air conditioning and kitchen cabinets",
      "Payment plan: 5% plus 5% down payment, instalments over 10 years",
      "Delivery in 4 years",
      "Expression of interest 5%, paid by cheque or bank transfer",
    ],
    paymentPlan: "5% plus 5% down payment, instalments over 10 years",
  },
  {
    slug: "collage-seasons",
    name: "Collage Seasons",
    destination: "new-cairo",
    lat: 30.03,
    lng: 31.467,
    developer: "PRE Developments",
    developerSlug: "pre-developments",
    priceFrom: 3.3,
    deliveryYear: 0,
    status: "Off-Plan",
    type: "Residential",
    types: ["Studio", "Apartment"],
    unitSizes: "Studios 50–60 m², 1-bed 70–104 m², 2-bed 115–130 m², 3-bed 140, 160 and 185 m²",
    amenities: ["Air conditioning", "Smart home system", "Clubhouse"],
    ...phaseImages("the-brooks", "/destinations/new-cairo.jpg"),
    blurb:
      "Collage Seasons by PRE Developments is a serviced-apartment phase inside The Brooks in New Cairo, now officially launched, with a clubhouse exclusive to the phase across 8 clusters of three ground-plus-six buildings. Studios start from EGP 3.3M, one-bedrooms from EGP 4.6M, two-bedrooms from EGP 7.8M and three-bedrooms from EGP 9.8M, fully finished with air conditioning and a smart home system.",
    highlights: [
      "Phase inside The Brooks, now officially launched",
      "Serviced apartments operated by Lemon Spaces, with a clubhouse exclusive to the phase",
      "8 clusters of 3 buildings, ground plus 6 floors",
      "Studio 50–60 m²: from EGP 3.3M",
      "1 bedroom 70–104 m²: from EGP 4.6M",
      "2 bedrooms 115–130 m²: from EGP 7.8M",
      "3 bedrooms 140, 160 and 185 m²: from EGP 9.8M",
      "Fully finished, air conditioning included, smart home system",
      "Parking from 1-bedroom units up; studios have no parking slot",
      "Payment: 5%% down payment over 8 years of equal instalments, up to 10 years",
    ],
    paymentPlan: "5%% down payment over 8 years of equal instalments, up to 10 years",
  },
];

