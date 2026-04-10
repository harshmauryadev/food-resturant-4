import Gallery from '@/src/components/Gallery';
import PageHeader from '@/src/components/PageHeader';
import { motion } from 'motion/react';

export default function GalleryPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <PageHeader 
        title="Our Gallery" 
        subtitle="Visual Journey" 
        backgroundImage="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=2000"
      />
      <Gallery hideHeader />
    </motion.div>
  );
}
