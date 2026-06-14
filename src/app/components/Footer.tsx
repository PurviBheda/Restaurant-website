import { Link } from "react-router";
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-stone-950 pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        {/* Brand */}
        <div className="flex flex-col gap-6">
          <span className="text-3xl font-serif tracking-widest text-amber-500">LUMIÈRE</span>
          <p className="text-stone-400 leading-relaxed font-light italic">
            "A culinary journey through light and shadow, crafted with passion and precision."
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-stone-500 hover:text-amber-500 transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-stone-500 hover:text-amber-500 transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-stone-500 hover:text-amber-500 transition-colors"><Twitter size={20} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-amber-500/80 uppercase tracking-[0.2em] text-sm mb-6">Navigation</h4>
          <ul className="flex flex-col gap-4">
            <li><Link to="/" className="text-stone-400 hover:text-white transition-colors text-sm">Home</Link></li>
            <li><Link to="/menu" className="text-stone-400 hover:text-white transition-colors text-sm">Our Menu</Link></li>
            <li><Link to="/booking" className="text-stone-400 hover:text-white transition-colors text-sm">Reservations</Link></li>
            <li><Link to="/auth" className="text-stone-400 hover:text-white transition-colors text-sm">Members Area</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-amber-500/80 uppercase tracking-[0.2em] text-sm mb-6">Inquiry</h4>
          <ul className="flex flex-col gap-4">
            <li className="flex items-center gap-3 text-stone-400 text-sm italic">
              <Phone size={14} className="text-amber-500" /> +1 (555) 888-9900
            </li>
            <li className="flex items-center gap-3 text-stone-400 text-sm italic">
              <Mail size={14} className="text-amber-500" /> dining@lumiere.com
            </li>
            <li className="flex items-start gap-3 text-stone-400 text-sm italic">
              <MapPin size={14} className="text-amber-500 mt-1" /> 1222 Elysian Fields Ave,<br />New Orleans, LA 70117
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h4 className="text-amber-500/80 uppercase tracking-[0.2em] text-sm mb-6">Hours</h4>
          <ul className="flex flex-col gap-3">
            <li className="flex justify-between text-sm">
              <span className="text-stone-500">Mon - Thu</span>
              <span className="text-stone-300">17:00 - 22:00</span>
            </li>
            <li className="flex justify-between text-sm">
              <span className="text-stone-500">Fri - Sat</span>
              <span className="text-stone-300">17:00 - 00:00</span>
            </li>
            <li className="flex justify-between text-sm">
              <span className="text-stone-500">Sunday</span>
              <span className="text-stone-300">12:00 - 21:00</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-stone-600 text-xs uppercase tracking-widest">
          © 2026 LUMIÈRE RESTAURANT GROUP. ALL RIGHTS RESERVED.
        </p>
        <div className="flex gap-8">
          <a href="#" className="text-stone-600 hover:text-stone-400 text-[10px] uppercase tracking-[0.2em]">Privacy Policy</a>
          <a href="#" className="text-stone-600 hover:text-stone-400 text-[10px] uppercase tracking-[0.2em]">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
