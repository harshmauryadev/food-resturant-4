import { motion } from 'motion/react';
import { Calendar, Phone, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ReservationCTA() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-foreground rounded-[4rem] p-12 md:p-20 text-white relative overflow-hidden shadow-2xl"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:40px_40px]" />
          </div>

          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 leading-tight">
                Ready to Experience <br />
                <span className="text-accent">The Tradition?</span>
              </h2>
              <p className="text-lg text-white/60 mb-10 max-w-md">
                Book your table today and embark on a culinary journey like no other. 
                We recommend making reservations at least 24 hours in advance.
              </p>
              <div className="flex flex-wrap gap-6">
                <Link 
                  to="/contact"
                  className="bg-primary text-white px-10 py-5 rounded-2xl font-bold flex items-center gap-3 hover:bg-primary/90 transition-all shadow-xl shadow-primary/20"
                >
                  Book a Table <Calendar className="w-5 h-5" />
                </Link>
                <a 
                  href="tel:+919876543210"
                  className="bg-white/10 text-white px-10 py-5 rounded-2xl font-bold flex items-center gap-3 hover:bg-white/20 transition-all border border-white/10"
                >
                  Call Us <Phone className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1508424757105-b6d5ad9329d0?auto=format&fit=crop&q=80&w=400" 
                    alt="Dining"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
                <motion.div
                  animate={{ y: [0, 20, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 mt-12"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=400" 
                    alt="Interior"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </div>
              
              {/* Floating badge */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-foreground p-6 rounded-full shadow-2xl font-bold text-center rotate-12">
                <p className="text-2xl">10%</p>
                <p className="text-[10px] uppercase tracking-widest">Off on first <br /> booking</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
