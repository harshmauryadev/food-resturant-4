import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Food Critic",
    content: "The best authentic food I've had in years. The Khamaria Special Thali is a must-try. The flavors are perfectly balanced and the service is impeccable.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=rahul"
  },
  {
    id: 2,
    name: "Priya Patel",
    role: "Regular Customer",
    content: "Taste of Khamaria has become our family's favorite spot for celebrations. The atmosphere is so warm and the staff makes you feel like royalty.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=priya"
  },
  {
    id: 3,
    name: "Amit Verma",
    role: "Local Guide",
    content: "If you're looking for real traditional taste, this is it. Their butter chicken is legendary. Highly recommend for anyone visiting the city.",
    rating: 4,
    avatar: "https://i.pravatar.cc/150?u=amit"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">What Our Guests Say</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-white p-10 rounded-[3rem] shadow-xl shadow-black/5 relative group hover:-translate-y-2 transition-all duration-500 border border-gray-50"
            >
              <div className="absolute top-8 right-10 text-primary/10 group-hover:text-primary/20 transition-colors">
                <Quote className="w-16 h-16 fill-current" />
              </div>
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < t.rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"}`} />
                ))}
              </div>

              <p className="text-foreground/70 italic leading-relaxed mb-8 relative z-10">
                "{t.content}"
              </p>

              <div className="flex items-center gap-4">
                <img 
                  src={t.avatar} 
                  alt={t.name} 
                  className="w-14 h-14 rounded-full border-2 border-primary/20"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-foreground">{t.name}</h4>
                  <p className="text-xs text-foreground/50 uppercase tracking-widest font-semibold">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
