import React, { useState } from 'react';
import { Search, ArrowRight, Database } from 'lucide-react';

interface Node {
  id: number;
  angle: number;
}

export const Tab4DHT: React.FC = () => {
  const [activePath, setActivePath] = useState<number[]>([]);
  const [msgCount, setMsgCount] = useState(0);

  // Define nodes in a ring (0, 10, 20... 70)
  const nodes: Node[] = Array.from({ length: 8 }, (_, i) => ({
    id: i * 10,
    angle: (i * (360 / 8)) - 90 // Start at top
  }));

  const startLookup = () => {
    setActivePath([]);
    setMsgCount(0);
    
    // Scenario: Node 0 looking for Key 50
    // Logic: 0 checks finger table. 
    // Closest preceding node to 50 is 40 (usually using powers of 2, simplified here to "halfway or closest").
    // Let's create a visual path: 0 -> 30 -> 50 for efficiency demo
    
    const sequence = [0, 30, 50];
    
    let step = 0;
    const interval = setInterval(() => {
        step++;
        setActivePath(sequence.slice(0, step));
        if(step > 1) setMsgCount(c => c + 1); // 0 (start) doesn't count as a message
        
        if (step >= sequence.length) {
            clearInterval(interval);
        }
    }, 800);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl">
        <div className="flex justify-between items-center mb-4">
             <div>
                <h3 className="text-xl font-bold text-indigo-400">Structured Network (DHT)</h3>
                <p className="text-slate-400 text-sm">O(log N) lookup. Nodes know exactly where to jump.</p>
            </div>
            <div className="bg-slate-900 px-4 py-2 rounded-lg border border-slate-700 flex items-center gap-3">
                <ArrowRight className="w-5 h-5 text-green-400" />
                <div className="flex flex-col">
                    <span className="text-xs text-slate-500 uppercase">Messages</span>
                    <span className="text-xl font-mono font-bold text-green-400">{msgCount}</span>
                </div>
            </div>
        </div>

        <div className="relative h-[400px] bg-slate-900/80 rounded-lg border border-slate-700 flex items-center justify-center overflow-hidden">
            {/* Connection Lines (Chord Fingers - simplified) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {/* Draw active path */}
                {activePath.length > 1 && activePath.map((nodeId, i) => {
                    if (i === 0) return null;
                    const prevId = activePath[i-1];
                    const prevNode = nodes.find(n => n.id === prevId)!;
                    const currNode = nodes.find(n => n.id === nodeId)!;
                    
                    // Convert polar to cartesian for SVG (center is 50%, 50%)
                    const cx = 50; const cy = 50; const r = 35; // percent
                    const x1 = cx + r * Math.cos(prevNode.angle * Math.PI / 180);
                    const y1 = cy + r * Math.sin(prevNode.angle * Math.PI / 180);
                    const x2 = cx + r * Math.cos(currNode.angle * Math.PI / 180);
                    const y2 = cy + r * Math.sin(currNode.angle * Math.PI / 180);

                    return (
                        <g key={i}>
                            <line 
                                x1={`${x1}%`} y1={`${y1}%`} x2={`${x2}%`} y2={`${y2}%`} 
                                stroke="#4ade80" strokeWidth="2" strokeDasharray="4"
                                className="animate-[dash_1s_linear_infinite]"
                            />
                            <circle cx={`${x2}%`} cy={`${y2}%`} r="3" fill="#4ade80" />
                        </g>
                    );
                })}
            </svg>

            {/* Ring Circle */}
            <div className="absolute w-[70%] h-[70%] rounded-full border border-slate-700 border-dashed"></div>

            {/* Nodes */}
            {nodes.map((node) => {
                 const isActive = activePath.includes(node.id);
                 const isTarget = node.id === 50;
                 const isStart = node.id === 0;

                 // Calculate position
                 const radius = 35; // %
                 const x = 50 + radius * Math.cos(node.angle * Math.PI / 180);
                 const y = 50 + radius * Math.sin(node.angle * Math.PI / 180);

                 return (
                     <div
                        key={node.id}
                        className={`absolute w-12 h-12 rounded-full flex items-center justify-center border-2 font-bold transition-all duration-500 z-10
                            ${isActive ? 'bg-indigo-600 border-indigo-400 text-white scale-110 shadow-[0_0_15px_rgba(99,102,241,0.5)]' : 'bg-slate-800 border-slate-600 text-slate-500'}
                            ${isTarget ? 'border-yellow-500 text-yellow-500 bg-slate-800' : ''}
                        `}
                        style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
                     >
                         {isTarget && !isActive && <Database className="w-4 h-4" />}
                         {(!isTarget || isActive) && node.id}
                     </div>
                 );
            })}
            
            {/* Center Status */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                {activePath.length === 0 && <span className="text-slate-500 text-sm">Waiting...</span>}
                {activePath.length > 0 && activePath.length < 3 && <span className="text-indigo-400 font-bold">Routing...</span>}
                {activePath.length === 3 && <span className="text-green-400 font-bold text-lg">FOUND!</span>}
            </div>
        </div>

        <div className="mt-6 flex justify-center">
             <button
                onClick={startLookup}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg shadow-lg shadow-indigo-500/30 flex items-center gap-2"
            >
                <Search className="w-5 h-5" />
                Find Key '50' from Node '0'
            </button>
        </div>
      </div>
    </div>
  );
};