import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

export default function ChefSection() {
  return (
    <section className="py-24 bg-primary text-white overflow-hidden relative">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] border-[40px] border-white rounded-full" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] border-[60px] border-white rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl border-8 border-white/20">
              <img 
                src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&q=80&w=800" 
                alt="Executive Chef"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-accent p-8 rounded-[2rem] shadow-2xl hidden md:block">
              <p className="text-4xl font-serif font-bold">25+</p>
              <p className="text-xs uppercase tracking-widest font-bold opacity-80">Years of Culinary Excellence</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Quote className="w-16 h-16 text-accent mb-8 opacity-50" />
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight">
              Meet the Master Behind <br />
              <span className="text-accent italic">The Magic</span>
            </h2>
            <p className="text-xl text-white/80 mb-8 leading-relaxed italic">
              "Cooking is not just about recipes; it's about the soul of the ingredients 
              and the stories they tell. At Taste of Khamaria, we don't just serve food; 
              we serve memories wrapped in tradition."
            </p>
            <div className="mb-12">
              <h4 className="text-2xl font-serif font-bold text-accent">Chef Vikram Singh</h4>
              <p className="text-sm uppercase tracking-[0.2em] opacity-70">Executive Chef & Founder</p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 border-t border-white/20 pt-8">
              <div>
                <p className="text-3xl font-serif font-bold text-accent">100%</p>
                <p className="text-xs uppercase tracking-widest opacity-70">Natural Spices</p>
              </div>
              <div>
                <p className="text-3xl font-serif font-bold text-accent">Farm</p>
                <p className="text-xs uppercase tracking-widest opacity-70">To Table Concept</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
