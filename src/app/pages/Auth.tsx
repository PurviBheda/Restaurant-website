import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Lock, User, ArrowRight, Github, Chrome } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success(isLogin ? "Welcome back to Lumière" : "Account created successfully");
      navigate("/");
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-28 pb-20 flex items-center justify-center px-6 bg-[#0a0a0a]">
      <div className="max-w-4xl w-full flex flex-col md:flex-row shadow-2xl overflow-hidden border border-white/5">
        {/* Left Side: Image/Branding */}
        <div className="hidden md:flex md:w-1/2 relative bg-stone-900 flex-col justify-end p-12 overflow-hidden">
          <div className="absolute inset-0 opacity-40">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1759521296144-fe6f2d2dc769?auto=format&fit=crop&q=80&w=800" 
              className="w-full h-full object-cover" 
              alt="Chef"
            />
          </div>
          <div className="relative z-10">
            <span className="text-amber-500 uppercase tracking-[0.4em] text-xs mb-4 block">Exclusive Membership</span>
            <h2 className="text-4xl font-serif text-white mb-6">Join the Circle <br />of Excellence</h2>
            <p className="text-stone-300 font-light leading-relaxed italic">
              "Experience priority reservations, exclusive tasting events, and personalized service tailored to your palate."
            </p>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="w-full md:w-1/2 bg-stone-950 p-10 md:p-14">
          <div className="mb-10">
            <h1 className="text-3xl font-serif mb-2">{isLogin ? "Member Login" : "Create Account"}</h1>
            <p className="text-stone-500 text-sm">
              {isLogin ? "Enter your credentials to access your account" : "Begin your journey with Lumière today"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <AnimatePresence mode="wait">
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-2"
                >
                  <label className="text-[10px] uppercase tracking-widest text-stone-500">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-600" size={16} />
                    <input required type="text" placeholder="John Doe" className="w-full bg-stone-900 border border-white/5 px-10 py-4 text-sm focus:border-amber-500/50 outline-none transition-colors" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-stone-500">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-600" size={16} />
                <input required type="email" placeholder="email@example.com" className="w-full bg-stone-900 border border-white/5 px-10 py-4 text-sm focus:border-amber-500/50 outline-none transition-colors" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-[10px] uppercase tracking-widest text-stone-500">Password</label>
                {isLogin && <button type="button" className="text-[10px] uppercase tracking-widest text-amber-500 hover:text-amber-400">Forgot?</button>}
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-600" size={16} />
                <input required type="password" placeholder="••••••••" className="w-full bg-stone-900 border border-white/5 px-10 py-4 text-sm focus:border-amber-500/50 outline-none transition-colors" />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-amber-600 text-white py-5 uppercase tracking-[0.3em] text-sm font-bold hover:bg-amber-700 transition-all flex items-center justify-center gap-3 mt-4"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  {isLogin ? "Sign In" : "Create Account"} <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          <div className="mt-10 pt-10 border-t border-white/5">
            <p className="text-center text-stone-600 text-xs uppercase tracking-widest mb-6">Or continue with</p>
            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 py-3 border border-white/5 hover:bg-white/5 transition-colors text-stone-400 text-xs uppercase tracking-widest">
                <Chrome size={14} /> Google
              </button>
              <button className="flex items-center justify-center gap-2 py-3 border border-white/5 hover:bg-white/5 transition-colors text-stone-400 text-xs uppercase tracking-widest">
                <Github size={14} /> Github
              </button>
            </div>
          </div>

          <p className="mt-10 text-center text-sm text-stone-500">
            {isLogin ? "Don't have an account?" : "Already a member?"}{" "}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-amber-500 hover:text-amber-400 font-medium transition-colors"
            >
              {isLogin ? "Join now" : "Log in"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
