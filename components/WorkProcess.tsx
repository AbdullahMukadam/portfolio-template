import React from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const ProcessCard: React.FC<{ title: string; desc: string; accent?: boolean }> = ({ title, desc, accent }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className={`p-6 md:p-10 rounded-xl border border-gray-800 flex flex-col gap-4 md:gap-8 ${accent ? 'bg-[#bef264] text-black md:rotate-3' : 'bg-white/[8%] text-white'} group transition-colors`}
  >
    <div className="flex justify-between items-center">
      <span className={`px-3 py-1 md:px-5 md:py-2 rounded-full text-[10px] md:text-xs font-black uppercase tracking-widest ${accent ? 'bg-black text-white' : 'bg-[#C5FFEE] text-black'}`}>
        {title}
      </span>
      <motion.button className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest opacity-80 ${accent ? 'text-black' : 'text-white'}`}>
        <span className="hidden md:inline">Read More</span> 
        <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 400 }}>
             <ArrowRight className="w-3 h-3" />
        </motion.div>
      </motion.button>
    </div>
    <p className={`leading-relaxed font-medium text-sm md:text-base ${accent ? 'text-black/70' : 'text-gray-400'}`}>
      {desc}
    </p>
  </motion.div>
);

const WorkProcess: React.FC = () => {
  return (
    <section className="px-4 py-12 md:px-8 md:py-24 max-w-7xl mx-auto bg-black rounded-3xl md:rounded-[4rem]">
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="flex items-center gap-2 mb-8 md:mb-12 border border-gray-700 w-fit px-4 py-2 md:px-5 md:py-2 rounded-full text-[10px] font-bold uppercase tracking-widest text-white"
      >
        <ArrowDown className="w-3 h-3" />
        Work Process
      </motion.div>

      <motion.h2 
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        className="text-4xl md:text-8xl font-semibold mb-12 md:mb-24 text-center tracking-wide text-white"
      >
        My Work Process
      </motion.h2>

      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6"
      >
        {[
            { title: "Discovery", desc: "We start every new client interaction with an in-depth discovery call.", accent: false },
            { title: "Strategy", desc: "Every end-to-end project of ours begins with a bespoke pre-build strategy.", accent: true },
            { title: "Design", desc: "After we have a comprehensive understanding of your brand, we'll be ready to move onto design.", accent: false },
            { title: "Build", desc: "We're here to apply our trusted development process to your project.", accent: false }
        ].map((item, idx) => (
             <motion.div key={idx} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}>
                <ProcessCard title={item.title} desc={item.desc} accent={item.accent} />
             </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default WorkProcess;