import { useState, useEffect, FormEvent } from "react";
import { ROOMS, POOL_PACKAGES } from "./data";
import { Room, PoolPackage, Booking, PoolReservation } from "./types";
import BookingWizard from "./components/BookingWizard";
import ReviewSystem from "./components/ReviewSystem";
import {
  MapPin, Sparkles, Menu, X, ChevronRight, Wifi, Zap, Shield, Clock, Phone,
  Star, Check, Hotel, ArrowDown, Award, Calendar, CalendarDays, ClipboardCheck, Dumbbell, ShieldCheck, Mail, CheckCircle, ExternalLink
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  // Booking Drawer Dialog
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingMode, setBookingMode] = useState<"room" | "pool">("room");
  const [selectedItemRoomId, setSelectedItemRoomId] = useState<string | undefined>(undefined);
  const [selectedItemPackageId, setSelectedItemPackageId] = useState<string | undefined>(undefined);

  // My Stored Stays list (stored in localStorage)
  const [savedRoomBookings, setSavedRoomBookings] = useState<Booking[]>([]);
  const [savedPoolBookings, setSavedPoolBookings] = useState<PoolReservation[]>([]);
  const [isStaysOpen, setIsStaysOpen] = useState(false);

  // General Average Rating Recalculator from reviews
  const [computedRating, setComputedRating] = useState(4.2);
  const [computedCount, setComputedCount] = useState(4);

  // Quick Hero Bar Reservation State
  const [heroCheckIn, setHeroCheckIn] = useState(() => {
    const d = new Date();
    return d.toISOString().split("T")[0];
  });
  const [heroCheckOut, setHeroCheckOut] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0];
  });
  const [heroRoomType, setHeroRoomType] = useState(ROOMS[0].id);

  // Load bookings list
  const loadSavedBookings = () => {
    const rms = localStorage.getItem("59hotel_room_bookings");
    const pls = localStorage.getItem("59hotel_pool_bookings");
    setSavedRoomBookings(rms ? JSON.parse(rms) : []);
    setSavedPoolBookings(pls ? JSON.parse(pls) : []);
  };

  useEffect(() => {
    loadSavedBookings();
    
    // Smooth scroll configuration
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  const handleOpenBooking = (mode: "room" | "pool", roomId?: string, packageId?: string) => {
    setBookingMode(mode);
    setSelectedItemRoomId(roomId);
    setSelectedItemPackageId(packageId);
    setIsBookingOpen(true);
  };

  const handleQuickSubmit = (e: FormEvent) => {
    e.preventDefault();
    setBookingMode("room");
    setSelectedItemRoomId(heroRoomType);
    setIsBookingOpen(true);
  };

  const handleCancelReservation = (type: "room" | "pool", bookingId: string) => {
    if (confirm("Are you sure you want to cancel this reservation?")) {
      if (type === "room") {
        const stored = JSON.parse(localStorage.getItem("59hotel_room_bookings") || "[]") as Booking[];
        const filtered = stored.filter(b => b.id !== bookingId);
        localStorage.setItem("59hotel_room_bookings", JSON.stringify(filtered));
      } else {
        const stored = JSON.parse(localStorage.getItem("59hotel_pool_bookings") || "[]") as PoolReservation[];
        const filtered = stored.filter(b => b.id !== bookingId);
        localStorage.setItem("59hotel_pool_bookings", JSON.stringify(filtered));
      }
      loadSavedBookings();
    }
  };

  const handleRatingChange = (newAvg: number, count: number) => {
    setComputedRating(newAvg);
    setComputedCount(count);
  };

  const formatPrice = (p: number) => {
    return "₦" + p.toLocaleString();
  };

  return (
    <div className="min-h-screen bg-[#faf9f5] text-stone-900 font-sans antialiased selection:bg-stone-900 selection:text-white">
      
      {/* Editorial Header Banner with custom fine top rule */}
      <div className="bg-[#f3f2eb] border-b border-stone-200 py-3 px-4 text-center text-xs text-stone-700 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 tracking-wide">
        <div className="flex items-center gap-1.5 justify-center">
          <span className="flex items-center gap-1 bg-stone-900 text-white rounded-none px-2 py-0.5 text-[9px] font-mono font-bold leading-none uppercase tracking-wider">
            ★ {computedRating}
          </span>
          <span className="font-serif italic text-stone-900 font-medium">
            Ogun State’s Premium Luxury Hideaway
          </span>
        </div>
        <span className="hidden sm:inline text-stone-350">|</span>
        <span className="text-[11px] font-sans tracking-tight text-stone-600">
          Based on {computedCount} authentic stayer reviews • 24/7 continuous redundant power array.
        </span>
        <button
          onClick={() => setIsStaysOpen(true)}
          className="underline hover:text-stone-950 font-semibold cursor-pointer text-[10px] uppercase tracking-wider ml-2 sm:ml-4 inline"
        >
          My Stays Check →
        </button>
      </div>

      {/* Main Sticky Header - Editorial double banner layout */}
      <header className="sticky top-0 z-40 bg-[#faf9f5]/90 backdrop-blur-md border-b-2 border-double border-stone-900">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-24 flex items-center justify-between">
          
          {/* Brand Logo Layout with Print Editorial look */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-stone-900 rounded-none flex items-center justify-center text-white">
              <span className="font-serif text-xl font-bold tracking-tight">59</span>
            </div>
            <div className="h-10 w-[1px] bg-stone-300 hidden sm:block" />
            <div>
              <h1 className="text-lg font-serif font-black tracking-[0.08em] text-stone-900 leading-none">59 HOTEL</h1>
              <p className="text-[9px] text-stone-500 font-mono tracking-[0.2em] uppercase mt-1">Ode-Remo • Luxury Oasis</p>
            </div>
          </div>

          {/* Nav Links - High letter spacing, fine uppercase font-sans */}
          <nav className="hidden lg:flex items-center gap-8 text-[11px] font-medium uppercase tracking-[0.16em] text-stone-500">
            <a href="#hero" className="hover:text-stone-900 hover:underline underline-offset-4 transition-all">Home</a>
            <a href="#pool-lounge" className="hover:text-stone-900 hover:underline underline-offset-4 transition-all">Pool Lounge</a>
            <a href="#accommodations" className="hover:text-stone-900 hover:underline underline-offset-4 transition-all">Suites</a>
            <a href="#about" className="hover:text-stone-900 hover:underline underline-offset-4 transition-all">About</a>
            <a href="#testify" className="hover:text-stone-900 hover:underline underline-offset-4 transition-all">Reviews</a>
            <a href="#location" className="hover:text-stone-900 hover:underline underline-offset-4 transition-all">Location</a>
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-3">
            <button
              id="my-trips-btn"
              onClick={() => {
                loadSavedBookings();
                setIsStaysOpen(true);
              }}
              className="px-4 py-2 border border-stone-300 hover:border-stone-900 text-xs font-semibold rounded-none text-stone-800 transition-colors flex items-center gap-2 bg-white/50 hover:bg-white"
            >
              <ClipboardCheck className="w-4 h-4 text-stone-600" />
              <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-wider">My trips</span>
              {savedRoomBookings.length + savedPoolBookings.length > 0 && (
                <span className="bg-stone-900 text-white w-4.5 h-4.5 text-[9px] inline-flex items-center justify-center font-bold font-mono">
                  {savedRoomBookings.length + savedPoolBookings.length}
                </span>
              )}
            </button>

            <button
              onClick={() => handleOpenBooking("room")}
              className="px-5 py-2.5 bg-stone-900 text-white text-[11px] font-semibold rounded-none tracking-[0.12em] uppercase hover:bg-stone-800 transition-colors"
            >
              Book Stay
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="relative pt-8 pb-16 md:py-24 bg-[#faf9f5] overflow-hidden border-b border-stone-200">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Editorial Label Badge */}
          <div className="flex items-center gap-2 text-stone-500 text-[10px] font-mono uppercase tracking-[0.25em] max-w-max mb-8">
            <Sparkles className="w-3.5 h-3.5 text-stone-500" />
            <span>High-Exposure Editorial Spotlight</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Left Content */}
            <div className="lg:col-span-6 space-y-8">
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-stone-900 tracking-tight leading-[1.1]">
                Experience Comfort, <br />
                <span className="font-serif italic font-light text-stone-700">Refined at 59.</span>
              </h2>
              
              <div className="relative pl-6 border-l-2 border-stone-300">
                <p className="text-base text-stone-600 font-light leading-relaxed max-w-lg">
                  An elegant hospitality retreat on Alhaji Asenuga Street, Ode-Remo, Ogun State. 
                  Enjoy fully climate-controlled boutique chambers, a beautiful open poolside garden, 
                  continuous 24/7 backup generators, and deep editorial-grade hospitality designed for select guests.
                </p>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  onClick={() => handleOpenBooking("room")}
                  className="px-6 py-4 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold uppercase tracking-[0.15em] rounded-none transition-all shadow-none flex items-center justify-center gap-2"
                >
                  Book Your Resort Stay
                </button>
                <a
                  href="#accommodations"
                  className="px-6 py-4 bg-white hover:bg-stone-50 text-stone-800 hover:text-stone-950 text-xs font-bold uppercase tracking-[0.15em] rounded-none transition-all border border-stone-300 text-center"
                >
                  Explore Rooms & Suites
                </a>
              </div>

              {/* Visual trust pillars */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-stone-200 text-center md:text-left">
                <div className="space-y-1">
                  <div className="text-2xl font-serif font-black text-stone-900">24/7</div>
                  <div className="text-[10px] text-stone-400 font-mono uppercase tracking-widest leading-none">Power backup</div>
                </div>
                <div className="space-y-1 pl-0 md:pl-4 md:border-l border-stone-200">
                  <div className="text-2xl font-serif font-semibold text-stone-900">★ 4.2</div>
                  <div className="text-[10px] text-stone-400 font-mono uppercase tracking-widest leading-none">Guest Score</div>
                </div>
                <div className="space-y-1 pl-0 md:pl-4 md:border-l border-stone-200">
                  <div className="text-2xl font-serif font-semibold text-stone-900">Secure</div>
                  <div className="text-[10px] text-stone-400 font-mono uppercase tracking-widest leading-none">Gated Grounds</div>
                </div>
              </div>
            </div>

            {/* Hero Right Media Showcase */}
            <div className="lg:col-span-6 relative">
              <div className="relative overflow-hidden rounded-none shadow-md aspect-16/11 bg-stone-100 border border-stone-200 p-2 bg-white">
                <img
                  src="/src/assets/images/hotel_exterior_1779405194561.png"
                  alt="Premium Luxury 59 Hotel Ode Remo Exterior"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform duration-700 transition-all opacity-95 hover:opacity-100"
                />
                
                {/* Floating location label on image */}
                <div className="absolute bottom-6 left-6 right-6 bg-white p-4 rounded-none border border-stone-300 flex items-center justify-between shadow-xs">
                  <div className="flex items-center gap-3 text-stone-800">
                    <MapPin className="w-4 h-4 text-stone-850" />
                    <div>
                      <p className="text-xs font-bold uppercase font-mono tracking-widest">Alhaji Asenuga Street</p>
                      <p className="text-[10px] text-stone-400">Ode-Remo, Ogun State, Nigeria</p>
                    </div>
                  </div>
                  <div className="text-[9px] font-mono bg-stone-100 text-stone-700 px-2 py-1 rounded-none border border-stone-200 font-bold uppercase tracking-wider">
                    Easy Detour
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Instant Search Bar Booking Calculator Widget */}
          <div className="mt-16 max-w-4xl mx-auto">
            <div className="bg-white border-2 border-stone-905 rounded-none p-6 shadow-sm relative z-10">
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-stone-400 block mb-4 border-b border-stone-100 pb-2">
                Quick Rates Estimator & Booking Inquiry
              </span>
              <form onSubmit={handleQuickSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.12em] text-stone-500 mb-2 flex items-center gap-1">
                    <CalendarDays className="w-3.5 h-3.5 text-stone-400" /> Check-In Date
                  </label>
                  <input
                    type="date"
                    value={heroCheckIn}
                    min={new Date().toISOString().split("T")[0]}
                    onChange={(e) => setHeroCheckIn(e.target.value)}
                    required
                    className="w-full text-xs px-3.5 py-3 border border-stone-200 bg-stone-50/50 rounded-none text-stone-700 focus:outline-none focus:border-stone-800"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.12em] text-stone-500 mb-2 flex items-center gap-1">
                    <CalendarDays className="w-3.5 h-3.5 text-stone-400" /> Check-Out Date
                  </label>
                  <input
                    type="date"
                    value={heroCheckOut}
                    min={heroCheckIn}
                    onChange={(e) => setHeroCheckOut(e.target.value)}
                    required
                    className="w-full text-xs px-3.5 py-3 border border-stone-200 bg-stone-50/50 rounded-none text-stone-700 focus:outline-none focus:border-stone-800"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.12em] text-stone-500 mb-2 flex items-center gap-1">
                    🏩 Suite Type
                  </label>
                  <select
                    value={heroRoomType}
                    onChange={(e) => setHeroRoomType(e.target.value)}
                    className="w-full text-xs px-3 py-3 border border-stone-200 bg-white rounded-none text-stone-700 focus:outline-none focus:border-stone-800"
                  >
                    {ROOMS.map((room) => (
                      <option key={room.id} value={room.id}>
                        {room.name}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-stone-900 hover:bg-stone-805 text-white text-[11px] font-bold uppercase tracking-[0.18em] rounded-none cursor-pointer duration-300 transition-colors"
                >
                  Estimate Stay
                </button>
              </form>
            </div>
          </div>

        </div>
      </section>

      {/* The Pool & Lounge Experience (New Feature Section) */}
      <section id="pool-lounge" className="py-20 md:py-28 bg-[#faf9f5] border-y border-stone-200">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-stone-400">
              Exclusive Sanctuary
            </span>
            <h3 className="text-3xl sm:text-4xl font-serif text-stone-900 tracking-tight">
              The Pool & Lounge Experience
            </h3>
            <div className="w-16 h-[1px] bg-stone-300 mx-auto my-3" />
            <p className="text-xs text-stone-500 font-light leading-relaxed">
              Linger in golden hours. Our sparkling open pool is Remo's primary lounge reservation space—crafted for morning meditation laps, crisp afternoon sun tanning, and elite private gatherings.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visuals left column */}
            <div className="lg:col-span-7 space-y-4">
              <div className="relative group overflow-hidden rounded-none border border-stone-200 p-2 bg-white shadow-xs">
                <div className="relative aspect-16/10 overflow-hidden">
                  <img
                    src="/src/assets/images/pool_lounge_1779405211822.png"
                    alt="59 Hotel Swimming Pool Deck & Lounge Cabana"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transform duration-700 transition-all opacity-95 group-hover:opacity-100 group-hover:scale-101"
                  />
                  
                  {/* Image details overlay */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/80 to-transparent p-6 flex flex-col justify-end">
                    <span className="text-[9px] uppercase font-mono bg-stone-900 border border-stone-880/40 px-2 py-0.5 max-w-max text-white tracking-widest leading-none mb-2">Spotlight Space</span>
                    <h4 className="text-lg font-serif font-medium text-white">Crystal-Clear Oasis Deck</h4>
                    <p className="text-[11px] text-stone-300 leading-normal font-light">Surrounded by customized shaded loungers, poolside cocktails menu, and tranquil atmospheres.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right column: packages index */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-stone-400">Reservations</span>
                <h4 className="text-2xl font-serif text-stone-900">Custom Poolside Reservations</h4>
                <p className="text-xs text-stone-500 font-light leading-relaxed">
                  Tailor your day of leisure. Secure premium shaded lounge seats, weekend cabanas, or complete private soirée packages directly online.
                </p>
              </div>

              {/* Pool Packages visual cards - Editorial line index style */}
              <div className="space-y-1 divide-y divide-stone-200 border-y border-stone-200">
                {POOL_PACKAGES.map((pkg) => (
                  <div
                    key={pkg.id}
                    onClick={() => handleOpenBooking("pool", undefined, pkg.id)}
                    className="py-4 hover:bg-[#fcfbf9] text-left cursor-pointer duration-300 transition-all flex items-center justify-between group"
                  >
                    <div className="space-y-1 max-w-[70%]">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-serif font-bold text-stone-900 group-hover:underline">{pkg.name}</span>
                        {pkg.tag && (
                          <span className="text-[8px] border border-stone-300 text-stone-600 px-1.5 py-0.2 rounded-none font-mono uppercase">
                            {pkg.tag}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-stone-500 line-clamp-1 font-light">{pkg.description}</p>
                      <p className="text-[10px] text-stone-450 font-mono italic">Schedule: {pkg.duration}</p>
                    </div>

                    <div className="text-right space-y-1.5">
                      <span className="text-xs font-mono font-bold text-stone-900 bg-[#f3f2eb] px-2 py-1 border border-stone-200 text-right">
                        {formatPrice(pkg.priceNgn)}
                      </span>
                      <p className="text-[9px] text-stone-400 underline font-mono tracking-wider uppercase block group-hover:text-stone-900">Reserve spot</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  onClick={() => handleOpenBooking("pool")}
                  className="w-full py-4 bg-stone-900 hover:bg-stone-800 text-white rounded-none text-xs font-bold uppercase tracking-[0.16em] transition-colors flex items-center justify-center gap-2"
                >
                  Book Poolside Lounge Now <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Accommodations & Services Section */}
      <section id="accommodations" className="py-20 md:py-28 bg-[#faf9f5]">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-stone-400">
              Refined Living
            </span>
            <h3 className="text-3xl sm:text-4xl font-serif text-stone-900 tracking-tight">
              Sophisticated Living Spaces
            </h3>
            <div className="w-16 h-[1px] bg-stone-300 mx-auto my-3" />
            <p className="text-xs text-stone-500 font-light leading-relaxed">
              Designed with strict editorial aesthetic parameters: expansive windows, clean lines, and custom modern timber finishes. Supported by fully redundant air-conditioning and digital network connectivity.
            </p>
          </div>

          {/* Grid of room types - Editorial picture frame style */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ROOMS.map((room) => (
              <div
                key={room.id}
                className="group bg-white border border-stone-200 rounded-none overflow-hidden flex flex-col justify-between hover:border-stone-400 transition-all duration-350 p-3"
              >
                <div>
                  {/* Thumbnail Image */}
                  <div className="relative aspect-[4/3] bg-stone-100 overflow-hidden border border-stone-100">
                    <img
                      src={room.image}
                      alt={room.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transform duration-700 transition-all scale-100 group-hover:scale-103"
                    />
                    
                    {/* Living dimensions label */}
                    <div className="absolute top-4 left-4 bg-stone-900 text-white px-2.5 py-0.5 text-[9px] font-mono uppercase tracking-widest font-semibold">
                      {room.size}
                    </div>

                    <div className="absolute top-4 right-4 bg-white text-stone-800 px-2.5 py-0.5 text-[9px] font-mono uppercase tracking-widest font-semibold border border-stone-200">
                      {room.bedType}
                    </div>
                  </div>

                  {/* Room Details content */}
                  <div className="p-3 pt-6 space-y-5">
                    <div className="space-y-2">
                      <div className="flex justify-between items-baseline">
                        <h4 className="text-lg font-serif font-bold text-stone-900">{room.name}</h4>
                        <span className="text-sm font-mono font-bold text-stone-800">
                          {formatPrice(room.priceNgn)} <span className="text-[9px] text-stone-400 font-light lowercase">/ night</span>
                        </span>
                      </div>
                      <p className="text-xs text-stone-500 font-light leading-relaxed">{room.description}</p>
                    </div>

                    {/* Room Core Amenities Bullets */}
                    <div className="space-y-3 pt-4 border-t border-stone-100">
                      <span className="text-[9px] font-mono font-semibold text-stone-400 uppercase tracking-[0.15em] block">
                        Included Benefits
                      </span>
                      
                      <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 text-[11px] text-stone-600 font-light">
                        {room.amenities.slice(0, 6).map((am, idx) => (
                          <div key={idx} className="flex items-center gap-1.5">
                            <Check className="w-3.5 h-3.5 text-stone-800 flex-shrink-0" />
                            <span className="truncate">{am}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Secure button stay triggers */}
                <div className="p-3 pt-6 mt-auto">
                  <button
                    onClick={() => handleOpenBooking("room", room.id)}
                    className="w-full py-3 bg-stone-50 hover:bg-stone-900 border border-stone-200 text-stone-850 hover:text-white rounded-none text-[11px] font-bold uppercase tracking-[0.14em] duration-300 transition-all text-center block cursor-pointer"
                  >
                    View Rates & Book Unit
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 md:py-28 bg-[#f5f4ef] border-y border-stone-200">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* About Narrative left */}
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-3">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-stone-500 block">
                  The Sanctuary
                </span>
                <h3 className="text-3xl md:text-4xl font-serif text-stone-900 tracking-tight leading-tight">
                  A Tranquil Oasis in <br />
                  <span className="italic font-light">Ogun State, Nigeria</span>
                </h3>
              </div>
              
              <p className="text-xs text-stone-600 font-light leading-relaxed">
                As a highly recommended, <strong>4.2-star rated boutique lodging destination</strong>, 59 Hotel represents an elegant, clean hideaway on Alhaji Asenuga Street, Ode-Remo. We are ideally configured for discerning expressway travelers, corporate guests, and families looking for a weekend of peaceful poolside reflection.
              </p>

              <p className="text-xs text-stone-600 font-light leading-relaxed">
                Our compound features advanced safety gates, polite round-the-clock guards, and a multi-tiered redundancy grid backup system that ensures continuous 24/7 air-conditioning and digital network uptime. We prioritize meticulous hospitality details to ensure your absolute comfort.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="p-5 bg-white rounded-none border border-stone-200 flex items-start gap-4">
                  <div className="p-2 bg-stone-100 rounded-none text-stone-800">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-[11px] font-mono uppercase tracking-wider font-bold text-stone-900">Continuous Power</h5>
                    <p className="text-[10px] text-stone-400 mt-1">Dual industrial generators and pure solar backup systems.</p>
                  </div>
                </div>

                <div className="p-5 bg-white rounded-none border border-stone-200 flex items-start gap-4">
                  <div className="p-2 bg-stone-100 rounded-none text-stone-850">
                    <Shield className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-[11px] font-mono uppercase tracking-wider font-bold text-stone-900">Fortified Safety</h5>
                    <p className="text-[10px] text-stone-400 mt-1">Secure perimeter monitoring, restricted gates and patrol personnel.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* About Right Visual Stat Blocks */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              
              <div className="p-6 bg-white rounded-none border border-stone-200 text-center space-y-2 flex flex-col justify-center h-44 shadow-xs">
                <span className="text-4xl font-serif italic font-light text-stone-700">4.2★</span>
                <h4 className="text-[11px] font-mono uppercase tracking-wider font-bold text-stone-900">Guest Review Average</h4>
                <p className="text-[10px] text-stone-400 leading-normal font-light">Acknowledged for spotless hygiene standards and excellent pools.</p>
              </div>

              <div className="p-6 bg-white rounded-none border border-stone-200 text-center space-y-2 flex flex-col justify-center h-44 shadow-xs">
                <span className="text-4xl font-serif font-black text-stone-900">100%</span>
                <h4 className="text-[11px] font-mono uppercase tracking-wider font-bold text-stone-900">In-Room Reliability</h4>
                <p className="text-[10px] text-stone-400 leading-normal font-light">Enjoy complimentary premium Wi-Fi and priority booking assistance.</p>
              </div>

              <div className="p-6 bg-white rounded-none border border-stone-200 text-center space-y-2 flex flex-col justify-center h-44 shadow-xs">
                <span className="text-3xl font-serif text-stone-900">5 Mins</span>
                <h4 className="text-[11px] font-mono uppercase tracking-wider font-bold text-stone-900">Off Expressway Route</h4>
                <p className="text-[10px] text-stone-400 leading-normal font-light">Rapid routing away from major freeway bottlenecks.</p>
              </div>

              <div className="p-6 bg-stone-900 rounded-none text-center text-white space-y-3 flex flex-col justify-center h-44 border border-stone-900">
                <span className="text-[9px] uppercase font-mono tracking-[0.2em] text-stone-400 font-bold block">Exclusive Deck</span>
                <h4 className="text-lg font-serif italic text-stone-200">Refined Cabanas</h4>
                <p className="text-[10px] text-stone-300 leading-normal font-light">Cabana hosts, chilled mocktails, and fresh fish grills.</p>
                <button
                  onClick={() => handleOpenBooking("pool")}
                  className="mx-auto mt-2 px-4 py-1.5 bg-white text-stone-900 hover:bg-stone-100 text-[10px] font-mono uppercase font-bold tracking-wider rounded-none duration-300 transition-colors"
                >
                  Book Lounger
                </button>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Guest Reviews Section */}
      <section id="testify" className="py-20 md:py-28 bg-[#faf9f5]">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-stone-400">
              Verified Stayer Experiences
            </span>
            <h3 className="text-3xl sm:text-4xl font-serif text-stone-900 tracking-tight">
              Genuine Guest Feedback
            </h3>
            <div className="w-16 h-[1px] bg-stone-300 mx-auto my-3" />
            <p className="text-xs text-stone-550 font-light leading-relaxed">
              Every guest rest is carefully managed. Read verified reviews left by business travelers, poolside guests, and staycations, currently averaging a score of 4.2.
            </p>
          </div>

          <ReviewSystem onRatingChange={handleRatingChange} />

        </div>
      </section>

      {/* Location Map Section & Final CTA Box */}
      <section id="location" className="py-20 md:py-28 bg-[#f5f4ef] border-t border-stone-200">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            {/* Map representation and direct coordinates details */}
            <div className="lg:col-span-8 bg-white border border-stone-200 rounded-none p-6 md:p-8 flex flex-col justify-between space-y-8 shadow-xs">
              <div className="space-y-2">
                <span className="text-[10px] font-mono tracking-[0.2em] text-stone-400 uppercase">Strategic Location</span>
                <h4 className="text-2xl font-serif text-stone-900">Our Location in Ode-Remo, Ogun</h4>
                <p className="text-xs text-stone-605 font-light leading-relaxed">
                  59 Hotel rests elegantly on <strong className="font-semibold text-stone-900">Alhaji Asenuga Street</strong>, Ode-Remo. We are situated within direct reach of the Shagamu interchange and Babalola/Babcock University axes.
                </p>
              </div>

              {/* High-Exposure Polished Vector Map Illusion */}
              <div className="bg-[#faf9f5] border border-stone-200/80 rounded-none h-64 relative overflow-hidden flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full opacity-35" xmlns="http://www.w3.org/2000/svg">
                  {/* Drawing road maps */}
                  <line x1="0" y1="50" x2="1000" y2="50" stroke="#78716C" strokeWidth="4" />
                  <line x1="120" y1="0" x2="120" y2="400" stroke="#78716C" strokeWidth="12" /> {/* Expressway */}
                  
                  <line x1="120" y1="180" x2="1000" y2="180" stroke="#A8A29E" strokeWidth="3" /> {/* Alhaji Asenuga Street */}
                  <line x1="300" y1="180" x2="300" y2="400" stroke="#E7E5E4" strokeWidth="2" strokeDasharray="4 4" />
                  
                  <text x="140" y="30" fill="#78716C" className="text-[10px] font-mono uppercase font-black tracking-widest">Lagos - Ibadan Expressway</text>
                  <text x="140" y="170" fill="#44403C" className="text-[9px] font-serif uppercase font-bold">Alhaji Asenuga Street</text>
                  <text x="315" y="320" fill="#A8A29E" className="text-[8px] font-mono">Babcock Univ. Axis</text>
                  <text x="315" y="360" fill="#A8A29E" className="text-[8px] font-mono">Sagamu Interchange</text>
                </svg>

                {/* Concentric pulsing target point for 59 Hotel */}
                <div className="absolute top-[45%] left-[55%] flex flex-col items-center">
                  <span className="relative flex h-6 w-6">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-none bg-stone-900 opacity-20"></span>
                    <span className="relative inline-flex rounded-none h-6 w-6 bg-stone-900 items-center justify-center text-white text-[9px] font-bold">59</span>
                  </span>
                  <div className="bg-stone-900 text-white text-[9px] mt-2 px-2.5 py-1 rounded-none font-bold shadow-xs uppercase tracking-wider whitespace-nowrap border border-stone-700">
                    59 Hotel Spot
                  </div>
                </div>

                <div className="absolute bottom-3 left-3 bg-white/95 border border-stone-200 rounded-none px-2.5 py-1 text-4xs font-mono text-stone-500">
                  Interactive Vector Map Guide • Alhaji Asenuga Street
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-stone-605">
                <div className="flex gap-2 items-center">
                  <Clock className="w-4 h-4 text-stone-400" />
                  <span><strong>Check-In Hour:</strong> 14:00 PM onwards</span>
                </div>
                <div className="flex gap-2 items-center">
                  <Clock className="w-4 h-4 text-stone-400" />
                  <span><strong>Check-Out Hour:</strong> Up to 11:00 AM</span>
                </div>
              </div>
            </div>

            {/* High Converting Direct Reservations Banner */}
            <div className="lg:col-span-4 bg-[#1c1917] text-white rounded-none p-6 md:p-8 flex flex-col justify-between relative overflow-hidden border border-stone-900">
              
              <div className="space-y-5">
                <Award className="w-10 h-10 text-stone-300 stroke-[1.25]" />
                <h4 className="text-2xl font-serif tracking-tight leading-tight italic font-light text-stone-100">
                  Secure Your Cozy Stay Today
                </h4>
                <p className="text-xs text-stone-300 font-light leading-relaxed">
                  Protect your booking with Ode-Remo's finest 24/7 backup electricity supply guarantees and prompt poolside seat allocations. No card prepayment needed.
                </p>

                <div className="space-y-3.5 pt-6 border-t border-stone-800 text-[11px] text-stone-300 font-light">
                  <div className="flex items-start gap-2.5">
                    <span className="text-stone-400 font-mono mt-0.5">✓</span>
                    <span>Hold room priority with no upfront card booking fees</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="text-stone-400 font-mono mt-0.5">✓</span>
                    <span>Direct WhatsApp & Callback customer assistance</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-8">
                <button
                  onClick={() => handleOpenBooking("room")}
                  className="w-full py-4 bg-white hover:bg-stone-150 text-stone-950 text-xs font-bold uppercase tracking-[0.16em] rounded-none text-center duration-300 transition-colors shadow-none block cursor-pointer"
                >
                  Reserve Your Stay Now
                </button>
                
                {/* Click to call support detail */}
                <a
                  href="tel:+2348159005959"
                  className="w-full py-2.5 bg-stone-800/40 hover:bg-stone-800/60 text-stone-300 hover:text-white rounded-none text-[10px] font-mono uppercase tracking-widest flex items-center justify-center gap-2 duration-300 transition-all border border-stone-800"
                >
                  <Phone className="w-3.5 h-3.5" /> Call Booking Desk (+234 815 900 5959)
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Footer Details */}
      <footer className="bg-stone-950 text-stone-400 py-16 border-t border-stone-800">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-8 border-b border-stone-800">
            
            <div className="md:col-span-4 space-y-3 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <div className="w-8 h-8 bg-white text-stone-950 rounded-none flex items-center justify-center text-sm font-bold font-serif">
                  59
                </div>
                <h5 className="text-sm font-serif text-white tracking-widest">59 HOTEL</h5>
              </div>
              <p className="text-[11px] leading-relaxed text-stone-550 font-light">
                Premium hospitality and pristine leisure. Nestled beautifully on Alhaji Asenuga Street, Ode-Remo, Ogun State, Nigeria.
              </p>
            </div>

            <div className="md:col-span-4 flex justify-center gap-6 text-[11px] font-mono uppercase tracking-widest text-stone-400">
              <a href="#hero" className="hover:text-white transition-colors">Back to Top</a>
              <a href="#pool-lounge" className="hover:text-white transition-colors">Pool</a>
              <a href="#accommodations" className="hover:text-white transition-colors">Suites</a>
              <a href="#testify" className="hover:text-white transition-colors">Guest Reviews</a>
            </div>

            <div className="md:col-span-4 text-center md:text-right text-[11px] space-y-1">
              <span className="text-white block font-semibold uppercase tracking-wider font-mono">Reservations Desk</span>
              <a href="tel:+2348159005959" className="text-stone-300 hover:text-white text-xs block font-mono font-bold">
                +234 (0) 815 900 5959
              </a>
              <span className="text-[10px] text-stone-500 block font-light">Alhaji Asenuga Street, Ode-Remo, Ogun State</span>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[9px] font-mono uppercase tracking-widest text-stone-600 gap-4">
            <span>© {new Date().getFullYear()} 59 Hotel. All Rights Reserved.</span>
            <span>Crafted for high-exposure hospitality excellence.</span>
          </div>
        </div>
      </footer>

      {/* Persistent BOOKING DRAWER MODAL */}
      <AnimatePresence>
        {isBookingOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.98, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.98, y: 10 }}
              className="w-full max-w-4xl bg-[#faf9f5] rounded-none border-2 border-stone-900 shadow-2xl relative"
            >
              {/* Close button on drawer */}
              <button
                onClick={() => {
                  setIsBookingOpen(false);
                  loadSavedBookings();
                }}
                className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-800 rounded-none border border-stone-200 bg-white transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="max-h-[90vh] overflow-y-auto">
                <BookingWizard
                  initialMode={bookingMode}
                  initialRoomId={selectedItemRoomId}
                  initialPackageId={selectedItemPackageId}
                  onClose={() => {
                    setIsBookingOpen(false);
                    loadSavedBookings();
                  }}
                  onBookingSuccess={() => {
                    loadSavedBookings();
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MY SAVED RETREATS / STAYS SIDE DRAWER OVERLAY */}
      <AnimatePresence>
        {isStaysOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-stone-900/45 backdrop-blur-xs flex justify-end"
          >
            {/* Click backdrop to close */}
            <div className="absolute inset-0" onClick={() => setIsStaysOpen(false)} />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-md bg-[#faf9f5] h-full shadow-2xl z-10 flex flex-col justify-between border-l border-stone-200"
            >
              {/* Drawer Header */}
              <div className="p-6 border-b border-stone-250 bg-white flex items-center justify-between">
                <div>
                  <h3 className="text-base font-serif font-bold text-stone-900">My Saved Retreat Passes</h3>
                  <p className="text-[10px] uppercase font-mono tracking-widest text-stone-400 mt-1">Manage scheduled Hotel unit priorities and pool slots</p>
                </div>
                <button
                  onClick={() => setIsStaysOpen(false)}
                  className="p-1.5 text-stone-400 hover:text-stone-800 rounded-none border border-stone-200 bg-stone-50 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                
                {/* Rooms Bookings Column */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400">
                    🏨 Room stays ({savedRoomBookings.length})
                  </h4>
                  
                  {savedRoomBookings.length === 0 ? (
                    <div className="p-5 text-center bg-stone-50 rounded-xl border border-stone-150 border-dashed text-xs text-stone-500">
                      No active room reservations recorded. Click "Book Stay" to make simulated reservations.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {savedRoomBookings.map((bk) => (
                        <div key={bk.id} className="p-4 bg-stone-50 border border-stone-200 rounded-xl space-y-3 relative overflow-hidden">
                          <button
                            onClick={() => handleCancelReservation("room", bk.id)}
                            className="absolute top-3 right-3 text-3xs text-red-600 hover:text-red-800 font-bold hover:underline"
                          >
                            Cancel
                          </button>
                          
                          <div className="space-y-0.5">
                            <span className="text-[10px] font-mono font-bold text-amber-700">{bk.id}</span>
                            <h5 className="text-sm font-serif font-bold text-stone-900">{bk.roomName}</h5>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-3xs text-stone-500">
                            <div>
                              <span className="block text-4xs uppercase tracking-wider text-stone-400">In Date</span>
                              <span className="font-semibold text-stone-800">{bk.checkIn}</span>
                            </div>
                            <div>
                              <span className="block text-4xs uppercase tracking-wider text-stone-400">Out Date</span>
                              <span className="font-semibold text-stone-800">{bk.checkOut}</span>
                            </div>
                          </div>

                          <div className="pt-2 border-t border-stone-200/50 flex justify-between items-center">
                            <span className="text-[10px] text-stone-400">Authorized: {bk.guestName}</span>
                            <span className="text-xs font-mono font-bold text-stone-900">{formatPrice(bk.totalPriceNgn)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Pool Bookings Column */}
                <div className="space-y-3 pt-4 border-t border-stone-100">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400">
                    🏊 Pool Reservations ({savedPoolBookings.length})
                  </h4>

                  {savedPoolBookings.length === 0 ? (
                    <div className="p-5 text-center bg-stone-50 rounded-xl border border-stone-150 border-dashed text-xs text-stone-500">
                      No pool deck slots booked yet. Click "Book Poolside Lounge" to reserve cabanas or splash passes.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {savedPoolBookings.map((pb) => (
                        <div key={pb.id} className="p-4 bg-stone-50 border border-stone-200 rounded-xl space-y-3 relative overflow-hidden">
                          <button
                            onClick={() => handleCancelReservation("pool", pb.id)}
                            className="absolute top-3 right-3 text-3xs text-red-600 hover:text-red-800 font-bold hover:underline"
                          >
                            Cancel
                          </button>

                          <div className="space-y-0.5">
                            <span className="text-[10px] font-mono font-bold text-amber-700">{pb.id}</span>
                            <h5 className="text-sm font-serif font-bold text-stone-900">{pb.packageName}</h5>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-3xs text-stone-500">
                            <div>
                              <span className="block text-4xs uppercase tracking-wider text-stone-400">Scheduled Date</span>
                              <span className="font-semibold text-stone-800">{pb.date}</span>
                            </div>
                            <div>
                              <span className="block text-4xs uppercase tracking-wider text-stone-400">Attendee Size</span>
                              <span className="font-semibold text-stone-800">{pb.guestsCount} {pb.guestsCount === 1 ? "Person" : "People"}</span>
                            </div>
                          </div>

                          <div className="pt-2 border-t border-stone-200/50 flex justify-between items-center">
                            <span className="text-[10px] text-stone-400">Authorized: {pb.guestName}</span>
                            <span className="text-xs font-mono font-bold text-stone-900">{formatPrice(pb.totalPriceNgn)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>

              {/* Drawer Footer */}
              <div className="p-6 bg-stone-50 border-t border-stone-100 space-y-3">
                <p className="text-[10px] text-stone-500 leading-normal text-center">
                  * All simulated retreats are held locally. Present these digital tickets to ground desk staff on Alhaji Asenuga street during check-in to process your key.
                </p>
                <button
                  onClick={() => setIsStaysOpen(false)}
                  className="w-full py-3 bg-stone-900 hover:bg-stone-850 text-white rounded-xl text-xs font-semibold tracking-wide"
                >
                  Return to Dashboard
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
