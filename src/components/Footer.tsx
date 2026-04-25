import React from 'react';
import { Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-20 px-6 border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-security-blue rounded flex items-center justify-center text-white text-[10px] font-bold tracking-tighter italic">E</div>
            <span className="font-bold tracking-tighter uppercase text-slate-900">
              EXTENGITOR
            </span>
          </div>
          <p className="text-slate-500 max-w-xs text-sm leading-relaxed">
            Protecting the foundation of global commerce with high-velocity hazard suppression technology since 2012.
          </p>
          <div className="flex gap-4">
            <SocialLink>X</SocialLink>
            <SocialLink>Source</SocialLink>
            <SocialLink>System Log</SocialLink>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
          <FooterGroup title="Hardware">
            <FooterLink>X-Series</FooterLink>
            <FooterLink>Nano-Mist</FooterLink>
            <FooterLink>Deployment</FooterLink>
            <FooterLink>Warranty</FooterLink>
          </FooterGroup>
          <FooterGroup title="Agency">
            <FooterLink>Standards</FooterLink>
            <FooterLink>Suppression</FooterLink>
            <FooterLink>Response</FooterLink>
            <FooterLink>Logistics</FooterLink>
          </FooterGroup>
          <FooterGroup title="Legal">
            <FooterLink>Safety DS</FooterLink>
            <FooterLink>Compliance</FooterLink>
            <FooterLink>Privileged Access</FooterLink>
            <FooterLink>Privacy</FooterLink>
          </FooterGroup>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between gap-4">
        <p className="font-bold text-[10px] text-slate-400 uppercase tracking-widest">
          © 2026 VulcanSec Extengitor. Commercial Protected.
        </p>
        <p className="font-bold text-[10px] text-slate-400 uppercase tracking-widest">
          STANDBY // ACTIVE
        </p>
      </div>
    </footer>
  );
}

function FooterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-6">
      <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">{title}</h4>
      <div className="flex flex-col gap-3">
        {children}
      </div>
    </div>
  );
}

function FooterLink({ children }: { children: React.ReactNode }) {
  return (
    <a href="#" className="text-sm text-white/60 hover:text-security-blue transition-colors">
      {children}
    </a>
  );
}

function SocialLink({ children }: { children: React.ReactNode }) {
  return (
    <a href="#" className="font-mono text-[10px] uppercase tracking-widest text-white/40 hover:text-white transition-colors">
      {children}
    </a>
  );
}
