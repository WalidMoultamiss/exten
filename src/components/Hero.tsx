import { motion } from 'motion/react';
import { Terminal, ShieldCheck, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden tech-grid" id="hero">
      {/* Background Decor */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-security-blue/5 rounded-full blur-[120px]" />
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="inline-block px-3 py-1 bg-red-100 text-red-700 text-[10px] font-bold uppercase tracking-widest rounded-full mb-6 italic">
            Commercial Grade Certified
          </div>
          
          <h1 className="text-7xl md:text-8xl font-black leading-[0.9] tracking-tighter text-slate-900 mb-8">
            TOTAL<br/>SUPPRESSION.<br/>
            <span className="text-security-blue italic underline decoration-4 underline-offset-8">INSTANT</span> ACTION.
          </h1>
          
          <p className="text-lg text-slate-500 max-w-md leading-relaxed mb-10">
            The 2024 Extengitor X-Series utilizes proprietary shielding technology to neutralize security hazards without damaging your digital infrastructure.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-security-blue text-white font-bold rounded shadow-xl shadow-red-200">
              EXPLORE X-SERIES
            </button>
            <button className="px-8 py-4 border-2 border-slate-200 text-slate-900 font-bold rounded hover:bg-slate-50 transition-all">
              VIEW SPECS
            </button>
          </div>
          
          <div className="mt-12 grid grid-cols-3 gap-8 border-t border-slate-200 pt-8">
            <div className="space-y-1">
              <p className="font-black italic text-3xl text-slate-900">0.8<span className="text-sm">sec</span></p>
              <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Response Latency</p>
            </div>
            <div className="space-y-1">
              <p className="font-black italic text-3xl text-slate-900">100%</p>
              <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Neutralization</p>
            </div>
            <div className="space-y-1">
              <p className="font-black italic text-3xl text-slate-900">15<span className="text-sm">yr</span></p>
              <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Warranty Included</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative aspect-square flex items-center justify-center"
        >
          <div className="absolute w-96 h-96 bg-red-600/5 rounded-full blur-3xl animate-pulse" />
          {/* Stylized Device Representation */}
          <div className="relative w-48 h-[520px] bg-security-blue rounded-t-[100px] rounded-b-3xl shadow-2xl flex flex-col items-center">
            {/* Handle/Nozzle */}
            <div className="absolute -top-12 w-32 h-16 bg-slate-800 rounded-lg flex items-center justify-center shadow-lg">
               <div className="w-1 h-12 bg-slate-400 rotate-12 -mt-4"></div>
               <div className="w-16 h-4 bg-slate-600 absolute right-0 rounded-r-lg"></div>
            </div>
            {/* Gauge */}
            <div className="mt-16 w-12 h-12 bg-white rounded-full border-4 border-slate-800 flex items-center justify-center">
               <div className="w-0.5 h-4 bg-red-600 rotate-45 origin-bottom"></div>
            </div>
            {/* Branding */}
            <div className="mt-12 w-full px-6 text-center">
              <div className="h-1 bg-white/20 mb-2"></div>
              <div className="h-1 bg-white/20 mb-8"></div>
              <div className="font-black text-white text-3xl italic tracking-tighter">EXTENGITOR</div>
              <div className="text-white/60 text-[10px] uppercase font-bold tracking-widest mt-1">System Suppression</div>
              <div className="mt-12 py-2 border-y border-white/20">
                <div className="text-[8px] text-white/50 leading-none">MODEL X-1.4G / SER-882</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
