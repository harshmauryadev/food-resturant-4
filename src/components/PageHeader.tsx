import { motion } from 'motion/react';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  backgroundImage: string;
}

export default function PageHeader({ title, subtitle, backgroundImage }: PageHeaderProps) {
  return (
    <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={backgroundImage}
          alt={title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-accent font-bold tracking-widest uppercase text-sm mb-4 block">
            {subtitle}
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-4">
            {title}
          </h1>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
