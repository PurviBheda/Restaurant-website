import { Link, useLocation } from "react-router";
import { ShoppingBag, Calendar, User, Menu as MenuIcon, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: "Home", href: "/" },
    { name: "Menu", href: "/menu" },
    { name: "Reservation", href: "/booking" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl font-serif tracking-widest text-amber-500">LUMIÈRE</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={`text-sm tracking-[0.2em] uppercase transition-colors hover:text-amber-500 ${
                isActive(link.href) ? "text-amber-500" : "text-stone-300"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/menu" className="relative text-stone-300 hover:text-amber-500 transition-colors">
            <ShoppingBag size={20} />
            <span className="absolute -top-2 -right-2 bg-amber-600 text-[10px] w-4 h-4 rounded-full flex items-center justify-center text-white">2</span>
          </Link>
          <Link to="/auth" className="flex items-center gap-2 px-6 py-2 border border-amber-500/30 text-amber-500 hover:bg-amber-500 hover:text-black transition-all text-sm uppercase tracking-widest">
            <User size={16} />
            Sign In
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-amber-500"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-0 right-0 bg-black border-b border-white/10 py-8 px-6 flex flex-col gap-6 md:hidden"
          >
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-lg uppercase tracking-widest ${
                  isActive(link.href) ? "text-amber-500" : "text-stone-300"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex flex-col gap-4 pt-4 border-t border-white/10">
              <Link to="/menu" className="flex items-center gap-3 text-stone-300">
                <ShoppingBag size={20} /> Cart (2 items)
              </Link>
              <Link to="/auth" className="flex items-center gap-3 text-stone-300">
                <User size={20} /> Login / Register
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
