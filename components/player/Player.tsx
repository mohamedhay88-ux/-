'use client';

import { useEffect, useRef, useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { usePlayerStore } from '@/store/usePlayerStore';
import { getAudioUrl } from '@/services/api';

const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

export default function Player() {
  const {
    isPlaying,
    currentSurah,
    currentReciter,
    currentServer,
    pause,
    resume,
    next,
    prev,
    volume,
    setVolume
  } = usePlayerStore();

  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (audioRef.current) {
        audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (currentSurah && currentReciter && currentServer && audioRef.current) {
        const url = getAudioUrl(currentServer, currentSurah.id);

        if (audioRef.current.src !== url) {
             audioRef.current.src = url;
             if (isPlaying) audioRef.current.play();
        } else {
            if (isPlaying) audioRef.current.play();
            else audioRef.current.pause();
        }
    } else if (audioRef.current) {
        audioRef.current.pause();
    }
  }, [currentSurah, currentReciter, currentServer, isPlaying]);

  // Handle play/pause toggle effect
  useEffect(() => {
     if (audioRef.current) {
         if (isPlaying) audioRef.current.play().catch(e => console.error(e));
         else audioRef.current.pause();
     }
  }, [isPlaying]);


  if (!currentSurah || !currentReciter) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 h-24 bg-zinc-900 border-t border-zinc-800 px-4 flex items-center justify-between z-50">
      <div className="flex items-center w-1/3">
         <div className="ml-4">
             <div className="text-white hover:underline cursor-pointer text-sm font-semibold">{currentSurah.name}</div>
             <div className="text-xs text-zinc-400 hover:underline cursor-pointer">{currentReciter.name}</div>
         </div>
      </div>

      <div className="flex flex-col items-center w-1/3">
        <div className="flex items-center gap-6 mb-2">
            <button className="text-zinc-400 hover:text-white" onClick={prev}><SkipBack size={20} /></button>
            <button
                className="bg-white rounded-full p-2 hover:scale-105 transition-transform"
                onClick={isPlaying ? pause : resume}
            >
                {isPlaying ? <Pause size={20} className="text-black" /> : <Play size={20} className="text-black ml-1" />}
            </button>
            <button className="text-zinc-400 hover:text-white" onClick={next}><SkipForward size={20} /></button>
        </div>

        <div className="w-full flex items-center gap-2 text-xs text-zinc-400">
            <span>{formatTime(currentTime)}</span>
            <input
                type="range"
                min="0"
                max={duration || 0}
                value={currentTime}
                onChange={(e) => {
                    const newTime = parseFloat(e.target.value);
                    setCurrentTime(newTime);
                    if (audioRef.current) audioRef.current.currentTime = newTime;
                }}
                className="flex-1 accent-white h-1 bg-zinc-600 rounded-full appearance-none cursor-pointer"
            />
            <span>{formatTime(duration)}</span>
        </div>

        <audio
            ref={audioRef}
            onEnded={next}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        />
      </div>

      <div className="flex items-center justify-end w-1/3 gap-2">
         <Volume2 size={20} className="text-zinc-400" />
         <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-24 accent-green-500 h-1 bg-zinc-600 rounded-full appearance-none cursor-pointer"
         />
      </div>
    </div>
  );
}
