import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const navVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.5, 
      staggerChildren: 0.1 
    } 
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0 }
};

const Header: React.FC = () => {
  return (
    <motion.nav 
      initial="hidden"
      animate="visible"
      variants={navVariants}
      className="flex justify-between items-center px-4 md:px-8 py-6 md:py-8 max-w-7xl mx-auto text-black relative z-50"
    >
      
      <motion.div 
        variants={itemVariants}
        whileHover={{ scale: 1.05 }}
        className="text-xl font-black tracking-tighter cursor-pointer"
      >
        DEVLP.ME
      </motion.div>
      
      <div className="hidden md:flex items-center gap-10">
        {['Home', 'About', 'Portfolio', 'Blog'].map((item) => (
          <motion.a 
            key={item}
            href="#" 
            variants={itemVariants}
            whileHover={{ scale: 1.1, color: "#bef264" }}
            whileTap={{ scale: 0.95 }}
            className="text-sm font-bold uppercase tracking-tight transition-colors"
          >
            {item}
          </motion.a>
        ))}
      </div>


      <motion.button 
        variants={itemVariants}
        whileHover="hover"
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 border border-black rounded-full px-5 py-2.5 md:px-7 md:py-2.5 text-xs md:text-sm font-bold hover:bg-black hover:text-white transition-colors"
      >
        <motion.div 
          variants={{ hover: { x: 2, y: -2 } }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          <ArrowUpRight className="w-4 h-4" />
        </motion.div>
        Start Project
      </motion.button>
    </motion.nav>
  );
};

export default Header;