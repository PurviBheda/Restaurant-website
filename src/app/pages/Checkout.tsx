import React, { useState } from "react";
import { motion } from "motion/react";
import { CreditCard, Lock, ShieldCheck, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router";

export function Checkout() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      toast.success("Payment successful!");
    }, 2000);
  };

  if (success) {
    return (
      <div className="min-h-screen pt-28 pb-20 flex items-center justify-center px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full text-center bg-stone-900 border border-green-500/20 p-12"
        >
          <div className="flex justify-center mb-8">
            <CheckCircle2 size={64} className="text-green-500" />
          </div>
          <h2 className="text-3xl font-serif mb-4">Payment Complete</h2>
          <p className="text-stone-400 mb-8 leading-relaxed font-light">
            Your order has been processed. Our kitchen has started preparing your gourmet selection. You will receive real-time updates on your delivery.
          </p>
          <button 
            onClick={() => navigate("/menu")}
            className="w-full bg-stone-100 text-black py-4 uppercase tracking-[0.2em] text-sm font-bold hover:bg-white transition-all"
          >
            Return to Menu
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-7">
          <h1 className="text-4xl font-serif mb-12">Secure Checkout</h1>
          
          <form onSubmit={handlePay} className="space-y-10">
            {/* Billing Section */}
            <section>
              <h2 className="text-amber-500 uppercase tracking-widest text-xs mb-6 border-b border-white/5 pb-2">1. Billing Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input required placeholder="First Name" className="bg-stone-900 border border-white/5 px-4 py-4 text-sm focus:border-amber-500/50 outline-none" />
                <input required placeholder="Last Name" className="bg-stone-900 border border-white/5 px-4 py-4 text-sm focus:border-amber-500/50 outline-none" />
                <input required placeholder="Email Address" className="bg-stone-900 border border-white/5 px-4 py-4 text-sm focus:border-amber-500/50 outline-none md:col-span-2" />
                <input required placeholder="Delivery Address" className="bg-stone-900 border border-white/5 px-4 py-4 text-sm focus:border-amber-500/50 outline-none md:col-span-2" />
              </div>
            </section>

            {/* Payment Section */}
            <section>
              <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-2">
                <h2 className="text-amber-500 uppercase tracking-widest text-xs">2. Payment Method</h2>
                <div className="flex gap-2">
                  <div className="w-8 h-5 bg-stone-800 rounded opacity-50" />
                  <div className="w-8 h-5 bg-stone-800 rounded opacity-50" />
                  <div className="w-8 h-5 bg-stone-800 rounded opacity-50" />
                </div>
              </div>

              <div className="bg-stone-900 p-8 border border-white/10 rounded-sm">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-stone-500">Cardholder Name</label>
                    <input required type="text" placeholder="NAME ON CARD" className="w-full bg-stone-950 border border-white/5 px-4 py-4 text-sm focus:border-amber-500/50 outline-none tracking-widest" />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-stone-500">Card Number</label>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-600" size={16} />
                      <input required type="text" placeholder="0000 0000 0000 0000" className="w-full bg-stone-950 border border-white/5 px-10 py-4 text-sm focus:border-amber-500/50 outline-none tracking-[0.2em]" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-stone-500">Expiry Date</label>
                      <input required type="text" placeholder="MM / YY" className="w-full bg-stone-950 border border-white/5 px-4 py-4 text-sm focus:border-amber-500/50 outline-none text-center" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-stone-500">CVC</label>
                      <input required type="password" placeholder="•••" maxLength={3} className="w-full bg-stone-950 border border-white/5 px-4 py-4 text-sm focus:border-amber-500/50 outline-none text-center" />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-amber-600 text-white py-5 uppercase tracking-[0.3em] text-sm font-bold hover:bg-amber-700 transition-all flex items-center justify-center gap-3"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Complete Order <Lock size={14} />
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-6 text-stone-600 text-[10px] uppercase tracking-[0.2em]">
              <span className="flex items-center gap-1"><ShieldCheck size={12} /> SSL Encrypted</span>
              <span className="flex items-center gap-1"><ShieldCheck size={12} /> Secure Gateway</span>
              <span className="flex items-center gap-1"><ShieldCheck size={12} /> Fraud Protected</span>
            </div>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-5">
          <div className="bg-stone-900 p-10 border border-white/10 sticky top-32">
            <h3 className="text-2xl font-serif mb-8 border-b border-white/5 pb-4">Order Summary</h3>
            
            <div className="space-y-6 mb-10 max-h-[40vh] overflow-y-auto pr-4 scrollbar-hide">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-stone-800 shrink-0" />
                  <div>
                    <p className="text-sm text-stone-200">A5 Wagyu Ribeye</p>
                    <p className="text-xs text-stone-500">Qty: 1</p>
                  </div>
                </div>
                <span className="text-stone-300">$145.00</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-stone-800 shrink-0" />
                  <div>
                    <p className="text-sm text-stone-200">Gold Leaf Opera Cake</p>
                    <p className="text-xs text-stone-500">Qty: 2</p>
                  </div>
                </div>
                <span className="text-stone-300">$56.00</span>
              </div>
            </div>

            <div className="space-y-4 pt-6 border-t border-white/5">
              <div className="flex justify-between text-sm">
                <span className="text-stone-500">Subtotal</span>
                <span className="text-stone-300">$201.00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-stone-500">Service Fee (15%)</span>
                <span className="text-stone-300">$30.15</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-stone-500">Delivery</span>
                <span className="text-stone-300">$12.00</span>
              </div>
              <div className="flex justify-between text-xl font-serif pt-4 border-t border-white/5">
                <span className="text-stone-200">Total</span>
                <span className="text-amber-500">$243.15</span>
              </div>
            </div>

            <div className="mt-10 p-4 bg-amber-500/5 border border-amber-500/20 text-center">
              <p className="text-[10px] text-amber-500/80 uppercase tracking-widest leading-relaxed">
                By clicking "Complete Order", you agree to our terms of service and private dining delivery policies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
