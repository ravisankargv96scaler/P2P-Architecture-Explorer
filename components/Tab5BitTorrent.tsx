import React, { useState, useEffect } from 'react';
import { UserPlus, Server, Users, File } from 'lucide-react';

export const Tab5BitTorrent: React.FC = () => {
  const [hasNewLeecher, setHasNewLeecher] = useState(false);
  const [stage, setStage] = useState(0); // 0: Idle, 1: Connect Tracker, 2: Connect Peers, 3: Transfer

  const startSimulation = () => {
    if (stage !== 0) return;
    setHasNewLeecher(true);
    setStage(1);

    // Sequence
    setTimeout(() => setStage(2), 1000); // Connect to peers
    setTimeout(() => setStage(3), 2000); // Start transfer
    setTimeout(() => {
        setStage(0);
        setHasNewLeecher(false);
    }, 6000); // Reset
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl">
        <h3 className="text-xl font-bold text-teal-400 mb-4">Hybrid: BitTorrent Swarm</h3>
        <p className="text-slate-300 mb-6">
            A central <strong>Tracker</strong> introduces peers. Actual data flows directly between peers (the Swarm).
        </p>

        <div className="relative h-[450px] bg-slate-900/80 rounded-lg border border-slate-700 flex flex-col items-center py-4">
            
            {/* Tracker */}
            <div className="relative z-20 flex flex-col items-center mb-12">
                <div className={`p-3 rounded-lg border-2 bg-slate-800 transition-colors duration-300 ${stage === 1 ? 'border-teal-400 shadow-[0_0_15px_rgba(45,212,191,0.5)]' : 'border-slate-600'}`}>
                    <Server className="w-8 h-8 text-teal-500" />
                </div>
                <span className="text-xs text-slate-400 mt-1">Tracker</span>
            </div>

            {/* Swarm Area */}
            <div className="relative flex-1 w-full max-w-lg mx-auto">
                {/* Seeders (Top Row) */}
                <div className="flex justify-around w-full mb-16">
                     {[1, 2, 3].map(i => (
                         <div key={`seed-${i}`} className="flex flex-col items-center relative">
                             <div className="w-12 h-12 bg-green-900/30 border-2 border-green-500 rounded-full flex items-center justify-center">
                                 <File className="w-5 h-5 text-green-400" />
                             </div>
                             <span className="text-[10px] text-green-500 mt-1">Seeder</span>
                         </div>
                     ))}
                </div>

                {/* Existing Leechers (Middle) */}
                <div className="absolute top-1/2 left-4 md:left-12">
                    <div className="w-10 h-10 bg-yellow-900/30 border-2 border-yellow-500 rounded-full flex items-center justify-center">
                        <div className="w-4 h-4 bg-yellow-500 rounded-sm" />
                    </div>
                </div>
                <div className="absolute top-1/2 right-4 md:right-12">
                    <div className="w-10 h-10 bg-yellow-900/30 border-2 border-yellow-500 rounded-full flex items-center justify-center">
                        <div className="w-4 h-4 bg-yellow-500 rounded-sm" />
                    </div>
                </div>

                {/* NEW Leecher (Bottom Center) */}
                <div 
                    className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-500 flex flex-col items-center
                        ${hasNewLeecher ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}
                    `}
                >
                     <div className="w-14 h-14 bg-slate-800 border-2 border-slate-500 rounded-full flex items-center justify-center overflow-hidden relative">
                         {stage >= 3 && (
                             <div className="absolute inset-0 bg-green-500/20 animate-pulse"></div>
                         )}
                         <Users className="w-6 h-6 text-white z-10" />
                         {/* Filling effect */}
                         <div className={`absolute bottom-0 left-0 w-full bg-green-500 transition-all duration-[4000ms] ease-linear ${stage === 3 ? 'h-full' : 'h-0'}`}></div>
                     </div>
                     <span className="text-xs text-white mt-2 font-bold">You</span>
                </div>

                {/* SVG Connections Overlay */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
                    {/* Stage 1: Connect to Tracker */}
                    {stage === 1 && (
                        <line x1="50%" y1="-40px" x2="50%" y2="80%" stroke="#2dd4bf" strokeWidth="2" strokeDasharray="5" className="animate-pulse" />
                    )}

                    {/* Stage 2 & 3: Connect to Swarm */}
                    {(stage === 2 || stage === 3) && (
                        <>
                            {/* Lines to Seeds */}
                            <line x1="20%" y1="10%" x2="50%" y2="80%" stroke={stage===3 ? "#4ade80" : "#64748b"} strokeWidth={stage===3 ? 3 : 1} className="transition-all" />
                            <line x1="50%" y1="10%" x2="50%" y2="80%" stroke={stage===3 ? "#4ade80" : "#64748b"} strokeWidth={stage===3 ? 3 : 1} className="transition-all" />
                            <line x1="80%" y1="10%" x2="50%" y2="80%" stroke={stage===3 ? "#4ade80" : "#64748b"} strokeWidth={stage===3 ? 3 : 1} className="transition-all" />
                            
                            {/* Lines to Peers */}
                            <line x1="10%" y1="50%" x2="50%" y2="80%" stroke={stage===3 ? "#eab308" : "#64748b"} strokeWidth={stage===3 ? 2 : 1} strokeDasharray="4" />
                            <line x1="90%" y1="50%" x2="50%" y2="80%" stroke={stage===3 ? "#eab308" : "#64748b"} strokeWidth={stage===3 ? 2 : 1} strokeDasharray="4" />
                        </>
                    )}

                    {/* Stage 3: Moving Packets (Simple circles animating along path) */}
                    {stage === 3 && (
                        <>
                           <circle r="4" fill="#4ade80">
                               <animateMotion dur="1s" repeatCount="indefinite" path="M 100 30 L 250 350" />
                           </circle>
                           <circle r="4" fill="#4ade80">
                               <animateMotion dur="1.2s" repeatCount="indefinite" path="M 250 30 L 250 350" />
                           </circle>
                           <circle r="4" fill="#4ade80">
                               <animateMotion dur="0.8s" repeatCount="indefinite" path="M 400 30 L 250 350" />
                           </circle>
                        </>
                    )}
                </svg>
            </div>
        </div>

        <div className="flex justify-center mt-4">
            <button
                onClick={startSimulation}
                disabled={stage !== 0}
                className="px-6 py-3 bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white font-bold rounded-lg shadow-lg flex items-center gap-2"
            >
                <UserPlus className="w-5 h-5" />
                Join Swarm
            </button>
        </div>
      </div>
    </div>
  );
};