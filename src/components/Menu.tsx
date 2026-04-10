import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Star } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useCart } from '@/src/context/CartContext';

const categories = ['All', 'Veg', 'Non-Veg', 'Snacks', 'Drinks'];

const menuItems = [
  {
    id: 1,
    name: "Paneer Butter Masala",
    price: "₹280",
    category: "Veg",
    rating: 4.8,
    desc: "Creamy tomato gravy with soft paneer cubes and butter.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 2,
    name: "Chicken Tikka",
    price: "₹350",
    category: "Non-Veg",
    rating: 4.9,
    desc: "Spiced yogurt marinated chicken grilled to perfection.",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 3,
    name: "Crispy Corn",
    price: "₹180",
    category: "Snacks",
    rating: 4.5,
    desc: "Golden fried sweet corn tossed with spices and herbs.",
    image: "https://images.unsplash.com/photo-1774428755120-e1b2d2f208fe?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 4,
    name: "Masala Chai",
    price: "₹40",
    category: "Drinks",
    rating: 4.7,
    desc: "Traditional Indian tea brewed with aromatic spices.",
    image: "https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 5,
    name: "Dal Makhani",
    price: "₹240",
    category: "Veg",
    rating: 4.9,
    desc: "Slow-cooked black lentils with cream and butter.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 6,
    name: "Mutton Rogan Josh",
    price: "₹450",
    category: "Non-Veg",
    rating: 5.0,
    desc: "Tender mutton cooked in a rich, spicy Kashmiri gravy.",
    image: "https://images.unsplash.com/photo-1710091692253-a31df7ba2a6d?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 7,
    name: "Veg Manchurian",
    price: "₹220",
    category: "Snacks",
    rating: 4.6,
    desc: "Deep-fried veg balls in a tangy soy-based sauce.",
    image: "https://images.unsplash.com/photo-1682622110433-65513a55d7da?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 8,
    name: "Fresh Lime Soda",
    price: "₹80",
    category: "Drinks",
    rating: 4.4,
    desc: "Refreshing soda with fresh lime juice and mint.",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600"
  }
];

export default function Menu({ hideHeader = false }: { hideHeader?: boolean }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const { addToCart } = useCart();

  const filteredItems = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className={cn("py-24 bg-background", hideHeader && "pt-12")}>
      <div className="max-w-7xl mx-auto px-6">
        {!hideHeader && (
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Our Menu</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Delicious Dishes for You</h2>
              <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
            </motion.div>
          </div>
        )}

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-8 py-2.5 rounded-full text-sm font-semibold transition-all duration-300",
                activeCategory === cat 
                  ? "bg-primary text-white shadow-lg shadow-primary/20" 
                  : "bg-white text-foreground/60 hover:bg-gray-100 border border-gray-100"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100"
              >
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                    <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                    <span className="text-xs font-bold">{item.rating}</span>
                  </div>
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button 
                      onClick={() => addToCart(item)}
                      className="bg-white text-primary p-3 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                    >
                      <ShoppingCart className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-lg group-hover:text-primary transition-colors">{item.name}</h4>
                    <span className="text-primary font-bold">{item.price}</span>
                  </div>
                  <p className="text-sm text-foreground/60 line-clamp-2 mb-4">
                    {item.desc}
                  </p>
                  <button 
                    onClick={() => addToCart(item)}
                    className="w-full py-2.5 rounded-xl border border-primary/20 text-primary text-sm font-bold hover:bg-primary hover:text-white transition-all active:scale-95"
                  >
                    Add to Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="text-center mt-16">
          <button className="bg-primary text-white px-10 py-4 rounded-full font-bold hover:bg-primary/90 transition-all shadow-xl shadow-primary/20">
            View Full Menu
          </button>
        </div>
      </div>
    </section>
  );
}
