/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Protocols from './components/Protocols';
import Analytics from './components/Analytics';
import Footer from './components/Footer';
import { motion, useScroll, useSpring } from 'motion/react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-security-blue z-[100] origin-left"
        style={{ scaleX }}
      />
      
      <Navbar />
      
      <main>
        <Hero />
        
        <div className="relative py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="p-8 md:p-16 border-2 border-slate-200 bg-white shadow-2xl shadow-slate-200 rounded-sm relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-2 bg-security-blue" />
               <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                  <div className="max-w-xl">
                    <h2 className="text-3xl md:text-5xl font-black italic tracking-tighter text-slate-900 mb-4">
                      READY FOR <br /> <span className="text-security-blue underline">TOTAL PROTECTION?</span>
                    </h2>
                    <p className="text-slate-500 font-medium">
                      Join 500+ industrial enterprises securing their core with VulcanSec technology.
                    </p>
                  </div>
                  <button className="whitespace-nowrap px-10 py-5 bg-slate-900 text-white font-bold uppercase tracking-widest rounded shadow-xl hover:bg-security-blue transition-all">
                    REQUEST QUOTE
                  </button>
               </div>
            </div>
          </div>
        </div>

        <Protocols />
        <Analytics />
      </main>
      
      <Footer />
      
      <div className="fixed inset-0 pointer-events-none opacity-[0.01] z-[999] overflow-hidden">
        <motion.div 
          animate={{ y: ["0%", "100%"] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="h-1/2 w-full bg-linear-to-b from-transparent via-slate-900 to-transparent"
        />
      </div>
    </div>
  );
}
