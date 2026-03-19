// src/app/data/coverageCities.ts
// Lightweight city list used only by the CityCoverage component.
// To add a new city card, just add an entry here.
// For full city data (FAQs, phone, SEO meta etc.) → use cities.ts

const coverageCities = [
  {
    name:      'Bengaluru',
    slug:      'bengaluru',
    areas:     'Koramangala · Whitefield · Indiranagar',
    highlight: 'Pothole & monsoon damage specialists',
  },
  {
    name:      'Chennai',
    slug:      'chennai',
    areas:     'Anna Nagar · T. Nagar · OMR',
    highlight: 'Coastal corrosion & AC experts',
  },
  {
    name:      'Hyderabad',
    slug:      'hyderabad',
    areas:     'Hitech City · Gachibowli · Banjara Hills',
    highlight: 'Summer heat & ORR breakdown service',
  },
  {
    name:      'Mumbai',
    slug:      'mumbai',
    areas:     'Andheri · Bandra · Powai · Thane',
    highlight: 'Monsoon waterlogging rescue 24/7',
  },
];

export default coverageCities;
