import React, { useState } from 'react';
import { TabNavigation } from './components/TabNavigation';
import { Tab1Concept } from './components/Tab1Concept';
import { Tab2DualRole } from './components/Tab2DualRole';
import { Tab3Flooding } from './components/Tab3Flooding';
import { Tab4DHT } from './components/Tab4DHT';
import { Tab5BitTorrent } from './components/Tab5BitTorrent';
import { Tab6Quiz } from './components/Tab6Quiz';
import { TabId } from './types';
import { Share2 } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('concept');

  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-slate-100 font-sans selection:bg-cyan-500/30">
      
      {/* Header */}
      <header className="bg-slate-950 border-b border-slate-800 py-6">
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-4">
          <div className="p-3 bg-cyan-500/10 rounded-xl border border-cyan-500/30">
            <Share2 className="w-8 h-8 text-cyan-400" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              P2P Architecture Explorer
            </h1>
            <p className="text-slate-400 text-sm mt-1">Interactive guide to decentralized systems</p>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {activeTab === 'concept' && <Tab1Concept />}
          {activeTab === 'roles' && <Tab2DualRole />}
          {activeTab === 'flooding' && <Tab3Flooding />}
          {activeTab === 'dht' && <Tab4DHT />}
          {activeTab === 'bittorrent' && <Tab5BitTorrent />}
          {activeTab === 'quiz' && <Tab6Quiz />}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-6 text-center text-slate-500 text-sm">
          <p>Designed for Developers & System Architects</p>
          <p className="mt-2">Built with React & Tailwind</p>
        </div>
      </footer>
    </div>
  );
};

export default App;