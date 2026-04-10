import Hero from '@/src/components/Hero';
import SpecialDishes from '@/src/components/SpecialDishes';
import Testimonials from '@/src/components/Testimonials';
import Features from '@/src/components/Features';
import ChefSection from '@/src/components/ChefSection';
import ReservationCTA from '@/src/components/ReservationCTA';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      <Features />
      <ChefSection />
      <SpecialDishes />
      <ReservationCTA />
      <Testimonials />
    </motion.div>
  );
}
