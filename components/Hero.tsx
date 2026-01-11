import React from 'react';
import { Phone, Twitter, Instagram, Facebook } from 'lucide-react';
import { motion } from 'framer-motion';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } }
};

const staggerContainer = {
  visible: { transition: { staggerChildren: 0.1 } }
};

const Hero: React.FC = () => {
  return (
    <section className="relative px-4 md:px-8 pt-12 md:pt-20 pb-20 md:pb-32 max-w-7xl mx-auto flex flex-col md:flex-row items-start justify-between">

      <motion.div 
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="hidden md:flex flex-col items-center gap-4 text-black mr-12 mt-10"
      >
        {[Twitter, Instagram, Facebook].map((Icon, i) => (
          <motion.div key={i} whileHover={{ scale: 1.2, color: "#bef264" }} whileTap={{ scale: 0.9 }}>
            <Icon className="w-5 h-5 cursor-pointer transition-colors" />
          </motion.div>
        ))}
        <motion.div 
            initial={{ height: 0 }} 
            animate={{ height: 48 }} 
            transition={{ delay: 1, duration: 0.5 }}
            className="w-px bg-black mt-2" 
        />
        <span className="rotate-90 text-[10px] uppercase font-bold tracking-widest mt-10 whitespace-nowrap origin-center">
          @williamrey
        </span>
      </motion.div>

      <motion.div 
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="flex-1 w-full"
      >
        <div className="overflow-hidden">
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-8xl font-semibold leading-tight md:leading-snug tracking-wide mb-10 md:mb-16 text-black">
            Trusted <span className="text-boxed">Partner</span> for<br className="hidden md:block" />
            Your Website <span className="text-boxed">Develop.</span>
            </motion.h1>
        </div>

        <motion.div variants={fadeInUp} className="flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-12 max-w-4xl">
          <p className="text-black font-medium text-lg leading-snug max-w-md">
            Building the worlds best marketing websites for over a decade.
            Your trusted partner for strategy, design, and dev.
          </p>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 border border-black rounded-full px-8 py-3.5 group hover:bg-black hover:text-white transition-all whitespace-nowrap w-full md:w-auto justify-center"
          >
            <div className="p-1.5 border border-black rounded-full group-hover:border-white transition-all">
              <Phone className="w-4 h-4" />
            </div>
            <span className="font-bold text-sm uppercase tracking-tight">Schedule a Call</span>
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;