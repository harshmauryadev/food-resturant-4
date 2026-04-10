import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=2070"
          alt="Gourmet Food"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-primary uppercase bg-primary/10 rounded-full">
              Welcome to Taste of Khamaria
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-[1.1] mb-6 text-foreground">
              Authentic Taste of <br />
              <span className="text-accent italic">Khamaria</span>
            </h1>
            <p className="text-lg md:text-xl text-foreground/70 mb-10 leading-relaxed max-w-lg">
              Experience the flavors of tradition with our carefully crafted dishes, 
              made with locally sourced ingredients and age-old recipes.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link to="/menu" className="bg-primary text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 active:scale-95">
                View Menu <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="bg-white text-foreground px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-gray-50 transition-all border border-gray-200 active:scale-95">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Play className="w-4 h-4 text-primary fill-primary" />
                </div>
                Watch Story
              </button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-16 flex gap-12 border-t border-gray-200 pt-8"
          >
            <div>
              <p className="text-3xl font-serif font-bold text-foreground">15+</p>
              <p className="text-sm text-foreground/60 uppercase tracking-widest font-medium">Years Experience</p>
            </div>
            <div>
              <p className="text-3xl font-serif font-bold text-foreground">50+</p>
              <p className="text-sm text-foreground/60 uppercase tracking-widest font-medium">Unique Dishes</p>
            </div>
            <div>
              <p className="text-3xl font-serif font-bold text-foreground">4.9</p>
              <p className="text-sm text-foreground/60 uppercase tracking-widest font-medium">Customer Rating</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating element */}
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ 
          duration: 6, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute right-[-5%] bottom-[10%] hidden lg:block w-1/3 z-10"
      >
        <img 
          src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800" 
          alt="Floating Dish"
          className="rounded-full shadow-2xl border-[12px] border-white/30 backdrop-blur-sm"
          referrerPolicy="no-referrer"
        />
      </motion.div>
    </section>
  );
}
