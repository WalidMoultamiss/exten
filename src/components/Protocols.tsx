import { motion } from 'motion/react';
import { Shield, Zap, Lock, Eye, Cpu, Database } from 'lucide-react';

const protocols = [
  {
    icon: Shield,
    title: "Barrier Suppression",
    desc: "Instant kinetic firewalls that isolate compromised sectors in microseconds.",
    color: "text-security-blue"
  },
  {
    icon: Zap,
    title: "Velocity Response",
    desc: "Autonomous agents that track and neutralize threats at line speed.",
    color: "text-alert-red"
  },
  {
    icon: Lock,
    title: "Quantum Encryption",
    desc: "Dynamic shifting encryption keys that regenerate with every interaction.",
    color: "text-security-blue"
  },
  {
    icon: Eye,
    title: "Omen Monitoring",
    desc: "Predictive threat modeling that identifies breaches before they occur.",
    color: "text-white"
  },
  {
    icon: Cpu,
    title: "Core Integrity",
    desc: "Deep system verification ensuring hardware-level security persistence.",
    color: "text-security-blue"
  },
  {
    icon: Database,
    title: "Enclave Storage",
    desc: "Physically isolated data enclaves with zero-trust access protocols.",
    color: "text-alert-red"
  }
];

export default function Protocols() {
  return (
    <section className="py-24 px-6 bg-white relative overflow-hidden" id="features">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-black italic tracking-tighter text-slate-900 mb-6">
              VULCAN-GRADE <br />
              <span className="text-slate-400">SUPPRESSION STANDARDS</span>
            </h2>
            <p className="text-slate-500 text-lg">
              Each Extengitor unit is certified to MIL-SPEC requirements. Our suppressesion protocols are standalone layers of autonomous protection.
            </p>
          </div>
          <div className="hidden md:block">
            <div className="font-bold text-[10px] uppercase tracking-widest text-security-blue border-2 border-security-blue px-6 py-2 rounded-full italic">
              Status: System Operating
            </div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {protocols.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group p-10 bg-slate-50 border border-slate-200 hover:border-security-blue transition-all cursor-pointer relative rounded-lg"
            >
              <div className="absolute top-0 right-0 p-4 font-mono text-[10px] text-slate-300 group-hover:text-security-blue">
                0{i + 1}
              </div>
              <p.icon className={`w-10 h-10 mb-8 ${p.color}`} />
              <h3 className="text-xl font-black italic mb-4 tracking-tighter text-slate-900">{p.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{p.desc}</p>
              
              <div className="mt-8 h-1 w-0 bg-security-blue group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
