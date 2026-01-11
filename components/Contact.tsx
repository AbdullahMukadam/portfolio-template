import React from 'react';
import { ArrowDown, Phone, Send, Mail, Twitter, Instagram, Facebook } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <section className="px-4 py-12 md:px-8 md:py-20 max-w-7xl mx-auto text-black">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
        
        <div className="flex-1 w-full">
          <motion.div 
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            className="flex items-center gap-2 mb-8 md:mb-10 border border-black/10 w-fit px-4 py-2 md:px-5 rounded-full text-[10px] font-bold uppercase tracking-widest"
          >
            <ArrowDown className="w-3 h-3" />
            Contact
          </motion.div>
          
          <h2 className="text-4xl md:text-7xl lg:text-8xl font-black leading-tight tracking-wide mb-8 md:mb-12">
            Interested in <span className="text-boxed">work</span> together?
          </h2>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center md:justify-start gap-3 border border-black rounded-full px-8 py-4 md:px-10 group hover:bg-black hover:text-white transition-colors w-full md:w-fit"
          >
            <div className="p-2 border border-black rounded-full group-hover:border-white transition-colors">
              <Phone className="w-5 h-5" />
            </div>
            <span className="font-black uppercase text-sm tracking-widest">Schedule a Call</span>
          </motion.button>
        </div>

        <div className="flex-1 w-full max-w-xl">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-black text-white rounded-3xl md:rounded-[3rem] p-6 md:p-10 shadow-2xl"
          >
            <form className="space-y-8 md:space-y-12">
              {['Enter your name', 'Your email address', 'Describe your project'].map((placeholder, i) => (
                <div key={i} className="relative group">
                  <motion.input 
                    whileFocus={{ scale: 1.02, x: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    placeholder={placeholder}
                    className="w-full bg-transparent border-b border-gray-800 py-4 outline-none focus:border-neon transition-colors font-medium placeholder:text-white"
                  />
                </div>
              ))}

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 md:gap-6 pt-6">
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex justify-center items-center gap-3 bg-white text-black px-6 md:px-10 py-4 md:py-5 rounded-full font-black uppercase text-xs tracking-widest hover:bg-neon transition-colors">
                  <Send className="w-4 h-4" />
                  Send
                </motion.button>
                
                <span className="hidden sm:block text-gray-600 font-black uppercase text-[10px]">or</span>
                
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex justify-center items-center gap-3 border border-white px-6 md:px-10 py-4 md:py-5 rounded-full font-black uppercase text-xs tracking-widest hover:bg-white/10 transition-colors">
                  <Mail className="w-4 h-4" />
                  Contact me
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;