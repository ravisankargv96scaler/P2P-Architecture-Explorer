export type TabId = 'concept' | 'roles' | 'flooding' | 'dht' | 'bittorrent' | 'quiz';

export interface TabDefinition {
  id: TabId;
  label: string;
  title: string;
}

export interface NodePosition {
  id: number;
  x: number;
  y: number;
  isDead?: boolean;
  isTarget?: boolean;
  isSearcher?: boolean;
  hasFile?: boolean;
  connections: number[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}