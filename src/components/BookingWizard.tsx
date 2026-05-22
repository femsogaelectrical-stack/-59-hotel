import { useState, useEffect, FormEvent } from "react";
import { ROOMS, POOL_PACKAGES } from "../data";
import { Room, PoolPackage, Booking, PoolReservation } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, User, Phone, Mail, Sparkles, CheckCircle2, ArrowRight, ShieldCheck, Ticket, CalendarDays, UserCheck, X } from "lucide-react";

interface BookingWizardProps {
  initialRoomId?: string;
  initialPackageId?: string;
  initialMode?: "room" | "pool";
  onClose?: () => void;
  onBookingSuccess?: () => void;
}

export default function BookingWizard({
  initialRoomId,
  initialPackageId,
  initialMode = "room",
  onClose,
  onBookingSuccess,
}: BookingWizardProps) {
  const [mode, setMode] = useState<"room" | "pool">(initialMode);
  
  // Room states
  const [selectedRoomId, setSelectedRoomId] = useState<string>(initialRoomId || ROOMS[0].id);
  const [checkIn, setCheckIn] = useState<string>(() => {
    const today = new Date();
    today.setHours(today.getHours() + 1); // Local adjustment
    return today.toISOString().split("T")[0];
  });
  const [checkOut, setCheckOut] = useState<string>(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  });
  const [guestsCount, setGuestsCount] = useState<number>(1);

  // Pool states
  const [selectedPackageId, setSelectedPackageId] = useState<string>(initialPackageId || POOL_PACKAGES[0].id);
  const [poolDate, setPoolDate] = useState<string>(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  });
  const [poolGuestsCount, setPoolGuestsCount] = useState<number>(1);

  // General Guest states
  const [guestName, setGuestName] = useState<string>("");
  const [guestEmail, setGuestEmail] = useState<string>("");
  const [guestPhone, setGuestPhone] = useState<string>("");

  // Booking Feedback
  const [animationStep, setAnimationStep] = useState<"form" | "confirming" | "receipt">("form");
  const [confirmedRoomBooking, setConfirmedRoomBooking] = useState<Booking | null>(null);
  const [confirmedPoolBooking, setConfirmedPoolBooking] = useState<PoolReservation | null>(null);

  // Find Selected Room details
  const currentRoom = ROOMS.find((r) => r.id === selectedRoomId) || ROOMS[0];
  // Find Selected Pool package details
  const currentPackage = POOL_PACKAGES.find((p) => p.id === selectedPackageId) || POOL_PACKAGES[0];

  // Calculate NGN total nights
  const calculateNights = () => {
    if (!checkIn || !checkOut) return 1;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays || 1;
  };

  const nights = calculateNights();
  const roomTotalCost = currentRoom.priceNgn * nights;
  
  // Pool calculations (pass or package multiplied by attendees if it is raw pass, cabana is flat, event is flat)
  const poolTotalCost = () => {
    if (currentPackage.id === "day-pass") {
      return currentPackage.priceNgn * poolGuestsCount;
    }
    return currentPackage.priceNgn; // Flat rate for VIP cabana or Soiree block
  };

  const poolCost = poolTotalCost();

  // Validate checks
  useEffect(() => {
    if (initialRoomId) {
      setSelectedRoomId(initialRoomId);
    }
  }, [initialRoomId]);

  useEffect(() => {
    if (initialPackageId) {
      setSelectedPackageId(initialPackageId);
    }
  }, [initialPackageId]);

  const handleCreateRoomBooking = (e: FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestEmail || !guestPhone) {
      alert("Please fill in all contact information fields.");
      return;
    }

    setAnimationStep("confirming");

    setTimeout(() => {
      const generatedId = "59R-" + Math.floor(100000 + Math.random() * 900000);
      const newBooking: Booking = {
        id: generatedId,
        guestName,
        guestEmail,
        guestPhone,
        roomType: selectedRoomId,
        roomName: currentRoom.name,
        checkIn,
        checkOut,
        guestsCount,
        totalPriceNgn: roomTotalCost,
        bookingDate: new Date().toISOString(),
      };

      // Store in LocalStorage
      const savedBookings = JSON.parse(localStorage.getItem("59hotel_room_bookings") || "[]");
      savedBookings.unshift(newBooking);
      localStorage.setItem("59hotel_room_bookings", JSON.stringify(savedBookings));

      setConfirmedRoomBooking(newBooking);
      setAnimationStep("receipt");
      if (onBookingSuccess) onBookingSuccess();
    }, 1200);
  };

  const handleCreatePoolBooking = (e: FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestEmail || !guestPhone) {
      alert("Please fill in all contact information fields.");
      return;
    }

    setAnimationStep("confirming");

    setTimeout(() => {
      const generatedId = "59P-" + Math.floor(100000 + Math.random() * 900000);
      const newPoolBooking: PoolReservation = {
        id: generatedId,
        guestName,
        guestEmail,
        guestPhone,
        packageName: currentPackage.name,
        packagePriceNgn: currentPackage.priceNgn,
        date: poolDate,
        guestsCount: poolGuestsCount,
        totalPriceNgn: poolCost,
        bookingDate: new Date().toISOString(),
      };

      // Store in LocalStorage
      const savedPool = JSON.parse(localStorage.getItem("59hotel_pool_bookings") || "[]");
      savedPool.unshift(newPoolBooking);
      localStorage.setItem("59hotel_pool_bookings", JSON.stringify(savedPool));

      setConfirmedPoolBooking(newPoolBooking);
      setAnimationStep("receipt");
      if (onBookingSuccess) onBookingSuccess();
    }, 1200);
  };

  const formatNairaType = (num: number) => {
    return "₦" + num.toLocaleString();
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-stone-100 max-w-4xl mx-auto">
      {/* Toggle Bar */}
      {animationStep === "form" && (
        <div className="flex bg-stone-50 border-b border-stone-100 p-1">
          <button
            onClick={() => setMode("room")}
            className={`flex-1 py-3 text-sm font-medium transition-all duration-300 rounded-xl ${
              mode === "room"
                ? "bg-white text-stone-900 shadow-sm font-semibold"
                : "text-stone-500 hover:text-stone-800"
            }`}
          >
            🏩 Room Lodging
          </button>
          <button
            onClick={() => setMode("pool")}
            className={`flex-1 py-3 text-sm font-medium transition-all duration-300 rounded-xl ${
              mode === "pool"
                ? "bg-white text-stone-900 shadow-sm font-semibold"
                : "text-stone-500 hover:text-stone-800"
            }`}
          >
            🏊 Poolside Lounge
          </button>
        </div>
      )}

      <div className="p-6 md:p-8">
        <AnimatePresence mode="wait">
          {animationStep === "form" && (
            <motion.div
              key="form-step"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              {/* Left Column: Selector Form */}
              <form
                onSubmit={mode === "room" ? handleCreateRoomBooking : handleCreatePoolBooking}
                className="lg:col-span-7 space-y-5"
              >
                <div>
                  <h3 className="text-xl font-serif text-stone-900 mb-1">
                    {mode === "room" ? "Reserve Your Living Space" : "Reserve Pool Lounge Spot"}
                  </h3>
                  <p className="text-xs text-stone-500">
                    59 Hotel Premium Hospitality • Alhaji Asenuga Street, Ode-Remo, Ogun State
                  </p>
                </div>

                {/* Service Selectors */}
                {mode === "room" ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                        Select Room Category
                      </label>
                      <select
                        value={selectedRoomId}
                        onChange={(e) => setSelectedRoomId(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-stone-200 focus:border-stone-400 focus:outline-none text-sm text-stone-800 bg-stone-50/50"
                      >
                        {ROOMS.map((room) => (
                          <option key={room.id} value={room.id}>
                            {room.name} — {formatNairaType(room.priceNgn)} / night
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                          Check-In Date
                        </label>
                        <div className="relative">
                          <input
                            type="date"
                            value={checkIn}
                            min={new Date().toISOString().split("T")[0]}
                            onChange={(e) => setCheckIn(e.target.value)}
                            required
                            className="w-full pl-9 pr-3 py-2 border border-stone-200 focus:border-stone-400 focus:outline-none rounded-lg text-sm bg-stone-50/50 text-stone-800"
                          />
                          <Calendar className="absolute left-3 top-2.5 w-4 h-4 text-stone-400" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                          Check-Out Date
                        </label>
                        <div className="relative">
                          <input
                            type="date"
                            value={checkOut}
                            min={checkIn}
                            onChange={(e) => setCheckOut(e.target.value)}
                            required
                            className="w-full pl-9 pr-3 py-2 border border-stone-200 focus:border-stone-400 focus:outline-none rounded-lg text-sm bg-stone-50/50 text-stone-800"
                          />
                          <Calendar className="absolute left-3 top-2.5 w-4 h-4 text-stone-400" />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                        Number of Stayer Guests
                      </label>
                      <div className="flex items-center gap-3">
                        <select
                          value={guestsCount}
                          onChange={(e) => setGuestsCount(Number(e.target.value))}
                          className="w-full px-4 py-2.5 rounded-lg border border-stone-200 focus:border-stone-400 focus:outline-none text-sm text-stone-800 bg-stone-50/50"
                        >
                          {[1, 2, 3, 4].map((num) => (
                            <option key={num} value={num}>
                              {num} {num === 1 ? "Guest" : "Guests"}
                            </option>
                          ))}
                        </select>
                        <span className="text-xs text-stone-400 whitespace-nowrap">
                          Max: {currentRoom.maxGuests} in this room
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                        Pool Space Package
                      </label>
                      <select
                        value={selectedPackageId}
                        onChange={(e) => setSelectedPackageId(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-stone-200 focus:border-stone-400 focus:outline-none text-sm text-stone-800 bg-stone-50/50"
                      >
                        {POOL_PACKAGES.map((pkg) => (
                          <option key={pkg.id} value={pkg.id}>
                            {pkg.name} — {formatNairaType(pkg.priceNgn)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                          Reservation Date
                        </label>
                        <div className="relative">
                          <input
                            type="date"
                            value={poolDate}
                            min={new Date().toISOString().split("T")[0]}
                            onChange={(e) => setPoolDate(e.target.value)}
                            required
                            className="w-full pl-9 pr-3 py-2 border border-stone-200 focus:border-stone-400 focus:outline-none rounded-lg text-sm bg-stone-50/50 text-stone-800"
                          />
                          <Calendar className="absolute left-3 top-2.5 w-4 h-4 text-stone-400" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                          Total Attendees
                        </label>
                        <select
                          value={poolGuestsCount}
                          onChange={(e) => setPoolGuestsCount(Number(e.target.value))}
                          disabled={selectedPackageId !== "day-pass"}
                          className="w-full px-4 py-2 border border-stone-200 focus:border-stone-400 focus:outline-none rounded-lg text-sm bg-stone-50/50 text-stone-800 disabled:opacity-50"
                        >
                          {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                            <option key={num} value={num}>
                              {num} {num === 1 ? "Person" : "People"}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    {selectedPackageId !== "day-pass" && (
                      <p className="text-2xs text-amber-600 italic">
                        * Flat-rate premium packages allow entry up to capacity limits.
                      </p>
                    )}
                  </div>
                )}

                {/* Contact Information */}
                <div className="pt-4 border-t border-stone-100 space-y-3">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-700">
                    Guest Contact Information
                  </h4>

                  <div>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Your Full Name"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        required
                        className="w-full pl-9 pr-4 py-2 border border-stone-200 focus:border-stone-400 focus:outline-none rounded-lg text-sm"
                      />
                      <User className="absolute left-3 top-2.5 w-4 h-4 text-stone-400" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="relative">
                      <input
                        type="email"
                        placeholder="Email Address"
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        required
                        className="w-full pl-9 pr-4 py-2 border border-stone-200 focus:border-stone-400 focus:outline-none rounded-lg text-sm"
                      />
                      <Mail className="absolute left-3 top-2.5 w-4 h-4 text-stone-400" />
                    </div>

                    <div className="relative">
                      <input
                        type="tel"
                        placeholder="Phone Number (WhatsApp preferred)"
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        required
                        className="w-full pl-9 pr-4 py-2 border border-stone-200 focus:border-stone-400 focus:outline-none rounded-lg text-sm"
                      />
                      <Phone className="absolute left-3 top-2.5 w-4 h-4 text-stone-400" />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-stone-900 text-white rounded-xl text-sm font-semibold tracking-wide hover:bg-stone-800 transition-colors flex items-center justify-center gap-2"
                >
                  Confirm Instant Booking <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* Right Column: Interactive Bill Breakdown / Room Highlights */}
              <div className="lg:col-span-5 bg-stone-50 rounded-xl p-5 border border-stone-100 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-3">
                    Stay Details / Pricing Breakdown
                  </h4>

                  {mode === "room" ? (
                    <div className="space-y-4">
                      <div className="overflow-hidden rounded-lg aspect-auto bg-stone-100 border border-stone-200">
                        <img
                          src={currentRoom.image}
                          alt={currentRoom.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-32 object-cover"
                        />
                      </div>

                      <div className="pb-3 border-b border-stone-200">
                        <span className="text-2xs bg-stone-200/60 text-stone-700 px-2 py-0.5 rounded uppercase font-mono tracking-wider">
                          Premium Lodging
                        </span>
                        <h3 className="text-lg font-serif text-stone-900 mt-1">{currentRoom.name}</h3>
                        <p className="text-2xs text-stone-500 mt-0.5">{currentRoom.size} space • {currentRoom.bedType}</p>
                      </div>

                      <div className="space-y-2 text-sm text-stone-600">
                        <div className="flex justify-between">
                          <span>Rate per Night:</span>
                          <span className="font-semibold">{formatNairaType(currentRoom.priceNgn)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Nights Count:</span>
                          <span>{nights} {nights === 1 ? "Night" : "Nights"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Occupancy requested:</span>
                          <span>{guestsCount} {guestsCount === 1 ? "Person" : "People"}</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="pb-3 border-b border-stone-200">
                        <span className="text-2xs bg-stone-900 text-white px-2 py-0.5 rounded uppercase font-mono tracking-wider">
                          {currentPackage.tag || "Relaxation"}
                        </span>
                        <h3 className="text-lg font-serif text-stone-900 mt-1.5">{currentPackage.name}</h3>
                        <p className="text-2xs text-stone-500 mt-1">{currentPackage.duration}</p>
                      </div>

                      <div className="space-y-2 text-sm text-stone-600">
                        <div className="flex justify-between">
                          <span>Package Rate:</span>
                          <span className="font-semibold">{formatNairaType(currentPackage.priceNgn)}</span>
                        </div>
                        {currentPackage.id === "day-pass" ? (
                          <div className="flex justify-between">
                            <span>Attendees ({poolGuestsCount}):</span>
                            <span>{formatNairaType(currentPackage.priceNgn)} × {poolGuestsCount}</span>
                          </div>
                        ) : (
                          <div className="flex justify-between">
                            <span>Capacity inclusive:</span>
                            <span>Included</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span>Date Scheduled:</span>
                          <span className="font-medium text-stone-800">{poolDate || "Today"}</span>
                        </div>
                      </div>

                      <div className="pt-2">
                        <h5 className="text-3xs font-semibold uppercase tracking-wider text-stone-400 mb-1">
                          INCLUDES:
                        </h5>
                        <ul className="text-3xs text-stone-500 space-y-1 pl-3.5 list-disc">
                          {currentPackage.includes.slice(0, 3).map((inc, i) => (
                            <li key={i}>{inc}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

                {/* Final Interactive Quote Highlight */}
                <div className="mt-6 pt-4 border-t border-stone-200 space-y-3">
                  <div className="flex justify-between items-baseline">
                    <span className="text-xs font-semibold text-stone-700">Estimated Total Quote:</span>
                    <span className="text-2xl font-serif text-amber-700 font-bold">
                      {formatNairaType(mode === "room" ? roomTotalCost : poolCost)}
                    </span>
                  </div>

                  <div className="p-2.5 bg-stone-100 rounded-lg flex items-center gap-2 border border-stone-200/50">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span className="text-3xs text-stone-500 leading-normal">
                      No upfront prepayment is strictly required. Book online instantly to hold priority placement; pay on check-in.
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {animationStep === "confirming" && (
            <motion.div
              key="confirming"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-16 flex flex-col items-center justify-center space-y-4"
            >
              <div className="w-12 h-12 rounded-full border-2 border-stone-200 border-t-stone-800 animate-spin" />
              <h3 className="text-lg font-serif font-medium text-stone-800">Assigning Cozy Living Space...</h3>
              <p className="text-xs text-stone-400">Locking in guaranteed 24/7 power & premium room amenities</p>
            </motion.div>
          )}

          {animationStep === "receipt" && (
            <motion.div
              key="receipt"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="text-center space-y-1.5 pb-4 border-b border-stone-100">
                <div className="mx-auto w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mb-2">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-serif text-stone-900">Your Booking is Confirmed!</h3>
                <p className="text-xs text-stone-500">
                  We have secured your priority luxury spot at 59 Hotel, Alhaji Asenuga Street, Ode-Remo, Ogun.
                </p>
              </div>

              {/* Boarding Ticket Style Representation */}
              <div className="bg-stone-50 border border-stone-200 rounded-xl overflow-hidden shadow-inner max-w-xl mx-auto font-sans relative">
                {/* Visual Dotted tear lines for ticketing design */}
                <div className="absolute left-0 right-0 top-[35%] border-t border-dashed border-stone-300 pointer-events-none before:absolute before:left-0 before:-top-1.5 before:w-3 before:h-3 before:bg-white before:border before:border-stone-200 before:rounded-full after:absolute after:right-0 after:-top-1.5 after:w-3 after:h-3 after:bg-white after:border after:border-stone-200 after:rounded-full" />

                <div className="p-5 pb-8">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-bold tracking-widest text-stone-400 uppercase font-mono">
                      59 HOTEL RETREAT PASS
                    </span>
                    <span className="text-xs font-mono font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded">
                      {mode === "room" ? confirmedRoomBooking?.id : confirmedPoolBooking?.id}
                    </span>
                  </div>

                  {mode === "room" && confirmedRoomBooking ? (
                    <div className="space-y-4 text-stone-800">
                      <div>
                        <span className="text-3xs text-stone-400 uppercase tracking-wider block">Assigned Unit</span>
                        <span className="text-base font-serif font-semibold text-stone-900">
                          {confirmedRoomBooking.roomName}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <span className="text-3xs text-stone-400 uppercase tracking-wider block">Check-In Date</span>
                          <span className="text-sm font-medium flex items-center gap-1.5">
                            <CalendarDays className="w-3.5 h-3.5 text-stone-500" />
                            {confirmedRoomBooking.checkIn} (14:00)
                          </span>
                        </div>
                        <div>
                          <span className="text-3xs text-stone-400 uppercase tracking-wider block">Check-Out Date</span>
                          <span className="text-sm font-medium flex items-center gap-1.5">
                            <CalendarDays className="w-3.5 h-3.5 text-stone-500" />
                            {confirmedRoomBooking.checkOut} (11:00)
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : confirmedPoolBooking ? (
                    <div className="space-y-4 text-stone-800">
                      <div>
                        <span className="text-3xs text-stone-400 uppercase tracking-wider block">Pool Package Reserved</span>
                        <span className="text-base font-serif font-semibold text-stone-900">
                          {confirmedPoolBooking.packageName}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <span className="text-3xs text-stone-400 uppercase tracking-wider block">Scheduled Date</span>
                          <span className="text-sm font-medium flex items-center gap-1.5">
                            <CalendarDays className="w-3.5 h-3.5 text-stone-500" />
                            {confirmedPoolBooking.date}
                          </span>
                        </div>
                        <div>
                          <span className="text-3xs text-stone-400 uppercase tracking-wider block">Party Size</span>
                          <span className="text-sm font-medium flex items-center gap-1.5">
                            <UserCheck className="w-3.5 h-3.5 text-stone-500" />
                            {confirmedPoolBooking.guestsCount} {confirmedPoolBooking.guestsCount === 1 ? "Guest" : "Guests"}
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>

                <div className="p-5 pt-8 bg-stone-100 border-t border-stone-200">
                  <div className="grid grid-cols-2 gap-4 mb-4 text-stone-700">
                    <div>
                      <span className="text-3xs text-stone-400 uppercase tracking-wider block">Lead Booker</span>
                      <span className="text-xs font-semibold text-stone-900">{guestName}</span>
                    </div>
                    <div>
                      <span className="text-3xs text-stone-400 uppercase tracking-wider block">Contact Number</span>
                      <span className="text-xs font-semibold text-stone-900">{guestPhone}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center py-2.5 bg-white border border-stone-200 px-3 rounded-lg">
                    <span className="text-xs font-medium text-stone-500">Rate Due on Arrival:</span>
                    <span className="text-lg font-serif font-bold text-amber-800">
                      {mode === "room"
                        ? formatNairaType(confirmedRoomBooking?.totalPriceNgn || 0)
                        : formatNairaType(confirmedPoolBooking?.totalPriceNgn || 0)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center min-w-xs max-w-sm mx-auto">
                <button
                  onClick={() => {
                    setAnimationStep("form");
                    setConfirmedRoomBooking(null);
                    setConfirmedPoolBooking(null);
                  }}
                  className="flex-1 py-2.5 border border-stone-200 hover:border-stone-400 hover:bg-stone-50 text-xs font-semibold text-stone-700 rounded-lg transition-all"
                >
                  Book Another Retreat
                </button>
                {onClose && (
                  <button
                    onClick={onClose}
                    className="flex-1 py-2.5 bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold rounded-lg transition-all"
                  >
                    Done
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
