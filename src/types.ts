export interface Room {
  id: string;
  name: string;
  description: string;
  priceNgn: number;
  image: string;
  size: string;
  bedType: string;
  maxGuests: number;
  amenities: string[];
}

export interface PoolPackage {
  id: string;
  name: string;
  description: string;
  priceNgn: number;
  includes: string[];
  duration: string;
  tag?: string;
}

export interface Booking {
  id: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  roomType: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  guestsCount: number;
  totalPriceNgn: number;
  bookingDate: string;
}

export interface PoolReservation {
  id: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  packageName: string;
  packagePriceNgn: number;
  date: string;
  guestsCount: number;
  totalPriceNgn: number;
  bookingDate: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  type: string; // e.g. "Verified Stay", "Poolside Visit"
}
