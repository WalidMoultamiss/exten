import { motion } from 'motion/react';

export default function Analytics() {
  return (
    <section className="py-24 px-6 border-y border-slate-200 bg-white" id="stats">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <div className="space-y-12">
            <div>
              <p className="text-[10px] font-bold text-security-blue uppercase tracking-widest mb-4 flex items-center gap-2 italic">
                <span className="w-2 h-2 bg-security-blue rounded-full" /> Threat Response Analytics
              </p>
              <h2 className="text-4xl font-black tracking-tighter italic text-slate-900 mb-6">
                REAL-TIME THREAT <span className="text-slate-300">DYNAMICS</span>
              </h2>
              <p className="text-slate-500">
                Our global mitigation footprint identifies over 14.2 million intrusion attempts every 24 hours. The Vulcan architecture scales to match any hazard surge.
              </p>
            </div>
            
            <div className="space-y-8">
              <StatBar label="Deployment Precision" value={98} />
              <StatBar label="Formula Efficiency" value={92} />
              <StatBar label="Operation Integrity" value={100} />
            </div>
          </div>
          
          <div className="bg-slate-50 p-8 border border-slate-200 rounded-lg relative">
            <div className="absolute top-0 right-0 p-4 font-bold text-[8px] text-slate-400">UNIT_ID: V-SERIES-91</div>
            <div className="font-bold text-[10px] uppercase text-slate-400 mb-8 border-b border-slate-200 pb-4">MITIGATION LOG // SCANNING SECTORS</div>
            
            <div className="space-y-6">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className={`w-2 h-2 rounded-full ${i === 1 ? 'bg-security-blue pulse' : 'bg-slate-300'}`} />
                  <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${Math.random() * 60 + 20}%` }}
                      transition={{ duration: 2 }}
                      className="h-full bg-slate-900"
                    />
                  </div>
                  <div className="font-mono text-[10px] text-slate-400">SEC-BL-0{i}</div>
                </div>
              ))}
            </div>
            
            <div className="mt-12 p-6 bg-white border-l-4 border-security-blue shadow-sm">
              <p className="font-bold text-xs text-security-blue mb-2 italic">PROTOCOL ENGAGED</p>
              <p className="text-xs text-slate-600">Automated suppression initiated in Sector Alpha. Pressure levels nominal. Suppression agent released.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between font-mono text-[10px] uppercase tracking-wider">
        <span className="text-white/60">{label}</span>
        <span className="text-security-blue">{value}%</span>
      </div>
      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="h-full bg-security-blue"
        />
      </div>
    </div>
  );
}
