import React, { useState, useEffect } from 'react';
import { Download, Upload, Monitor, HardDrive } from 'lucide-react';

export const Tab2DualRole: React.FC = () => {
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);

  useEffect(() => {
    let interval: number;
    if (isSimulating && downloadProgress < 100) {
      interval = window.setInterval(() => {
        setDownloadProgress(prev => Math.min(prev + 1, 100));
      }, 50);
    } else if (downloadProgress >= 100) {
      setIsSimulating(false);
    }
    return () => clearInterval(interval);
  }, [isSimulating, downloadProgress]);

  const startSimulation = () => {
    setDownloadProgress(0);
    setIsSimulating(true);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl">
        <h3 className="text-xl font-bold text-violet-400 mb-2">The Dual Role: Servent</h3>
        <p className="text-slate-300 mb-8">
          In P2P, there are no pure clients or servers. You act as a <strong>Client</strong> when downloading
          and a <strong>Server</strong> when uploading pieces you already have to others.
        </p>

        <div className="relative h-80 bg-slate-900/50 rounded-lg border border-slate-700 overflow-hidden flex items-center justify-center">
          
          {/* Central Node (Me) */}
          <div className="relative z-20 flex flex-col items-center">
            <div className="w-20 h-20 bg-violet-600 rounded-full flex items-center justify-center shadow-lg shadow-violet-500/50 border-4 border-slate-800">
              <Monitor className="w-10 h-10 text-white" />
            </div>
            <div className="mt-2 text-white font-bold bg-slate-800 px-3 py-1 rounded-full text-sm border border-slate-600">
              My Node
            </div>
            
            {/* Progress Bar inside central area context */}
            <div className="mt-2 w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-green-500 transition-all duration-75"
                style={{ width: `${downloadProgress}%` }}
              />
            </div>
            <div className="text-xs text-slate-400 mt-1">{downloadProgress}% Complete</div>
          </div>

          {/* Peers */}
          {[0, 72, 144, 216, 288].map((deg, i) => {
             const x = 50 + 35 * Math.cos(deg * Math.PI / 180);
             const y = 50 + 35 * Math.sin(deg * Math.PI / 180);
             return (
               <div key={i} className="absolute z-10" style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}>
                 <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center border-2 border-slate-600">
                    <HardDrive className="w-6 h-6 text-slate-400" />
                 </div>
               </div>
             );
          })}

          {/* Incoming Arrows (Download) */}
          {isSimulating && [0, 72, 144, 216, 288].map((deg, i) => (
             <div 
                key={`in-${i}`}
                className="absolute w-24 h-1 bg-gradient-to-l from-green-500 to-transparent opacity-0 animate-pulse"
                style={{
                  top: '50%',
                  left: '50%',
                  transform: `rotate(${deg}deg) translate(40px)`,
                  transformOrigin: '0 0',
                  animation: 'flowIn 1s infinite linear'
                }}
             />
          ))}

          {/* Outgoing Arrows (Upload) - Only appear after some progress */}
          {isSimulating && downloadProgress > 20 && [36, 108, 180, 252, 324].map((deg, i) => (
             <div 
                key={`out-${i}`}
                className="absolute w-24 h-1 bg-gradient-to-r from-violet-500 to-transparent opacity-0"
                style={{
                  top: '50%',
                  left: '50%',
                  transform: `rotate(${deg}deg) translate(40px)`,
                  transformOrigin: '0 0',
                  animation: 'flowOut 1s infinite linear reverse'
                }}
             />
          ))}

          <style>{`
            @keyframes flowIn {
              0% { transform: rotate(var(--rot)) translate(60px); opacity: 0; }
              50% { opacity: 1; }
              100% { transform: rotate(var(--rot)) translate(30px); opacity: 0; }
            }
            @keyframes flowOut {
               0% { transform: rotate(var(--rot)) translate(30px); opacity: 0; }
               50% { opacity: 1; }
               100% { transform: rotate(var(--rot)) translate(80px); opacity: 0; }
            }
          `}</style>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-4">
          <button
            onClick={startSimulation}
            disabled={isSimulating && downloadProgress < 100}
            className="px-6 py-3 bg-green-600 hover:bg-green-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-bold text-white shadow-lg flex items-center justify-center gap-2"
          >
            <Download className="w-5 h-5" />
            {isSimulating ? 'Transferring...' : 'Download File'}
          </button>
          
          <div className={`px-6 py-3 bg-violet-900/50 rounded-lg border border-violet-500/50 flex items-center gap-2 transition-opacity duration-500 ${isSimulating && downloadProgress > 20 ? 'opacity-100' : 'opacity-30'}`}>
            <Upload className="w-5 h-5 text-violet-400" />
            <span className="text-violet-200 font-medium">Auto-Uploading Chunks</span>
          </div>
        </div>
      </div>
    </div>
  );
};