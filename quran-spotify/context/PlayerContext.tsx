"use client";

import { createContext, useContext, useState, ReactNode } from 'react';
import { Reciter, Surah, Moshaf } from '@/lib/api';

interface PlayerState {
  isPlaying: boolean;
  currentSurah: Surah | null;
  currentReciter: Reciter | null;
  currentMoshaf: Moshaf | null;
  playlist: Surah[];
  playTrack: (surah: Surah, reciter: Reciter, moshaf: Moshaf, playlist: Surah[]) => void;
  togglePlay: () => void;
  playNext: () => void;
  playPrev: () => void;
  setIsPlaying: (isPlaying: boolean) => void;
}

const PlayerContext = createContext<PlayerState | undefined>(undefined);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSurah, setCurrentSurah] = useState<Surah | null>(null);
  const [currentReciter, setCurrentReciter] = useState<Reciter | null>(null);
  const [currentMoshaf, setCurrentMoshaf] = useState<Moshaf | null>(null);
  const [playlist, setPlaylist] = useState<Surah[]>([]);

  const playTrack = (surah: Surah, reciter: Reciter, moshaf: Moshaf, newPlaylist: Surah[]) => {
    setCurrentSurah(surah);
    setCurrentReciter(reciter);
    setCurrentMoshaf(moshaf);
    setPlaylist(newPlaylist);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    if (currentSurah) {
      setIsPlaying(!isPlaying);
    }
  };

  const playNext = () => {
    if (!currentSurah || playlist.length === 0) return;
    const currentIndex = playlist.findIndex(s => s.id === currentSurah.id);
    if (currentIndex < playlist.length - 1) {
      setCurrentSurah(playlist[currentIndex + 1]);
      setIsPlaying(true);
    }
  };

  const playPrev = () => {
    if (!currentSurah || playlist.length === 0) return;
    const currentIndex = playlist.findIndex(s => s.id === currentSurah.id);
    if (currentIndex > 0) {
      setCurrentSurah(playlist[currentIndex - 1]);
      setIsPlaying(true);
    }
  };

  return (
    <PlayerContext.Provider value={{
      isPlaying,
      currentSurah,
      currentReciter,
      currentMoshaf,
      playlist,
      playTrack,
      togglePlay,
      playNext,
      playPrev,
      setIsPlaying
    }}>
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) throw new Error("usePlayer must be used within PlayerProvider");
  return context;
}
