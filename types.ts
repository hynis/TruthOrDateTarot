
export type CardType = 'TRUTH' | 'DARE' | 'LUCKY';
export type VibeType = 'FUNNY' | 'CHAOS' | 'DEEP';
export type GameMode = 'CHILL' | 'PARTY' | 'EXTREME' | 'COUPLE' | 'DEEP';

export interface GameCard {
  id: string;
  type: CardType;
  content: string;
  subtext?: string;
  color: string;
  icon: string;
  vibe?: VibeType;
}

export interface Player {
  id: string;
  name: string;
}

export type GamePhase = 'setup' | 'mode_select' | 'select' | 'draw' | 'result';

export interface AppState {
  currentCard: GameCard | null;
  isAnimating: boolean;
  history: GameCard[];
  players: Player[];
  activePlayer: Player | null;
  phase: GamePhase;
  selectedMode: GameMode | null;
}
