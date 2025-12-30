import React, { useState, useEffect, useRef } from 'react';
import { Search, FileCheck, Activity } from 'lucide-react';

interface Node {
  id: number;
  x: number;
  y: number;
  status: 'idle' | 'searching' | 'visited' | 'target' | 'found';
}

export const Tab3Flooding: React.FC = () => {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [msgCount, setMsgCount] = useState(0);
  const [isSearching, setIsSearching] = useState(false);
  
  // Create grid on mount
  useEffect(() => {
    const newNodes: Node[] = [];
    const rows = 5;
    const cols = 5;
    let id = 0;
    for(let r=0; r<rows; r++) {
      for(let c=0; c<cols; c++) {
        newNodes.push({
          id: id++,
          x: c,
          y: r,
          status: 'idle'
        });
      }
    }
    // Set Target
    newNodes[24].status = 'target';
    setNodes(newNodes);
  }, []);

  const runFlooding = async () => {
    if (isSearching) return;
    setIsSearching(true);
    setMsgCount(0);
    
    // Reset statuses (keep target)
    const initialNodes = nodes.map(n => ({
        ...n, 
        status: n.id === 24 ? 'target' : 'idle'
    })) as Node[];
    setNodes(initialNodes);

    // BFS Queue
    let queue = [0]; // Start at top left
    let visited = new Set([0]);
    let currentNodes = [...initialNodes];
    
    // Set start node
    currentNodes[0].status = 'searching';
    setNodes([...currentNodes]);

    // Animation Loop
    const processLevel = async () => {
        if (queue.length === 0) {
            setIsSearching(false);
            return;
        }

        const nextQueue: number[] = [];
        let found = false;

        // Process current wave
        for (const nodeId of queue) {
            const node = currentNodes[nodeId];
            
            // Get neighbors (up, down, left, right)
            const neighbors = [
                nodeId - 5, // up
                nodeId + 5, // down
                (nodeId % 5 !== 0) ? nodeId - 1 : -1, // left
                (nodeId % 5 !== 4) ? nodeId + 1 : -1  // right
            ].filter(nid => nid >= 0 && nid < 25);

            for (const nid of neighbors) {
                if (!visited.has(nid)) {
                    visited.add(nid);
                    setMsgCount(prev => prev + 1); // Cost of query
                    
                    if (currentNodes[nid].status === 'target') {
                        currentNodes[nid].status = 'found';
                        found = true;
                    } else {
                        currentNodes[nid].status = 'visited';
                        nextQueue.push(nid);
                    }
                }
            }
        }

        setNodes([...currentNodes]);

        if (found) {
            setIsSearching(false);
        } else {
            setTimeout(() => {
                queue = nextQueue;
                processLevel();
            }, 400); // Speed of ripple
        }
    };

    setTimeout(processLevel, 400);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl">
        <div className="flex justify-between items-center mb-4">
            <div>
                <h3 className="text-xl font-bold text-cyan-400">Unstructured Network (Flooding)</h3>
                <p className="text-slate-400 text-sm">Searching involves asking everyone, who asks everyone else.</p>
            </div>
            <div className="bg-slate-900 px-4 py-2 rounded-lg border border-slate-700 flex items-center gap-3">
                <Activity className="w-5 h-5 text-orange-400" />
                <div className="flex flex-col">
                    <span className="text-xs text-slate-500 uppercase">Messages</span>
                    <span className="text-xl font-mono font-bold text-orange-400">{msgCount}</span>
                </div>
            </div>
        </div>

        <div className="relative bg-slate-900/80 p-8 rounded-lg border border-slate-700 flex justify-center">
            <div className="grid grid-cols-5 gap-4 md:gap-8">
                {nodes.map(node => (
                    <div 
                        key={node.id}
                        className={`
                            w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300
                            ${node.status === 'idle' ? 'bg-slate-800 border-slate-700 text-slate-600' : ''}
                            ${node.status === 'searching' ? 'bg-cyan-600 border-cyan-400 text-white shadow-[0_0_15px_rgba(6,182,212,0.6)] scale-110' : ''}
                            ${node.status === 'visited' ? 'bg-slate-700 border-cyan-800 text-cyan-700 animate-pulse' : ''}
                            ${node.status === 'target' ? 'bg-yellow-600/20 border-yellow-500 text-yellow-500' : ''}
                            ${node.status === 'found' ? 'bg-green-500 border-green-400 text-white shadow-[0_0_20px_rgba(34,197,94,0.8)] scale-125' : ''}
                        `}
                    >
                        {node.status === 'target' || node.status === 'found' ? <FileCheck className="w-5 h-5" /> : <div className="text-xs">{node.id}</div>}
                    </div>
                ))}
            </div>
            
            {/* Legend Overlay */}
            <div className="absolute bottom-4 right-4 bg-slate-800/90 p-3 rounded border border-slate-600 text-xs">
                <div className="flex items-center gap-2 mb-1"><div className="w-3 h-3 bg-cyan-600 rounded-full"></div> Start/Query</div>
                <div className="flex items-center gap-2 mb-1"><div className="w-3 h-3 bg-slate-700 border border-cyan-800 rounded-full"></div> Visited</div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 bg-yellow-600/20 border border-yellow-500 rounded-full"></div> Target</div>
            </div>
        </div>

        <div className="mt-6 flex justify-center">
            <button
                onClick={runFlooding}
                disabled={isSearching}
                className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-lg shadow-lg shadow-cyan-500/30 flex items-center gap-2"
            >
                <Search className="w-5 h-5" />
                {isSearching ? 'Flooding Network...' : 'Broadcast Search'}
            </button>
        </div>
      </div>
    </div>
  );
};