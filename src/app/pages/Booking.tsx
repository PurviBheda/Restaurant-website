import React, { useState } from "react";
import { motion } from "motion/react";
import { Calendar as CalendarIcon, Users, Clock, Star, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Booking() {
  const [isBooked, setIsBooked] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setIsBooked(true);
      toast.success("Reservation request received!");
    }, 1500);
  };

  if (isBooked) {
    return (
      <div className="min-h-screen pt-28 pb-20 flex items-center justify-center px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full text-center bg-stone-900 border border-amber-500/20 p-12"
        >
          <div className="flex justify-center mb-8">
            <CheckCircle2 size={64} className="text-amber-500" />
          </div>
          <h2 className="text-3xl font-serif mb-4">Table Reserved</h2>
          <p className="text-stone-400 mb-8 leading-relaxed font-light">
            Thank you for choosing Lumière. A confirmation email has been sent to you. We look forward to hosting you for an unforgettable evening.
          </p>
          <button 
            onClick={() => setIsBooked(false)}
            className="w-full bg-amber-600 text-white py-4 uppercase tracking-[0.2em] text-sm hover:bg-amber-700 transition-all"
          >
            Make Another Booking
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1765360773028-6affda725695?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwdGFibGUlMjBzZXR0aW5nJTIwbHV4dXJ5fGVufDF8fHx8MTc3MTQ5Mzg5NHww&ixlib=rb-4.1.0&q=80&w=1080"
            className="w-full h-full object-cover brightness-[0.2]"
            alt="Dining table"
          />
        </div>
        <div className="relative z-10 text-center">
          <span className="text-amber-500 uppercase tracking-[0.5em] text-sm mb-4 block">Private Dining</span>
          <h1 className="text-5xl md:text-7xl font-serif text-white">Reservations</h1>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <div className="mb-12">
            <h2 className="text-3xl font-serif mb-6">Reservation Policy</h2>
            <div className="space-y-6 text-stone-400 font-light leading-relaxed">
              <p>
                To provide our guests with the most exceptional service, we accept reservations up to 60 days in advance. For parties of 6 or more, please contact our events team directly.
              </p>
              <div className="flex gap-4 items-start">
                <Star className="text-amber-500 shrink-0 mt-1" size={18} />
                <p><span className="text-stone-200 font-medium">Dress Code:</span> Elegant evening attire is required. No shorts, athletic wear, or open-toed shoes for gentlemen.</p>
              </div>
              <div className="flex gap-4 items-start">
                <Clock className="text-amber-500 shrink-0 mt-1" size={18} />
                <p><span className="text-stone-200 font-medium">Grace Period:</span> We hold tables for 15 minutes past the reservation time.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="p-8 bg-stone-900/50 border border-white/5">
              <h4 className="text-amber-500 uppercase tracking-widest text-[10px] mb-2">Dinner Service</h4>
              <p className="text-stone-300 font-serif italic text-lg">Daily 17:00 - 22:00</p>
            </div>
            <div className="p-8 bg-stone-900/50 border border-white/5">
              <h4 className="text-amber-500 uppercase tracking-widest text-[10px] mb-2">Weekend Brunch</h4>
              <p className="text-stone-300 font-serif italic text-lg">Sat & Sun 11:00 - 15:00</p>
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-stone-900 p-10 md:p-14 border border-white/10 relative"
        >
          <div className="absolute -top-10 -right-10 w-32 h-32 border-t border-r border-amber-500/20 md:block hidden" />
          
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-stone-500">Date</label>
                <div className="relative">
                  <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-500/50" size={16} />
                  <input required type="date" className="w-full bg-stone-800 border border-white/5 px-10 py-4 text-sm focus:border-amber-500/50 outline-none" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-stone-500">Time</label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-500/50" size={16} />
                  <select required className="w-full bg-stone-800 border border-white/5 px-10 py-4 text-sm focus:border-amber-500/50 outline-none appearance-none">
                    <option>18:00</option>
                    <option>18:30</option>
                    <option>19:00</option>
                    <option>19:30</option>
                    <option>20:00</option>
                    <option>20:30</option>
                    <option>21:00</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-stone-500">Guests</label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-500/50" size={16} />
                <select required className="w-full bg-stone-800 border border-white/5 px-10 py-4 text-sm focus:border-amber-500/50 outline-none appearance-none">
                  <option>2 People</option>
                  <option>3 People</option>
                  <option>4 People</option>
                  <option>5 People</option>
                  <option>6 People</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-stone-500">Full Name</label>
              <input required type="text" placeholder="Enter your name" className="w-full bg-stone-800 border border-white/5 px-4 py-4 text-sm focus:border-amber-500/50 outline-none" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-stone-500">Email Address</label>
                <input required type="email" placeholder="email@example.com" className="w-full bg-stone-800 border border-white/5 px-4 py-4 text-sm focus:border-amber-500/50 outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-stone-500">Phone Number</label>
                <input required type="tel" placeholder="+1 (555) 000-0000" className="w-full bg-stone-800 border border-white/5 px-4 py-4 text-sm focus:border-amber-500/50 outline-none" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-stone-500">Special Requests (Optional)</label>
              <textarea rows={3} placeholder="Dietary restrictions, anniversary, etc." className="w-full bg-stone-800 border border-white/5 px-4 py-4 text-sm focus:border-amber-500/50 outline-none resize-none" />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-amber-600 text-white py-5 uppercase tracking-[0.3em] text-sm font-bold hover:bg-amber-700 transition-all flex items-center justify-center gap-3"
            >
              {loading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                />
              ) : "Confirm Reservation"}
            </button>
          </form>
        </motion.div>
      </section>
    </div>
  );
}
