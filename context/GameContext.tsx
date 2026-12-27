import { createContext, ReactNode, useContext, useMemo, useReducer } from 'react';

export const MAX_PLAYERS = 15;

const playerColors = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FECA57',
  '#FF9FF3', '#54A0FF', '#5F27CD', '#00D2D3', '#FF9F43',
  '#FC5C65', '#26DE81', '#2D98DA', '#A55EEA', '#FD79A8',
];

export interface Player {
  id: string;
  name: string;
  color: string;
}

export interface GameState {
  players: Player[];
  currentIndex: number;
  round: number;
  started: boolean;
  nextId: number;
}

export type GameAction =
  | { type: 'add'; name: string }
  | { type: 'remove'; id: string }
  | { type: 'start' }
  | { type: 'restart' }
  | { type: 'nextTurn'; playerId: string };

export const initialState: GameState = {
  players: [],
  currentIndex: 0,
  round: 1,
  started: false,
  nextId: 1,
};

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'add': {
      if (state.players.length >= MAX_PLAYERS) return state;
      const used = state.players.map((player) => player.color);
      const color = playerColors.find((c) => !used.includes(c)) ?? playerColors[0];
      const player = { id: String(state.nextId), name: action.name, color };
      return { ...state, players: [...state.players, player], nextId: state.nextId + 1 };
    }
    case 'remove': {
      const index = state.players.findIndex((player) => player.id === action.id);
      if (index === -1) return state;
      const players = state.players.filter((player) => player.id !== action.id);
      if (players.length === 0) return { ...initialState, nextId: state.nextId };

      // El turno se mantiene en la misma persona; si sale quien jugaba, pasa a la siguiente.
      let { currentIndex, round } = state;
      if (index < currentIndex) {
        currentIndex -= 1;
      } else if (currentIndex >= players.length) {
        currentIndex = 0;
        round += 1;
      }
      return { ...state, players, currentIndex, round };
    }
    case 'start':
      return state.players.length > 0 ? { ...state, started: true } : state;
    case 'restart':
      return { ...state, currentIndex: 0, round: 1 };
    case 'nextTurn': {
      // Evita saltarse a alguien si el turno ya cambió (p. ej. en otro modo).
      if (state.players[state.currentIndex]?.id !== action.playerId) return state;
      const currentIndex = (state.currentIndex + 1) % state.players.length;
      return { ...state, currentIndex, round: state.round + (currentIndex === 0 ? 1 : 0) };
    }
  }
}

function useGameValue() {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  return useMemo(
    () => ({ ...state, currentPlayer: state.players[state.currentIndex], dispatch }),
    [state]
  );
}

const GameContext = createContext<ReturnType<typeof useGameValue> | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  return <GameContext.Provider value={useGameValue()}>{children}</GameContext.Provider>;
}

export function useGame() {
  const value = useContext(GameContext);
  if (!value) throw new Error('useGame debe usarse dentro de GameProvider');
  return value;
}
