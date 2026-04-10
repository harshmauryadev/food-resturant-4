import { motion } from 'motion/react';
import { Utensils, Truck, Calendar, Users } from 'lucide-react';

const services = [
  {
    icon: Utensils,
    title: "Fine Dining",
    desc: "Experience luxury dining with our curated atmosphere and premium service."
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    desc: "Get your favorite Khamaria flavors delivered hot and fresh to your doorstep."
  },
  {
    icon: Calendar,
    title: "Private Events",
    desc: "Host your special moments with us. We cater to weddings, birthdays, and more."
  },
  {
    icon: Users,
    title: "Group Catering",
    desc: "Large scale catering solutions for corporate events and family gatherings."
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group text-center"
            >
              <div className="w-20 h-20 bg-secondary mx-auto rounded-3xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:rotate-12 transition-all duration-500 shadow-lg shadow-black/5">
                <service.icon className="w-10 h-10 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-serif font-bold mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
