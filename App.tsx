import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Skills from './components/Skills';
import AboutMe from './components/AboutMe';
import Clients from './components/Clients';
import WorkProcess from './components/WorkProcess';
import Contact from './components/Contact';
import Footer from './components/Footer';
import "./index.css"

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-neon-300 selection:text-black text-black">

      <div className="relative w-full">
        <div className="absolute inset-0 -z-10 bg-white">
          <img
            className="w-full h-full object-cover"
            src="/image.png"
            alt="Hero Background"
          />
        </div>

        <div className="relative z-10">
          <Header />
          <Hero />
        </div>
      </div>

      <main>
        <div className='p-2 md:p-4 bg-white'>
          <div className="dark-section text-white p-6 md:p-10 rounded-xl">
            <Skills />
          </div>
        </div>

        <div className="relative w-full">
          <div className="absolute inset-0 -z-10 bg-white overflow-hidden">
            <img
              className="w-full h-full object-cover -translate-y-10"
              src="/about.png"
              alt="About Background"
            />
          </div>

          <div className="relative z-10 py-12 md:py-16 px-4">
            <AboutMe />
            <Clients />
          </div>
        </div>

        <div className='p-2 md:p-4 bg-white'>
          <div className="dark-section text-white p-4 md:p-8 rounded-xl">
            <WorkProcess />
          </div>
        </div>

        <div className="relative w-full text-black">
          <div className="absolute inset-0 -z-10 bg-white">
            <img
              className="w-full h-full object-cover"
              src="/contact.png"
              alt="Contact Background"
            />
          </div>

          <div className="relative z-10 py-12 md:py-20 px-4">
            <Contact />
          </div>

        </div>
      </main>

      <div className="dark-section text-white">
        <Footer />
      </div>

    </div>
  );
};

export default App;