
import React from 'react';
import { ArrowDown } from 'lucide-react';

const AboutMe: React.FC = () => {
  return (
    <section className=" max-w-full text-center text-black">

      
      <div className="flex justify-center mb-10">
        <div className="flex items-center gap-2 border border-black/20 w-fit px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest">
          <ArrowDown className="w-3 h-3" />
          About
        </div>
      </div>
      <h2 className="text-6xl md:text-8xl font-black leading-[1.1] tracking-wide mb-16">
        I've been <span className="text-boxed">Developing</span><br />
        Websites since <span className="text-boxed">2013</span>
      </h2>
      <p className="max-w-2xl mx-auto text-black font-medium text-lg leading-relaxed">
        We start every new client interaction with an in-depth discovery call where we get to know each other and recommend the best course of action.
      </p>
    </section>
  );
};

export default AboutMe;
