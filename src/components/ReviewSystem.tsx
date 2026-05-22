import { useState, useEffect, FormEvent } from "react";
import { Review } from "../types";
import { REVIEWS } from "../data";
import { Star, MessageSquareCode, PlusCircle, Check, MapPin, Smile } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ReviewSystemProps {
  onRatingChange?: (avgRating: number, totalReviews: number) => void;
}

export default function ReviewSystem({ onRatingChange }: ReviewSystemProps) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [authorName, setAuthorName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [guestType, setGuestType] = useState("Classic Deluxe Guest");
  const [showAddForm, setShowAddForm] = useState(false);
  const [successMessage, setSuccessMessage] = useState(false);

  // Load reviews from data + localStorage
  useEffect(() => {
    const savedReviews = localStorage.getItem("59hotel_custom_reviews");
    const parsedCustom = savedReviews ? JSON.parse(savedReviews) : [];
    const allReviews = [...parsedCustom, ...REVIEWS];
    setReviews(allReviews);

    // Compute average
    if (onRatingChange) {
      const sum = allReviews.reduce((acc, r) => acc + r.rating, 0);
      const avg = Number((sum / allReviews.length).toFixed(1));
      onRatingChange(avg, allReviews.length);
    }
  }, []);

  const handleSubmitReview = (e: FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !comment.trim()) {
      alert("Please provide your name and some feedback comments.");
      return;
    }

    const newReview: Review = {
      id: "cust-rev-" + Date.now(),
      author: authorName,
      rating,
      comment,
      date: new Date().toISOString().split("T")[0],
      type: guestType,
    };

    const savedReviews = localStorage.getItem("59hotel_custom_reviews");
    const parsedCustom = savedReviews ? JSON.parse(savedReviews) : [];
    const updatedCustom = [newReview, ...parsedCustom];
    localStorage.setItem("59hotel_custom_reviews", JSON.stringify(updatedCustom));

    const updatedAll = [newReview, ...reviews];
    setReviews(updatedAll);

    // Trigger update callback
    if (onRatingChange) {
      const sum = updatedAll.reduce((acc, r) => acc + r.rating, 0);
      const avg = Number((sum / updatedAll.length).toFixed(1));
      onRatingChange(avg, updatedAll.length);
    }

    // Reset Form
    setAuthorName("");
    setRating(5);
    setComment("");
    setGuestType("Classic Deluxe Guest");
    setShowAddForm(false);
    setSuccessMessage(true);

    setTimeout(() => {
      setSuccessMessage(false);
    }, 4000);
  };

  // Score stats breakdown
  const calculateStats = () => {
    const total = reviews.length;
    if (total === 0) return { avg: "4.2", counts: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 } };
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    const avg = (sum / total).toFixed(1);

    const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach((r) => {
      const ratingKey = r.rating as 5 | 4 | 3 | 2 | 1;
      if (counts[ratingKey] !== undefined) {
        counts[ratingKey]++;
      }
    });

    return { avg, counts };
  };

  const { avg, counts } = calculateStats();

  return (
    <div className="space-y-12">
      {/* Top Header Summary Card */}
      <div className="bg-white border border-stone-900 rounded-none p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-xs animate-fade-in">
        <div className="md:col-span-4 text-center md:text-left space-y-2.5">
          <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-stone-400">
            Satisfaction Index
          </div>
          <div className="flex items-baseline justify-center md:justify-start gap-1">
            <span className="text-5xl font-serif text-stone-900 font-light">{avg}</span>
            <span className="text-xs font-mono text-stone-400">/ 5.0</span>
          </div>
          <div className="flex justify-center md:justify-start gap-1">
            {[1, 2, 3, 4, 5].map((star) => {
              const ratingNum = Number(avg);
              return (
                <Star
                  key={star}
                  className={`w-3.5 h-3.5 ${
                    star <= Math.round(ratingNum)
                      ? "text-stone-900 fill-stone-900"
                      : "text-stone-200"
                  }`}
                />
              );
            })}
          </div>
          <p className="text-[11px] text-stone-500 font-light">
            Based on {reviews.length} authentic guest stay statements
          </p>
        </div>

        {/* Dynamic percentage bars */}
        <div className="md:col-span-5 space-y-2.5">
          {([5, 4, 3, 2, 1] as const).map((star) => {
            const count = counts[star] || 0;
            const percentage = reviews.length ? (count / reviews.length) * 100 : 0;
            return (
              <div key={star} className="flex items-center gap-3 text-xs text-stone-600 font-mono">
                <span className="w-3 text-right">{star}★</span>
                <div className="flex-1 h-[2px] bg-stone-150 rounded-none overflow-hidden">
                  <div
                    className="h-full bg-stone-950 rounded-none transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="w-8 text-stone-400 text-right font-bold">{count}</span>
              </div>
            );
          })}
        </div>

        {/* Leave Review Action CTA */}
        <div className="md:col-span-3 flex flex-col items-center">
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="w-full py-4 bg-stone-900 hover:bg-stone-850 text-white rounded-none text-xs font-bold uppercase tracking-[0.16em] flex items-center justify-center gap-2 duration-300 transition-all cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            {showAddForm ? "Close Panel" : "Add Your Review"}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-stone-900 text-white text-xs p-5 rounded-none flex items-center gap-2.5 font-mono uppercase tracking-wider border border-stone-800"
          >
            <Check className="w-4 h-4 text-white flex-shrink-0" />
            <span>Thank you so much! Your review was successfully saved and factored into the 59 Hotel ratings statistics!</span>
          </motion.div>
        )}

        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, y: -15, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -15, height: 0 }}
            className="overflow-hidden bg-[#faf9f5] border border-stone-900 rounded-none p-6 md:p-8 max-w-xl mx-auto shadow-sm"
          >
            <form onSubmit={handleSubmitReview} className="space-y-4">
              <h3 className="text-base font-serif italic text-stone-900 flex items-center gap-2 border-b border-stone-200 pb-3 font-semibold">
                <Smile className="w-4 h-4 text-stone-800" /> Share your feedback
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Tunde Alao"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    className="w-full text-xs px-3.5 py-3 border border-stone-200 focus:border-stone-900 focus:outline-none rounded-none text-stone-805 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                    Stay / Booking Vibe
                  </label>
                  <select
                    value={guestType}
                    onChange={(e) => setGuestType(e.target.value)}
                    className="w-full text-xs px-3 py-3 border border-stone-200 focus:border-stone-900 focus:outline-none rounded-none text-stone-805 bg-white"
                  >
                    <option value="Classic Deluxe Guest">Classic Deluxe Guest</option>
                    <option value="Executive Suite Guest">Executive Suite Guest</option>
                    <option value="Royal Penthouse Guest">Royal Penthouse Guest</option>
                    <option value="Poolside Day Guest">Poolside Day Guest</option>
                    <option value="Weekend Cabana Guest">Weekend Cabana Guest</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">
                  Your Rating
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((starValue) => (
                    <button
                      type="button"
                      key={starValue}
                      onClick={() => setRating(starValue)}
                      className="p-1 text-stone-800 hover:scale-105 duration-150 transition-transform"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          starValue <= rating ? "fill-stone-900 text-stone-900" : "text-stone-200 fill-none"
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs text-stone-400 ml-2 self-center font-mono">
                    ({rating} of 5 stars)
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                  Your Feedback Message
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Share details of your stay, the food quality, power backup, or poolside atmosphere..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full text-xs px-3.5 py-3 border border-stone-200 focus:border-stone-900 focus:outline-none rounded-none text-stone-805 bg-white font-light"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-5 py-3 border border-stone-200 text-stone-500 hover:text-stone-800 rounded-none text-[11px] font-bold uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-stone-900 hover:bg-stone-850 text-white font-bold rounded-none text-[11px] uppercase tracking-wider"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grid of reviews */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="p-6 md:p-8 bg-white border border-stone-200 rounded-none hover:border-stone-900 transition-all duration-300 flex flex-col justify-between shadow-3xs relative"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-serif font-bold text-stone-900 text-base">{rev.author}</h4>
                  <span className="text-[10px] text-stone-400 font-mono font-semibold tracking-wider flex items-center gap-1.5 mt-1.5">
                    <MapPin className="w-3 h-3 text-stone-300" /> {rev.type} • {rev.date}
                  </span>
                </div>

                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`w-3.5 h-3.5 ${
                        s <= rev.rating ? "text-stone-900 fill-stone-900" : "text-stone-200"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <p className="text-xs text-stone-600 leading-relaxed italic pl-4 border-l border-stone-200 font-serif">
                "{rev.comment}"
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
