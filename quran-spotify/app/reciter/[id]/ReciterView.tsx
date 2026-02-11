"use client";

import { Reciter, Moshaf, Surah } from "@/lib/api";
import TrackList from "@/components/TrackList";
import { usePlayer } from "@/context/PlayerContext";
import { User } from "lucide-react";

interface ReciterViewProps {
  reciter: Reciter;
  moshaf: Moshaf;
  surahs: Surah[];
}

export default function ReciterView({ reciter, moshaf, surahs }: ReciterViewProps) {
  const { playTrack, currentSurah, isPlaying, currentReciter } = usePlayer();

  const handlePlay = (surah: Surah) => {
    playTrack(surah, reciter, moshaf, surahs);
  };

  // Check if the current playing track belongs to this reciter
  const isCurrentReciter = currentReciter?.id === reciter.id;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-center md:items-end gap-6 p-6 bg-gradient-to-b from-neutral-700/50 to-neutral-900">
        <div className="w-52 h-52 bg-neutral-800 rounded-full shadow-2xl flex items-center justify-center shrink-0 border-4 border-neutral-900 overflow-hidden relative">
             <div className="absolute inset-0 bg-gradient-to-br from-neutral-700 to-neutral-900"></div>
             <User size={120} className="text-neutral-500 relative z-10" />
        </div>
        <div className="flex flex-col gap-2 mb-4 text-center md:text-right">
            <p className="text-sm font-bold uppercase tracking-wider">قارئ</p>
            <h1 className="text-3xl md:text-5xl font-black text-white">{reciter.name}</h1>
            <p className="text-neutral-400 mt-2">{moshaf.name}</p>
            <p className="text-neutral-400">{surahs.length} سورة</p>
        </div>
      </div>

      {/* Tracks */}
      <div className="bg-black/20 flex-1 p-6">
         <TrackList
            surahs={surahs}
            onPlay={handlePlay}
            currentSurahId={isCurrentReciter ? currentSurah?.id : undefined}
            isPlaying={isPlaying && isCurrentReciter}
         />
      </div>
    </div>
  );
}
