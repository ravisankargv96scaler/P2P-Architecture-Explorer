import React from 'react';
import { TabDefinition, TabId } from '../types';
import { Network, GitMerge, Radio, Share2, Globe, GraduationCap } from 'lucide-react';

interface Props {
  activeTab: TabId;
  onTabChange: (id: TabId) => void;
}

const tabs: { id: TabId; label: string; icon: React.FC<any> }[] = [
  { id: 'concept', label: 'Concept', icon: Network },
  { id: 'roles', label: 'Roles', icon: GitMerge },
  { id: 'flooding', label: 'Flooding', icon: Radio },
  { id: 'dht', label: 'DHT', icon: Share2 },
  { id: 'bittorrent', label: 'BitTorrent', icon: Globe },
  { id: 'quiz', label: 'Quiz', icon: GraduationCap },
];

export const TabNavigation: React.FC<Props> = ({ activeTab, onTabChange }) => {
  return (
    <div className="bg-slate-800/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-700 overflow-x-auto">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex space-x-1 md:space-x-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`
                  flex items-center gap-2 px-4 py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap
                  ${isActive 
                    ? 'border-cyan-500 text-cyan-400 bg-slate-800' 
                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-600'}
                `}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : ''}`} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};