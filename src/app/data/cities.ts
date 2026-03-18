// src/data/cities.ts
// Add a new city here — everything else updates automatically

export interface CityData {
  slug: string;           // URL slug → /city/chennai
  name: string;           // Display name → "Chennai"
  state: string;          // → "Tamil Nadu"
  phone: string;          // City-specific phone number
  whatsapp: string;       // WhatsApp number (no + or spaces)
  email: string;
  areas: string[];        // Popular areas shown in hero & contact
  heroTagline: string;    // Small badge text in hero
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
}

const cities: CityData[] = [
  {
    slug: "bengaluru",
    name: "Bengaluru",
    state: "Karnataka",
    phone: "+91 87227 77367",
    whatsapp: "918722777367",
    email: "bengaluru@fiixup.in",
    areas: ["Koramangala", "Whitefield", "Indiranagar", "HSR Layout", "Marathahalli"],
    heroTagline: "Serving Bengaluru",
    metaTitle: "24/7 Doorstep Car & Bike Repair in Bengaluru | Fiixup",
    metaDescription: "Professional car and bike repair at your doorstep in Bengaluru. Certified technicians, honest pricing, 24/7 emergency service across Koramangala, Whitefield, Indiranagar & more.",
    metaKeywords: "car service Bengaluru, bike repair Bengaluru, doorstep mechanic Bengaluru, 24/7 auto repair Bengaluru",
  },
  {
    slug: "chennai",
    name: "Chennai",
    state: "Tamil Nadu",
    phone: "+91 98400 00000",
    whatsapp: "919840000000",
    email: "chennai@fiixup.in",
    areas: ["Anna Nagar", "T. Nagar", "Velachery", "OMR", "Adyar"],
    heroTagline: "Serving Chennai",
    metaTitle: "24/7 Doorstep Car & Bike Repair in Chennai | Fiixup",
    metaDescription: "Professional car and bike repair at your doorstep in Chennai. Certified technicians, honest pricing, 24/7 emergency service across Anna Nagar, T. Nagar, Velachery & more.",
    metaKeywords: "car service Chennai, bike repair Chennai, doorstep mechanic Chennai, 24/7 auto repair Chennai",
  },
  {
    slug: "hyderabad",
    name: "Hyderabad",
    state: "Telangana",
    phone: "+91 90000 00000",
    whatsapp: "919000000000",
    email: "hyderabad@fiixup.in",
    areas: ["Banjara Hills", "Hitech City", "Gachibowli", "Madhapur", "Kondapur"],
    heroTagline: "Serving Hyderabad",
    metaTitle: "24/7 Doorstep Car & Bike Repair in Hyderabad | Fiixup",
    metaDescription: "Professional car and bike repair at your doorstep in Hyderabad. Certified technicians, honest pricing, 24/7 emergency service across Banjara Hills, Hitech City & more.",
    metaKeywords: "car service Hyderabad, bike repair Hyderabad, doorstep mechanic Hyderabad, 24/7 auto repair Hyderabad",
  },
  {
    slug: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    phone: "+91 91000 00000",
    whatsapp: "919100000000",
    email: "mumbai@fiixup.in",
    areas: ["Andheri", "Bandra", "Powai", "Thane", "Navi Mumbai"],
    heroTagline: "Serving Mumbai",
    metaTitle: "24/7 Doorstep Car & Bike Repair in Mumbai | Fiixup",
    metaDescription: "Professional car and bike repair at your doorstep in Mumbai. Certified technicians, honest pricing, 24/7 emergency service across Andheri, Bandra, Powai & more.",
    metaKeywords: "car service Mumbai, bike repair Mumbai, doorstep mechanic Mumbai, 24/7 auto repair Mumbai",
  },
];

export default cities;

// Helper to get city by slug
export function getCityBySlug(slug: string): CityData | undefined {
  return cities.find((c) => c.slug === slug.toLowerCase());
}
