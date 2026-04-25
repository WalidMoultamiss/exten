import React from 'react';
import { motion } from 'motion/react';
import { Shield, Zap, Menu } from 'lucide-react';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200"
      id="navbar"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-security-blue rounded flex items-center justify-center text-white font-bold tracking-tighter italic">E</div>
          <span className="font-bold tracking-tight text-xl uppercase text-slate-900">
            EXTEN<span className="text-security-blue">GITOR</span>
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <NavLink href="#features">Systems</NavLink>
          <NavLink href="#how-it-works">Technology</NavLink>
          <NavLink href="#stats">Safety Standards</NavLink>
          <button className="bg-slate-900 text-white px-6 py-2 rounded shadow-lg shadow-slate-200 text-xs font-bold uppercase tracking-widest hover:bg-security-blue transition-all">
            Enquire Now
          </button>
        </div>
        
        <button className="md:hidden">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </motion.nav>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a 
      href={href} 
      className="text-xs font-medium uppercase tracking-widest text-slate-500 hover:text-slate-900 transition-colors"
    >
      {children}
    </a>
  );
}
