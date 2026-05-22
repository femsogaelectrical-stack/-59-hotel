import { Room, PoolPackage, Review } from "./types";

export const ROOMS: Room[] = [
  {
    id: "classic-deluxe",
    name: "Classic Deluxe",
    description: "Our signature blend of modern comfort and pristine styling. Large windows fill the high-exposure layout with natural light, perfect for couples or solo travelers.",
    priceNgn: 35000,
    image: "/src/assets/images/deluxe_room_1779405227914.png",
    size: "32 m²",
    bedType: "1 Queen Bed",
    maxGuests: 2,
    amenities: [
      "24/7 Power Backup",
      "Individually Controlled AC",
      "High-Speed Wi-Fi",
      "Premium Linen & Toiletries",
      "Flat-screen TV with DSTV",
      "Complimentary Water",
      "Daily Housekeeping",
      "Secure Gated Premises"
    ]
  },
  {
    id: "executive-suite",
    name: "Executive Suite",
    description: "Thoughtfully configured with extra lounge area, a dedicated modern workspace desk, and premium amenities. Sleek lines and deep comfortable furnishings offer ultimate privacy.",
    priceNgn: 55000,
    image: "/src/assets/images/executive_suite_1779405245125.png",
    size: "48 m²",
    bedType: "1 King Bed",
    maxGuests: 2,
    amenities: [
      "Dedicated Workstation",
      "Separate Living Lounge Area",
      "24/7 Power Backup",
      "Strong High-Speed Wi-Fi",
      "Mini Fridge & Tea Station",
      "En-suite Modern Bathroom",
      "Air Conditioning",
      "In-room Dining Services",
      "Secure Parking Space"
    ]
  },
  {
    id: "royal-penthouse",
    name: "Royal Penthouse",
    description: "The crown jewel of 59 Hotel. Experience panoramic views, massive living spaces, elite structural finishes, and absolute refined comfort designed for distinguished guests.",
    priceNgn: 95000,
    image: "/src/assets/images/hotel_exterior_1779405194561.png", // Using the gorgeous hotel exterior image or a premium placeholder
    size: "75 m²",
    bedType: "1 Premium Royal Bed",
    maxGuests: 4,
    amenities: [
      "Unrivaled Panoramic View",
      "Spacious Dining & Lounge Area",
      "24/7 Dedicated Power & AC",
      "Ultra High-Speed Wi-Fi",
      "Smart TV with Netflix Integration",
      "Executive Beverage Bar",
      "Priority Room Service",
      "Luxury Jacuzzi Bath Setup",
      "Complimentary Poolside Cabana Booking"
    ]
  }
];

export const POOL_PACKAGES: PoolPackage[] = [
  {
    id: "day-pass",
    name: "Daytime Splash Pass",
    description: "Standard pool and sun deck lounge bed access. Perfect for a refreshing dip, peaceful weekend reading, or poolside working.",
    priceNgn: 5000,
    includes: [
      "Full Pool Access",
      "Sleek Poolside Lounger (subject to availability)",
      "Premium Towel Service",
      "High-Speed Outdoor Wi-Fi",
      "Access to poolside order menu"
    ],
    duration: "Day Access (10 AM - 6 PM)",
    tag: "Aesthetic Day Stay"
  },
  {
    id: "premium-cabana",
    name: "Weekend Premium Cabana",
    description: "Guaranteed shaded double cabana lounge for couples or friends, with extra items to complete a relaxed tropical feel.",
    priceNgn: 25000,
    includes: [
      "Guaranteed Premium Cabana for up to 4 Guests",
      "Chilled Seasonal Fruit Platter",
      "2 Luxury Signature Mocktails (or drinks of choice)",
      "Priority Towel & Pool Amenities",
      "Dedicated server to take food & drink orders",
      "10% discount on additional grill items"
    ],
    duration: "Full Day (10 AM - 8 PM)",
    tag: "Most Popular"
  },
  {
    id: "private-soirée",
    name: "Poolside Private Soirée",
    description: "Exclusive evening block booking of the luxury pool area for dynamic private celebrations, birthdays, or stylish cocktail dinners.",
    priceNgn: 150000,
    includes: [
      "Exclusive Pool & Deck access (rest of hotel closed to pool access)",
      "Premium sound system & custom lighting configuration",
      "Welcome platter of grilled hot items (wings, peppered meat)",
      "Dedicated team of waiters and safety life guardian",
      "Custom layout coordination (high-top tables, bar setup)",
      "Full security surveillance"
    ],
    duration: "6 Hours Exclusive (after 6 PM)",
    tag: "Exclusive Booking"
  }
];

export const REVIEWS: Review[] = [
  {
    id: "review-1",
    author: "Babajide S.",
    rating: 5,
    comment: "The poolside lounge is a hidden gem in Remo! Spent a Saturday there basking in the high-exposure sunlight. The grilled tilapia alone was worth the visit.",
    date: "2026-04-12",
    type: "Poolside Day Guest"
  },
  {
    id: "review-2",
    author: "Grace A.",
    rating: 4,
    comment: "Exceptional power backup! As a remote worker, I was worried about internet and electricity, but the Wi-Fi was fast and the AC kept the room freezing cold despite the heat outside. Will stay again.",
    date: "2026-05-03",
    type: "Classic Deluxe Guest"
  },
  {
    id: "review-3",
    author: "Alhaji Kolawole",
    rating: 4,
    comment: "A highly secure and tidy environment off the busy roads. Security guards are polite and the premium executive suite feels very upscale. Very premium location.",
    date: "2026-05-18",
    type: "Executive Suite Guest"
  },
  {
    id: "review-4",
    author: "Chimezie N.",
    rating: 5,
    comment: "Beautiful architecture, minimalist vibe, and lovely poolside hospitality. The host checked on us multiple times during our cabana stay. This is officially my Ode-Remo spot.",
    date: "2026-05-20",
    type: "Weekend Cabana Guest"
  }
];
