import { motion } from 'motion/react';
import { Star, ArrowRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Link } from 'react-router-dom';

const specialDishes = [
  {
    id: 1,
    name: "Khamaria Special Thali",
    price: "₹550",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=800",
    desc: "A grand platter featuring 12 traditional dishes, including our signature dal, three types of bread, and local desserts."
  },
  {
    id: 2,
    name: "Smoked Butter Chicken",
    price: "₹420",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=800",
    desc: "Chicken tikka simmered in a rich tomato gravy, smoked with charcoal for that authentic dhaba flavor."
  },
  {
    id: 3,
    name: "Royal Mutton Biryani",
    price: "₹480",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Um95YWwlMjBNdXR0b24lMjBCaXJ5YW5pfGVufDB8fDB8fHww",
    desc: "Long-grain basmati rice layered with tender mutton and 21 secret spices, slow-cooked in a sealed clay pot."
  }
];

export default function SpecialDishes() {
  return (
    <section className="py-24 bg-secondary/30 relative overflow-hidden">
      {/* Decorative background shape */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Chef's Choice</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold">Our Signature Dishes</h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-foreground/60 max-w-md md:text-right">
              Hand-picked by our executive chef, these dishes represent the pinnacle of our culinary expertise and tradition.
            </p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {specialDishes.map((dish, idx) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group relative bg-white rounded-[2.5rem] p-4 shadow-xl shadow-black/5 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              <div className="relative h-80 rounded-[2rem] overflow-hidden mb-6">
                <img 
                  src={dish.image} 
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6 bg-accent text-white px-4 py-2 rounded-full font-bold shadow-lg">
                  {dish.price}
                </div>
                <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-sm p-3 rounded-2xl shadow-lg flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={cn("w-3 h-3", i < 4 ? "text-yellow-500 fill-yellow-500" : "text-gray-300")} />
                    ))}
                  </div>
                  <span className="text-xs font-bold">{dish.rating}</span>
                </div>
              </div>
              
              <div className="px-4 pb-4">
                <h3 className="text-2xl font-serif font-bold mb-3 group-hover:text-primary transition-colors">{dish.name}</h3>
                <p className="text-foreground/60 text-sm leading-relaxed mb-6">
                  {dish.desc}
                </p>
                <Link to="/contact" className="flex items-center gap-2 text-primary font-bold group/btn">
                  Book a Table 
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
