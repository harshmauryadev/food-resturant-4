import { motion } from 'motion/react';
import { ChefHat, Leaf, Clock, Award } from 'lucide-react';

const features = [
  {
    icon: ChefHat,
    title: "Expert Chefs",
    desc: "Our culinary masters bring decades of experience in traditional Khamaria cuisine."
  },
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    desc: "We source our produce daily from local farmers to ensure the highest quality."
  },
  {
    icon: Clock,
    title: "Fast Service",
    desc: "Enjoy your meal without the long wait, served with warmth and efficiency."
  },
  {
    icon: Award,
    title: "Award Winning",
    desc: "Recognized as the best traditional restaurant in the region for 3 years running."
  }
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1000" 
                alt="Restaurant Interior"
                className="w-full h-[600px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-secondary rounded-3xl -z-0" />
            <div className="absolute -top-10 -left-10 w-40 h-40 border-4 border-primary/20 rounded-full -z-0" />
            
            <div className="absolute bottom-10 left-10 z-20 bg-white p-6 rounded-2xl shadow-xl max-w-[240px]">
              <p className="text-primary font-serif italic text-lg mb-2">"The soul of Khamaria on every plate."</p>
              <p className="text-sm text-foreground/60">— Founder, Taste of Khamaria</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight">
              A Legacy of Flavor and <br />
              <span className="text-primary">Traditional Craft</span>
            </h2>
            <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
              Founded in 2010, Taste of Khamaria began as a small family kitchen with a simple mission: 
              to preserve and share the rich culinary heritage of our region. Every spice we blend 
              and every dish we serve tells a story of tradition, passion, and local pride.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8">
              {features.map((feature, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-1">{feature.title}</h4>
                    <p className="text-sm text-foreground/60 leading-snug">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-12 border-b-2 border-primary text-primary font-bold pb-1 hover:text-primary/80 hover:border-primary/80 transition-all">
              Learn More About Our Heritage
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
