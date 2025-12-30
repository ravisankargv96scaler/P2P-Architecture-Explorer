import React, { useState, useEffect } from 'react';
import { Server, Users, Network, XCircle } from 'lucide-react';

export const Tab1Concept: React.FC = () => {
  const [isDead, setIsDead] = useState(false);

  // Reset state when component unmounts or to provide reset capability
  const handleReset = () => setIsDead(false);
  const handleKill = () => setIsDead(true);

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl">
        <h3 className="text-xl font-bold text-cyan-400 mb-4">Architecture Comparison</h3>
        <p className="text-slate-300 mb-6">
          The fundamental difference lies in dependency. A Client-Server model relies on a central point of failure. 
          A P2P network distributes resilience across all peers.
        </p>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Client Server Model */}
          <div className="flex-1 bg-slate-900/50 p-4 rounded-lg border border-slate-700 relative overflow-hidden">
            <h4 className="text-center font-semibold text-white mb-8">Client-Server</h4>
            <div className="relative h-64 w-full flex items-center justify-center">
              {/* Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
                  <line
                    key={i}
                    x1="50%"
                    y1="50%"
                    x2={`${50 + 35 * Math.cos(deg * Math.PI / 180)}%`}
                    y2={`${50 + 35 * Math.sin(deg * Math.PI / 180)}%`}
                    stroke={isDead ? "#ef4444" : "#94a3b8"}
                    strokeWidth="2"
                    strokeDasharray={isDead ? "5,5" : "0"}
                    className="transition-colors duration-500"
                  />
                ))}
              </svg>

              {/* Central Server */}
              <div className={`absolute z-10 p-3 rounded-full border-2 transition-all duration-500 ${isDead ? 'bg-red-900/20 border-red-500 scale-110' : 'bg-blue-900/20 border-blue-500'}`}>
                {isDead ? <XCircle className="w-8 h-8 text-red-500" /> : <Server className="w-8 h-8 text-blue-400" />}
              </div>
              
              {/* Clients */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
                <div
                  key={i}
                  className="absolute p-2 rounded-full bg-slate-800 border border-slate-600 transition-all"
                  style={{
                    top: `${50 + 35 * Math.sin(deg * Math.PI / 180)}%`,
                    left: `${50 + 35 * Math.cos(deg * Math.PI / 180)}%`,
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  <Users className={`w-4 h-4 ${isDead ? 'text-red-400' : 'text-slate-400'}`} />
                  {isDead && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-[10px] text-red-500 font-bold whitespace-nowrap">Error</div>
                  )}
                </div>
              ))}
            </div>
            <p className="text-center text-sm mt-4 text-slate-400">
              {isDead ? "Central failure = Total blackout" : "All traffic goes through the center"}
            </p>
          </div>

          {/* P2P Model */}
          <div className="flex-1 bg-slate-900/50 p-4 rounded-lg border border-slate-700 relative overflow-hidden">
            <h4 className="text-center font-semibold text-white mb-8">Peer-to-Peer (Mesh)</h4>
            <div className="relative h-64 w-full flex items-center justify-center">
               {/* Simplified Mesh Lines - statically defined for visual clarity */}
               <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {/* Random connections */}
                <path d="M 20% 20% L 50% 20% L 80% 20% L 80% 50% L 50% 50% L 20% 50% Z" stroke="#06b6d4" strokeWidth="1" fill="none" className="opacity-30" />
                <path d="M 20% 50% L 20% 80% L 50% 80% L 80% 80% L 80% 50%" stroke="#06b6d4" strokeWidth="1" fill="none" className="opacity-30" />
                <path d="M 20% 20% L 50% 50% L 80% 80%" stroke="#06b6d4" strokeWidth="1" fill="none" className="opacity-30" />
                
                {/* Rerouting lines that appear when dead */}
                {isDead && (
                   <path d="M 20% 50% L 50% 20% L 80% 50%" stroke="#22c55e" strokeWidth="2" strokeDasharray="4" className="animate-pulse" />
                )}
               </svg>

               {/* Grid of Peers */}
               {[
                 {x: 20, y: 20}, {x: 50, y: 20}, {x: 80, y: 20},
                 {x: 20, y: 50}, {x: 50, y: 50, dead: true}, {x: 80, y: 50},
                 {x: 20, y: 80}, {x: 50, y: 80}, {x: 80, y: 80},
               ].map((pos, i) => (
                 <div
                    key={i}
                    className={`absolute p-2 rounded-full border transition-all duration-500
                      ${isDead && pos.dead ? 'bg-red-900/20 border-red-500' : 'bg-cyan-900/20 border-cyan-500'}
                    `}
                    style={{
                      top: `${pos.y}%`,
                      left: `${pos.x}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                 >
                   {isDead && pos.dead ? <XCircle className="w-5 h-5 text-red-500" /> : <Network className="w-5 h-5 text-cyan-400" />}
                 </div>
               ))}
            </div>
            <p className="text-center text-sm mt-4 text-slate-400">
              {isDead ? "One node fails, traffic reroutes (Green)" : "Resilient mesh network"}
            </p>
          </div>
        </div>

        <div className="flex justify-center mt-6">
          <button
            onClick={isDead ? handleReset : handleKill}
            className={`px-6 py-3 rounded-full font-bold shadow-lg transition-transform active:scale-95 flex items-center gap-2
              ${isDead 
                ? 'bg-slate-600 hover:bg-slate-500 text-white' 
                : 'bg-red-600 hover:bg-red-500 text-white shadow-red-500/30'}
            `}
          >
            {isDead ? (
              <>Restore Network</>
            ) : (
              <><XCircle className="w-5 h-5" /> Simulate Server Failure</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};