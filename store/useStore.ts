import { create } from 'zustand';
import { Reciter, Surah } from '../types';

interface AppState {
  // Splash Screen
  showSplash: boolean;
  hideSplash: () => void;

  // Player
  isPlaying: boolean;
  currentSurah: Surah | null;
  currentReciter: Reciter | null;
  currentServer: string | null;
  playlist: Surah[];
  volume: number;
  searchTerm: string;

  play: (surah: Surah, reciter: Reciter, server: string, playlist?: Surah[]) => void;
  pause: () => void;
  resume: () => void;
  next: () => void;
  prev: () => void;
  setVolume: (volume: number) => void;
  setSearchTerm: (term: string) => void;
}

export const useStore = create<AppState>((set, get) => ({
  // Splash Screen
  showSplash: true,
  hideSplash: () => set({ showSplash: false }),

  // Player
  isPlaying: false,
  currentSurah: null,
  currentReciter: null,
  currentServer: null,
  playlist: [],
  volume: 1,
  searchTerm: '',

  play: (surah, reciter, server, playlist) => {
    set((state) => ({
      isPlaying: true,
      currentSurah: surah,
      currentReciter: reciter,
      currentServer: server,
      playlist: playlist || state.playlist,
    }));
  },

  pause: () => set({ isPlaying: false }),

  resume: () => set({ isPlaying: true }),

  next: () => {
    const { playlist, currentSurah } = get();
    if (!currentSurah || playlist.length === 0) return;

    const currentIndex = playlist.findIndex((s) => s.id === currentSurah.id);
    if (currentIndex < playlist.length - 1) {
      set({ currentSurah: playlist[currentIndex + 1] });
    }
  },

  prev: () => {
    const { playlist, currentSurah } = get();
    if (!currentSurah || playlist.length === 0) return;

    const currentIndex = playlist.findIndex((s) => s.id === currentSurah.id);
    if (currentIndex > 0) {
      set({ currentSurah: playlist[currentIndex - 1] });
    }
  },

  setVolume: (volume) => set({ volume }),

  setSearchTerm: (searchTerm) => set({ searchTerm }),
}));
