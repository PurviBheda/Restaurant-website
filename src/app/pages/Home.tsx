import { motion } from "motion/react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ArrowRight, Star, Clock, Utensils } from "lucide-react";

export function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1769773297747-bd00e31b33aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmaW5lJTIwZGluaW5nJTIwcmVzdGF1cmFudCUyMGludGVyaW9yfGVufDF8fHx8MTc3MTQ5MjQyMnww&ixlib=rb-4.1.0&q=80&w=1080"
            className="w-full h-full object-cover brightness-[0.4]"
            alt="Luxury restaurant interior"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="text-amber-500 uppercase tracking-[0.5em] text-sm mb-6 block">Experience Perfection</span>
            <h1 className="text-5xl md:text-8xl font-serif mb-8 leading-tight">
              The Art of <br /> <span className="text-stone-100 italic">Fine Dining</span>
            </h1>
            <p className="text-stone-300 text-lg mb-10 font-light leading-relaxed max-w-lg">
              Indulge in an extraordinary culinary journey where every dish is a masterpiece and every moment is illuminated by sophistication.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link to="/booking" className="bg-amber-600 text-white px-10 py-5 uppercase tracking-[0.2em] text-sm hover:bg-amber-700 transition-all flex items-center justify-center gap-3">
                Reserve a Table <ArrowRight size={16} />
              </Link>
              <Link to="/menu" className="border border-stone-500 text-white px-10 py-5 uppercase tracking-[0.2em] text-sm hover:bg-white hover:text-black transition-all flex items-center justify-center">
                Explore Menu
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <span className="text-stone-500 text-[10px] uppercase tracking-[0.3em] vertical-rl">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-amber-500 to-transparent"></div>
        </motion.div>
      </section>

      {/* Featured Dishes Section */}
      <section className="py-32 bg-stone-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-amber-500 uppercase tracking-[0.3em] text-xs mb-4 block underline underline-offset-8 decoration-amber-500/30">Curated Selection</span>
            <h2 className="text-4xl md:text-5xl font-serif">Seasonal Signature Dishes</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Smoked Scallops",
                desc: "Wild-caught scallops, applewood smoke, parsnip purée, truffle oil.",
                price: "$48",
                img: "https://images.unsplash.com/photo-1616671276441-2f2c277b8bf9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwcGxhdGVkJTIwZGlzaCUyMG1pY2hlbGluJTIwc3RhcnxlbnwxfHx8fDE3NzE0OTM4OTR8MA"
              },
              {
                title: "Glazed Seabass",
                desc: "Honey-miso glaze, baby bok choy, ginger-lemongrass infusion.",
                price: "$56",
                img: "https://images.unsplash.com/photo-1676300185004-c31cf62d3bc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwc2VhZm9vZCUyMGRpc2glMjBnb3VybWV0fGVufDF8fHx8MTc3MTQ5Mzg5NHww"
              },
              {
                title: "The Velvet Sphere",
                desc: "Valrhona dark chocolate, gold leaf, raspberry reduction.",
                price: "$32",
                img: "https://images.unsplash.com/photo-1765268811766-aaa41dac9dbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBkZXNzZXJ0JTIwcGxhdGUlMjBnb3VybWV0fGVufDF8fHx8MTc3MTQ5Mzg5NHww"
              }
            ].map((dish, idx) => (
              <motion.div 
                key={dish.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="aspect-[4/5] overflow-hidden mb-6 relative">
                  <ImageWithFallback
                    src={dish.img}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    alt={dish.title}
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                  <div className="absolute top-4 right-4 bg-amber-600/90 text-white px-3 py-1 text-sm font-serif">{dish.price}</div>
                </div>
                <h3 className="text-xl font-serif mb-2 group-hover:text-amber-500 transition-colors">{dish.title}</h3>
                <p className="text-stone-500 text-sm italic leading-relaxed">{dish.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats/Highlight Section */}
      <section className="py-24 border-y border-white/5 bg-stone-900/50">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12">
          <div className="text-center">
            <Star className="text-amber-500 mx-auto mb-4" size={24} />
            <h4 className="text-3xl font-serif mb-1 italic">3 Stars</h4>
            <p className="text-stone-500 text-[10px] uppercase tracking-widest">Michelin Rated</p>
          </div>
          <div className="text-center">
            <Clock className="text-amber-500 mx-auto mb-4" size={24} />
            <h4 className="text-3xl font-serif mb-1 italic">15 Years</h4>
            <p className="text-stone-500 text-[10px] uppercase tracking-widest">Of Culinary Excellence</p>
          </div>
          <div className="text-center">
            <Utensils className="text-amber-500 mx-auto mb-4" size={24} />
            <h4 className="text-3xl font-serif mb-1 italic">World Class</h4>
            <p className="text-stone-500 text-[10px] uppercase tracking-widest">Professional Chefs</p>
          </div>
          <div className="text-center">
            <Star className="text-amber-500 mx-auto mb-4" size={24} />
            <h4 className="text-3xl font-serif mb-1 italic">Top 100</h4>
            <p className="text-stone-500 text-[10px] uppercase tracking-widest">Global Restaurants</p>
          </div>
        </div>
      </section>

      {/* CTA Reservation Section */}
      <section className="relative py-40 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1765360773028-6affda725695?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwdGFibGUlMjBzZXR0aW5nJTIwbHV4dXJ5fGVufDF8fHx8MTc3MTQ5Mzg5NHww&ixlib=rb-4.1.0&q=80&w=1080"
            className="w-full h-full object-cover brightness-[0.3]"
            alt="Table setting"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-serif mb-10 leading-tight">Secure Your Private <br /><span className="italic text-amber-500">Fine Dining</span> Experience</h2>
            <p className="text-stone-300 text-lg mb-12 font-light">
              Limited availability for our nightly tasting menu. We recommend booking at least 14 days in advance to ensure your preferred time.
            </p>
            <Link to="/booking" className="inline-block bg-white text-black px-12 py-6 uppercase tracking-[0.3em] text-sm hover:bg-amber-500 hover:text-white transition-all font-semibold">
              Book Your Table Now
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
