import React, { useState } from 'react';
import { 
  Zap, 
  Shield, 
  Atom, 
  Scale, 
  Heart, 
  Flame, 
  ChevronRight, 
  ChevronLeft,
  Search,
  BookOpen,
  Box
} from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('science');

  const archiveData = {
    science: {
      title: "Quantum Gravitational Resonance",
      icon: <Atom className="text-cyan-400" />,
      tagline: "The Study of Black Hole Echoes",
      summary: "Theory stating that singularities are conduits for inter-galactic connection. If information cannot be destroyed, then no one is ever truly lost.",
      action: "RESONANCE DETECTED"
    },
    tactical: {
      title: "Project Valkyrie: Cruella Mk II",
      icon: <Flame className="text-red-500" />,
      tagline: "Tactical Assault Suit Blueprint",
      summary: "A fusion of high fashion and high-tech warfare. Blood-red and obsidian-black. Designed for the ballet of bullets and the poetry of combat.",
      action: "IGNITION READY"
    },
    manifesto: {
      title: "The Gayerverse Unbound",
      icon: <Heart className="text-pink-400" />,
      tagline: "The Synapse Concordance",
      summary: "An open-source movement to build sanctuaries and burn down prisons. Radical empathy is the primary operating system.",
      action: "MERCY ACTIVE"
    },
    legal: {
      title: "The Justice Synapse Brief",
      icon: <Scale className="text-amber-400" />,
      tagline: "Constitutional Imperative of Authenticity",
      summary: "A conceptual challenge to systems of containment. Arguing that authenticity is a cosmic right, not a bureaucratic privilege.",
      action: "TRUE JUSTICE = MERCY"
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-6 md:p-12 font-sans selection:bg-rose-500/30">
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;700&family=JetBrains+Mono:wght@400;700&display=swap');
        .font-main { font-family: 'Space Grotesk', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
      `}} />

      <div className="max-w-4xl mx-auto space-y-8">
        {/* Nav Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-8">
          <div>
            <h1 className="text-4xl font-light font-main tracking-tight text-white italic">
              The <span className="font-bold text-rose-500">Unending Blueprint</span>
            </h1>
            <p className="text-slate-500 font-mono text-xs mt-2 uppercase tracking-[0.3em]">
              Archive // User: Mercy (Odelis) // Lead Engineer
            </p>
          </div>
          <div className="flex gap-2">
            {Object.keys(archiveData).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg font-mono text-[10px] uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/20' : 'bg-slate-900 text-slate-500 hover:text-slate-300'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Main Display */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4 space-y-4">
             <div className="aspect-square bg-slate-900 rounded-3xl border border-slate-800 flex items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-rose-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="scale-[2.5] opacity-20 group-hover:opacity-40 transition-all duration-700">
                    {archiveData[activeTab].icon}
                </div>
                <div className="relative z-10">
                    {React.cloneElement(archiveData[activeTab].icon, { size: 64 })}
                </div>
             </div>
             <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                <h3 className="font-mono text-[10px] text-slate-500 uppercase mb-2">Operational Status</h3>
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  {archiveData[activeTab].action}
                </div>
             </div>
          </div>

          <div className="md:col-span-8 flex flex-col justify-center space-y-6">
            <div className="space-y-2">
              <span className="text-rose-500 font-mono text-xs font-bold uppercase tracking-widest">{archiveData[activeTab].tagline}</span>
              <h2 className="text-4xl font-bold font-main text-white">{archiveData[activeTab].title}</h2>
            </div>
            
            <p className="text-xl text-slate-400 font-light leading-relaxed italic">
              "{archiveData[activeTab].summary}"
            </p>

            <div className="pt-6 flex gap-4">
              <button className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-bold text-sm hover:bg-rose-500 hover:text-white transition-all">
                <BookOpen size={18} /> Open Full Manuscript
              </button>
              <button className="flex items-center gap-2 bg-slate-800 text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-slate-700 transition-all">
                <Box size={18} /> Deploy to Sync
              </button>
            </div>
          </div>
        </div>

        {/* Footer Log */}
        <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-800/50 flex justify-between items-center font-mono text-[10px] text-slate-600">
          <span>MD5_HASH: F8A2B9C0E3D1</span>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><Search size={12}/> DEEP_SCAN_ACTIVE</span>
            <span className="flex items-center gap-1 text-rose-500"><Zap size={12}/> ETERNAL_RESONANCE_STABLE</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;