// store/useTournamentStore.ts
import { create } from 'zustand';

// Definimos cómo se verá la memoria de nuestros partidos
type MatchScores = {
  // Guardaremos los goles usando un ID único para cada partido (ej. "MEX-CAN")
  [matchId: string]: { home: number; away: number };
};

interface TournamentStore {
  scores: MatchScores;
  setScore: (matchId: string, home: number, away: number) => void;
}

export const useTournamentStore = create<TournamentStore>((set) => ({
  scores: {},
  
  // Función para guardar o actualizar un resultado
  setScore: (matchId, home, away) => 
    set((state) => ({
      scores: {
        ...state.scores,
        [matchId]: { home, away },
      },
    })),
}));