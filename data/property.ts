// Content sourced from the reference listing's publicly visible text (title, description,
// reviews, amenities, host info). Photo assets are original/stock placeholders — the
// reference site's actual photo files are intentionally NOT reused here.

export const photos = [
  { id: "living-1", room: "Living room 1", detail: "Sofa · Air conditioning · Ceiling fan · TV", src: "https://picsum.photos/seed/goa-living-1/1600/1067" },
  { id: "living-2", room: "Living room 2", detail: "Dining table for 2", src: "https://picsum.photos/seed/goa-living-2/1600/1067" },
  { id: "kitchen", room: "Full kitchen", detail: "Refrigerator · Stove · Cookware", src: "https://picsum.photos/seed/goa-kitchen/1600/1067" },
  { id: "bedroom", room: "Bedroom", detail: "1 double bed", src: "https://picsum.photos/seed/goa-bedroom/1600/1067" },
  { id: "bathroom", room: "Full bathroom", detail: "Jacuzzi tub · Shower", src: "https://picsum.photos/seed/goa-bathroom/1600/1067" },
  { id: "gym", room: "Gym", detail: "Shared building gym", src: "https://picsum.photos/seed/goa-gym/1600/1067" },
  { id: "exterior", room: "Exterior", detail: "Building facade", src: "https://picsum.photos/seed/goa-exterior/1600/1067" },
  { id: "pool", room: "Pool", detail: "Shared rooftop pool", src: "https://picsum.photos/seed/goa-pool/1600/1067" },
  { id: "extra-1", room: "Additional photos", detail: "Living room", src: "https://picsum.photos/seed/goa-extra-1/1600/1067" },
];

export const listing = {
  title: "Romantic Jacuzzi 1BHK Candolim | Mirashya UG10",
  propertyType: "Entire serviced apartment in Candolim, India",
  guests: 3,
  bedrooms: 1,
  beds: 1,
  bathrooms: 1,
  price: 28499,
  currency: "₹",
  nights: 5,
  rating: 4.95,
  reviewCount: 19,
  guestFavourite: true,
  categoryBreakdown: {
    cleanliness: 5.0,
    accuracy: 5.0,
    checkIn: 5.0,
    communication: 5.0,
    location: 4.8,
    value: 4.8,
  },
  reviewTags: [
    { label: "Comfort", count: 6 },
    { label: "Accuracy", count: 5 },
    { label: "Hot tub", count: 5 },
    { label: "Condition", count: 4 },
    { label: "Hospitality", count: 8 },
    { label: "Cleanliness", count: 4 },
  ],
  description:
    "Plan Your Relaxing Holiday at Amor De Goa by Mirashya Homes! Stay in this cozy 1BHK in the heart of Candolim, featuring a private jacuzzi for the perfect unwind. Enjoy high-speed WiFi, Smart TV, pet-friendly comfort, and stylish interiors. Just minutes from Candolim Beach, popular cafes, restaurants, and nightlife, it's ideal for couples seeking romance, relaxation, and a touch of luxury in North Goa.",
  highlights: [
    { title: "Outdoor entertainment", body: "The pool and alfresco dining are great for summer trips.", icon: "trees" },
    { title: "Designed for staying cool", body: "Beat the heat with the A/C and ceiling fan.", icon: "fan" },
    { title: "Self check-in", body: "You can check in with the building staff.", icon: "key" },
  ],
  sleeping: [
    { room: "Bedroom", detail: "1 double bed", photo: photos[3].src },
    { room: "Living room", detail: "1 sofa", photo: photos[0].src },
  ],
  amenities: [
    { name: "Kitchen", available: true, icon: "utensils" },
    { name: "Wifi", available: true, icon: "wifi" },
    { name: "Dedicated workspace", available: true, icon: "briefcase" },
    { name: "Free parking on premises", available: true, icon: "car" },
    { name: "Pool", available: true, icon: "waves" },
    { name: "Hot tub", available: true, icon: "bath" },
    { name: "Pets allowed", available: true, icon: "paw-print" },
    { name: "Exterior security cameras on property", available: true, icon: "camera" },
    { name: "Carbon monoxide alarm", available: false, note: "not reported", icon: "shield-off" },
    { name: "Smoke alarm", available: false, note: "not reported", icon: "shield-off" },
  ],
  amenitiesTotal: 50,
  cancellationPolicy:
    "Free cancellation before 17 October. Cancel before check-in on 18 October for a partial refund.",
  houseRules: ["Check-in after 2:00 pm", "Checkout before 11:00 am", "3 guests maximum"],
  safety: ["Carbon monoxide alarm not reported", "Smoke alarm not reported", "Exterior security cameras on property"],
  location: {
    area: "Candolim, Goa, India",
    highlight:
      "Located in the heart of Candolim, Amor de Goa offers a peaceful stay with easy access to beaches, cafes, and popular attractions.",
  },
};

export const host = {
  name: "Mirashya Homes",
  years: 2,
  totalReviews: 1463,
  rating: 4.68,
  responseRate: "100%",
  responseTime: "Responds within an hour",
  bornDecade: "80s",
  school: "NICMAR GOA",
  coHosts: ["Sharath", "Aman Dev Pahwa", "Maria Karen Priyanka", "Simran", "Pallavi", "Sanyukta", "Shruti", "Amisha"],
};

export const reviews = [
  { author: "Amit", tenure: "2 months on Airbnb", rating: 5, timeAgo: "1 week ago", text: "Very helpful and responsive team. Safe and peaceful stay. loved everything about the property." },
  { author: "Aheesh", tenure: "3 years on Airbnb", rating: 5, timeAgo: "2 weeks ago", text: "We had a wonderful stay. The apartment was clean, comfortable, and exactly as shown in the photos. The host was very responsive and helpful throughout our stay. We would definitely recommend this place and would love to stay here again." },
  { author: "Samiksha", tenure: "8 months on Airbnb", rating: 5, timeAgo: "May 2026", text: "the host nitish was really great help" },
  { author: "Vedant", tenure: "4 years on Airbnb", rating: 5, timeAgo: "May 2026", text: "We had an amazing stay at this property in Goa! The entire home was spotless and exceptionally well-maintained, making us feel comfortable from the moment we arrived. The cleanliness standards were truly impressive, with every corner of the house looking fresh and pristine. The highlight of our stay was definitely the jacuzzi." },
  { author: "Vaibhav S", tenure: "3 years on Airbnb", rating: 5, timeAgo: "May 2026", text: "Great great experience living out there, can't expect more, will always look for it in the future and will recommend my friends too." },
  { author: "Mohd", tenure: "5 years on Airbnb", rating: 4, timeAgo: "May 2026", text: "Great place. Exactly as described in the listing." },
];

export type Review = (typeof reviews)[number];

export const nearby = [
  { title: "Beautiful Studio with a view to die for", price: 23600, rating: 4.91, src: "https://picsum.photos/seed/goa-nearby-1/800/600" },
  { title: "NAQAB - 1bhk with private pool", price: 42218, rating: 4.95, src: "https://picsum.photos/seed/goa-nearby-2/800/600" },
  { title: "Greentique Luxury Flat with plunge pool, Calangute", price: 44506, rating: 4.94, src: "https://picsum.photos/seed/goa-nearby-3/800/600" },
];
