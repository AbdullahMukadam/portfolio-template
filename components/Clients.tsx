import React, { useRef } from 'react';
import { motion } from "framer-motion"

const ClientLogo: React.FC<{ children: React.ReactNode; dark?: boolean; tilted?: string, constraintsRef: React.RefObject<HTMLDivElement> }> = ({ children, dark, tilted, constraintsRef }) => (
  <motion.div 
    drag 
    dragConstraints={constraintsRef}
    dragElastic={0.2}
    whileDrag={{ scale: 1.1, cursor: "grabbing" }}
    initial={{ scale: 0, opacity: 0 }}
    whileInView={{ scale: 1, opacity: 1 }}
    viewport={{ once: true }}
    transition={{ type: "spring", bounce: 0.5 }}
    whileHover={{ scale: 1.1 }}
    className={`${dark ? 'bg-black text-white' : 'bg-white text-black'} 
      px-6 py-3 md:px-10 md:py-5 
      rounded-full border border-black/10 
      text-sm md:text-xl font-black 
      flex items-center justify-center whitespace-nowrap 
      cursor-grab transform md:${tilted || ''}`}
  >
    {children}
  </motion.div>
);

const Clients: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <section className="px-4 md:px-8 py-12 md:py-16 max-w-full h-fit bg-white overflow-hidden">
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-10">
        <h4 className="text-sm md:text-lg font-black uppercase tracking-widest text-center md:text-left min-w-auto md:min-w-[200px] leading-tight text-black">
          PREVIOUSLY<br />WORKED ON
        </h4>

        <motion.div ref={containerRef} className="flex flex-wrap justify-center md:justify-center flex-1 relative gap-3 md:gap-0">
          <ClientLogo constraintsRef={containerRef} dark tilted="-rotate-3">awwwards.</ClientLogo>
          <ClientLogo constraintsRef={containerRef} tilted="rotate-2">facebook</ClientLogo>
          <ClientLogo constraintsRef={containerRef} tilted="-rotate-2">CSSDesignAwards</ClientLogo>
          <ClientLogo constraintsRef={containerRef} tilted="rotate-3">CSS WINNER</ClientLogo>
          <ClientLogo constraintsRef={containerRef} tilted="-rotate-1">/thoughtworks</ClientLogo>
          <ClientLogo constraintsRef={containerRef} tilted="rotate-1">AUTODESK</ClientLogo>
        </motion.div>
      </div>
    </section>
  );
};

export default Clients;