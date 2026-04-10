import Menu from '@/src/components/Menu';
import PageHeader from '@/src/components/PageHeader';
import { motion } from 'motion/react';

export default function MenuPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <PageHeader 
        title="Our Menu" 
        subtitle="Delicious Flavors" 
        backgroundImage="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=2000"
      />
      <Menu hideHeader />
    </motion.div>
  );
}
