import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus, ShoppingBag, X, Search } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { toast } from "sonner";
import { Link } from "react-router";

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
}

const MENU_DATA: MenuItem[] = [
  {
    id: 1,
    name: "Oyster Symphony",
    description: "Six premium oysters, shallot mignonette, lemon zest, caviar topper.",
    price: 38,
    category: "Appetizers",
    image: "https://images.unsplash.com/photo-1616671276441-2f2c277b8bf9?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 2,
    name: "Truffle Beef Carpaccio",
    description: "Thinly sliced wagyu beef, black truffle aioli, arugula, aged parmesan.",
    price: 34,
    category: "Appetizers",
    image: "https://images.unsplash.com/photo-1676300185004-c31cf62d3bc8?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 3,
    name: "Lobster Thermidor",
    description: "Poached lobster tail, creamy brandy sauce, gruyère crust.",
    price: 72,
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1616671276441-2f2c277b8bf9?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 4,
    name: "A5 Wagyu Ribeye",
    description: "10oz Miyazaki wagyu, roasted root vegetables, red wine reduction.",
    price: 145,
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1616671276441-2f2c277b8bf9?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 5,
    name: "Gold Leaf Opera Cake",
    description: "Layers of almond sponge, coffee buttercream, 24k gold leaf.",
    price: 28,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1765268811766-aaa41dac9dbe?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 6,
    name: "Yuzu Soufflé",
    description: "Lightly baked yuzu infused soufflé, white chocolate ganache.",
    price: 24,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1765268811766-aaa41dac9dbe?auto=format&fit=crop&q=80&w=400"
  }
];

export function Menu() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<{ item: MenuItem; quantity: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const categories = ["All", "Appetizers", "Main Course", "Desserts", "Beverages"];

  const filteredMenu = MENU_DATA.filter(item => 
    (activeCategory === "All" || item.category === activeCategory) &&
    (item.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.item.id === item.id);
      if (existing) {
        return prev.map(i => i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { item, quantity: 1 }];
    });
    toast.success(`${item.name} added to cart`);
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(i => i.item.id !== id));
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(i => {
      if (i.item.id === id) {
        const newQty = Math.max(1, i.quantity + delta);
        return { ...i, quantity: newQty };
      }
      return i;
    }));
  };

  const totalPrice = cart.reduce((sum, i) => sum + (i.item.price * i.quantity), 0);

  return (
    <div className="pt-28 pb-20 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <span className="text-amber-500 uppercase tracking-[0.3em] text-xs mb-2 block">The Experience</span>
            <h1 className="text-5xl font-serif">Menu Excellence</h1>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" size={18} />
              <input 
                type="text" 
                placeholder="Search dishes..."
                className="bg-stone-900 border border-white/10 px-10 py-3 text-sm focus:outline-none focus:border-amber-500/50 w-full sm:w-64"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="bg-amber-600 text-white px-6 py-3 flex items-center gap-3 text-sm uppercase tracking-widest hover:bg-amber-700 transition-all"
            >
              <ShoppingBag size={18} />
              Orders ({cart.reduce((a, b) => a + b.quantity, 0)})
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="flex gap-8 border-b border-white/5 mb-12 overflow-x-auto pb-4 scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-sm uppercase tracking-[0.2em] whitespace-nowrap pb-4 transition-all relative ${
                activeCategory === cat ? "text-amber-500" : "text-stone-500 hover:text-stone-300"
              }`}
            >
              {cat}
              {activeCategory === cat && (
                <motion.div layoutId="cat-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500" />
              )}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredMenu.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group bg-stone-900/40 border border-white/5 p-4 flex flex-col h-full"
              >
                <div className="aspect-square overflow-hidden mb-6 relative">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                    <button 
                      onClick={() => addToCart(item)}
                      className="w-full bg-white text-black py-3 uppercase tracking-widest text-xs font-bold hover:bg-amber-500 hover:text-white transition-colors"
                    >
                      Add to Order
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-serif text-stone-200">{item.name}</h3>
                  <span className="text-amber-500 font-serif">${item.price}</span>
                </div>
                <p className="text-stone-500 text-sm italic font-light leading-relaxed flex-grow">
                  {item.description}
                </p>
                <button 
                  onClick={() => addToCart(item)}
                  className="mt-6 md:hidden w-full border border-amber-500/30 text-amber-500 py-2 uppercase tracking-widest text-xs"
                >
                  Order Now
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-stone-950 z-[70] shadow-2xl border-l border-white/10 flex flex-col"
            >
              <div className="p-8 border-b border-white/10 flex justify-between items-center">
                <h2 className="text-2xl font-serif">Your Order</h2>
                <button onClick={() => setIsCartOpen(false)} className="text-stone-500 hover:text-white">
                  <X size={24} />
                </button>
              </div>

              <div className="flex-grow overflow-y-auto p-8 flex flex-col gap-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-stone-500 gap-4">
                    <ShoppingBag size={48} strokeWidth={1} />
                    <p className="uppercase tracking-[0.2em] text-sm">Your plate is empty</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.item.id} className="flex gap-4">
                      <div className="w-20 h-20 shrink-0">
                        <ImageWithFallback src={item.item.image} className="w-full h-full object-cover" alt={item.item.name} />
                      </div>
                      <div className="flex-grow">
                        <div className="flex justify-between mb-1">
                          <h4 className="font-serif text-stone-200">{item.item.name}</h4>
                          <span className="text-stone-400">${item.item.price * item.quantity}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-3 border border-white/10 px-2 py-1">
                            <button onClick={() => updateQuantity(item.item.id, -1)} className="text-stone-500 hover:text-amber-500"><Minus size={14} /></button>
                            <span className="text-sm w-4 text-center">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.item.id, 1)} className="text-stone-500 hover:text-amber-500"><Plus size={14} /></button>
                          </div>
                          <button onClick={() => removeFromCart(item.item.id)} className="text-[10px] uppercase tracking-widest text-red-800 hover:text-red-500">Remove</button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-8 border-t border-white/10 bg-stone-900/50">
                  <div className="flex justify-between mb-2">
                    <span className="text-stone-500 uppercase tracking-widest text-xs">Subtotal</span>
                    <span className="text-stone-300">${totalPrice}</span>
                  </div>
                  <div className="flex justify-between mb-6">
                    <span className="text-stone-500 uppercase tracking-widest text-xs">Service Fee (15%)</span>
                    <span className="text-stone-300">${(totalPrice * 0.15).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between mb-8">
                    <span className="text-stone-200 uppercase tracking-[0.2em] text-sm font-bold">Total</span>
                    <span className="text-amber-500 text-xl font-serif">${(totalPrice * 1.15).toFixed(2)}</span>
                  </div>
                  <Link 
                    to="/checkout"
                    onClick={() => setIsCartOpen(false)}
                    className="w-full bg-amber-600 text-white py-5 text-center block uppercase tracking-[0.3em] text-sm font-bold hover:bg-amber-700 transition-all"
                  >
                    Proceed to Payment
                  </Link>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
