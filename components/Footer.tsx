import React from 'react';
import { motion } from 'framer-motion';

const LinkItem: React.FC<{ text: string }> = ({ text }) => (
  <motion.li 
    whileHover={{ x: 5, color: "#bef264" }} 
    className="font-black cursor-pointer uppercase text-xs tracking-widest transition-colors"
  >
    {text}
  </motion.li>
);

const Footer: React.FC = () => {
  return (
    <footer className="px-6 py-16 md:px-8 md:py-32 bg-black rounded-t-3xl md:rounded-t-[4rem] mt-12 md:mt-20 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-10 md:gap-20 mb-16 md:mb-32">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-2xl font-black text-neon tracking-tighter">
            DEVLP.ME
          </motion.div>
          <div className="flex flex-col gap-4">
             <motion.h2 
               initial={{ y: 50, opacity: 0 }}
               whileInView={{ y: 0, opacity: 1 }}
               transition={{ duration: 0.8, ease: "easeOut" }}
               className="text-5xl md:text-[7rem] font-black leading-none tracking-wide text-white"
             >
               As you can
             </motion.h2>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12 md:gap-20 border-t border-gray-900 pt-12 md:pt-24">
          <div className="col-span-2 md:col-span-1 flex flex-col gap-8">
            <span className="text-gray-600 font-black uppercase text-[10px] tracking-widest">Say hello</span>
            <div className="space-y-2">
              <motion.p whileHover={{ x: 5, color: "#bef264" }} className="font-black text-sm cursor-pointer">HELLO@DEVLOP.ME</motion.p>
              <motion.p whileHover={{ x: 5, color: "#bef264" }} className="font-black text-sm cursor-pointer">MAHBUBUL@ME.COM</motion.p>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <span className="text-gray-600 font-black uppercase text-[10px] tracking-widest">Menu</span>
            <ul className="space-y-4">
              {['HOME', 'ABOUT', 'PORTFOLIO', 'BLOG'].map(item => <LinkItem key={item} text={item} />)}
            </ul>
          </div>

          <div className="flex flex-col gap-8">
            <span className="text-gray-600 font-black uppercase text-[10px] tracking-widest">Social</span>
            <ul className="space-y-4">
              {['TWITTER', 'INSTAGRAM', 'FACEBOOK', 'BEHANCE'].map(item => <LinkItem key={item} text={item} />)}
            </ul>
          </div>
        </div>

        <div className="mt-20 md:mt-40 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-10 pt-8 md:pt-12 border-t border-gray-900/50">
          <div className="font-black text-2xl tracking-tighter">BESNIK</div>
          <div className="text-gray-600 text-xs font-bold uppercase tracking-widest">© devlop.me 2022</div>
          <div className="flex gap-10 text-gray-600 text-[10px] font-black uppercase tracking-widest">
            <span className="hover:text-white cursor-pointer transition-colors">PRIVACY</span>
            <span className="hover:text-white cursor-pointer transition-colors">TERMS</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;