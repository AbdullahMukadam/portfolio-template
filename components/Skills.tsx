import React from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, Atom, Codepen, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const SkillCard: React.FC<{ title: string; desc: string; icon: React.ReactNode; rotate?: string }> = ({ title, desc, icon, rotate }) => (
  <motion.div 
    variants={cardVariants}
    whileHover={{ y: -10, transition: { type: "spring", stiffness: 300 } }}
    className={`bg-white/[8%] border border-gray-800 p-8 md:p-10 rounded-3xl md:rounded-[2.5rem] flex-1 flex flex-col gap-6 transform ${rotate || ''}`}
  >
    <div className="text-white">
      <img className='w-[60px] h-[60px] md:w-[70px] md:h-[70px]' src="/ellipse.png" alt="icon bg" />
    </div>
    <h3 className="text-2xl md:text-3xl font-semibold text-white">{title}</h3>
    <p className="text-gray-400 leading-relaxed text-sm md:text-base">
      {desc}
    </p>
  </motion.div>
);

const Skills: React.FC = () => {
  return (
    <section className="px-4 py-12 md:px-8 md:py-20 max-w-7xl mx-auto bg-black rounded-3xl md:rounded-[4rem]">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-24">
        <div className="mb-8 md:mb-0">
          <motion.div 
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width:"190px", opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 mb-6 md:mb-8 border border-gray-700 w-[80px] px-4 py-2 md:px-5 md:py-2 rounded-full text-[10px] font-bold uppercase tracking-widest text-white whitespace-nowrap overflow-hidden"
          >
            <ArrowDown className="w-3 h-3" />
            Why Choose me
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black leading-tight md:leading-none tracking-tight text-white"
          >
            My Extensive<br />List of Skills
          </motion.h2>
        </div>

        <motion.div 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             className="block text-left md:text-right max-w-md w-full md:w-auto"
        >
          <p className="text-white/80 mb-8 text-sm md:text-base font-medium leading-relaxed border-b border-gray-800 md:border-white pb-6">
            Building the worlds best marketing. Your trusted partner for strategy, design, and dev.
          </p>
          <div className="flex justify-start md:justify-end gap-3 text-white">
            <motion.button whileHover={{ scale: 1.1, rotate: -10 }} className="p-3 md:p-4 border border-gray-700 rounded-full hover:bg-white hover:text-black transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </motion.button>
            <motion.button whileHover={{ scale: 1.1, rotate: 10 }} className="p-3 md:p-4 border border-gray-700 rounded-full hover:bg-white hover:text-black transition-colors">
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        transition={{ staggerChildren: 0.2 }}
        className="flex flex-col md:flex-row gap-6 mt-10"
      >
        <SkillCard title="HTML & CSS" desc="Duis aute irure dolor in reprehenderit in voluptate." icon={<Atom className="w-10 h-10" />} />
        <SkillCard title="Javascript" desc="Duis aute irure dolor in reprehenderit in voluptate." icon={<Codepen className="w-10 h-10" />} rotate="md:rotate-12" />
        <SkillCard title="Webflow" desc="Duis aute irure dolor in reprehenderit in voluptate." icon={<Globe className="w-10 h-10" />} />
      </motion.div>
    </section>
  );
};

export default Skills;