"use client";

import { Play, Pause, SkipBack, SkipForward, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { usePlayer } from "@/context/PlayerContext";

export default function Player() {
  const { isPlaying, currentSurah, currentReciter, currentMoshaf, togglePlay, playNext, playPrev, setIsPlaying } = usePlayer();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);

  // Handle Play/Pause
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.error("Play failed:", error);
                // Auto-pause if play fails (e.g. not loaded yet)
                // setIsPlaying(false); // Don't force pause, let it retry or stay in loading state
            });
        }
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  // Update time
  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      setDuration(audioRef.current.duration || 0);
      setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100);
    }
  };

  const handleEnded = () => {
    playNext();
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (audioRef.current) {
      const seekTime = (Number(e.target.value) / 100) * duration;
      audioRef.current.currentTime = seekTime;
      setProgress(Number(e.target.value));
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newVolume = Number(e.target.value);
      setVolume(newVolume);
      if (audioRef.current) {
          audioRef.current.volume = newVolume;
      }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  if (!currentSurah || !currentMoshaf) return null;

  const audioUrl = `${currentMoshaf.server}${currentSurah.id.toString().padStart(3, '0')}.mp3`;

  return (
    <div className="fixed bottom-0 w-full bg-black border-t border-neutral-800 p-4 h-24 flex items-center justify-between text-white z-50 ltr" dir="ltr">
        <audio
            ref={audioRef}
            src={audioUrl}
            onTimeUpdate={handleTimeUpdate}
            onEnded={handleEnded}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            autoPlay
        />

        {/* Track Info (RTL for Arabic text) */}
        <div className="flex items-center gap-x-4 w-[30%] rtl" dir="rtl">
             <div className="flex flex-col">
                 <p className="font-semibold text-sm hover:underline cursor-pointer">{currentSurah.name}</p>
                 <p className="text-xs text-neutral-400 hover:underline cursor-pointer">{currentReciter?.name}</p>
             </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col items-center w-[40%] gap-y-2">
            <div className="flex items-center gap-x-6">
                 <SkipBack onClick={playPrev} className="text-neutral-400 hover:text-white cursor-pointer transition" size={20} />
                 <div
                    onClick={togglePlay}
                    className="h-10 w-10 flex items-center justify-center rounded-full bg-white p-1 cursor-pointer hover:scale-110 transition active:scale-95"
                 >
                    {isPlaying ? <Pause size={20} className="text-black fill-black" /> : <Play size={20} className="text-black fill-black ml-1" />}
                 </div>
                 <SkipForward onClick={playNext} className="text-neutral-400 hover:text-white cursor-pointer transition" size={20} />
            </div>
            <div className="w-full flex items-center gap-x-2">
                 <span className="text-xs text-neutral-400 min-w-[40px] text-right">{formatTime(currentTime)}</span>
                 <input
                    type="range"
                    min="0"
                    max="100"
                    value={progress || 0}
                    onChange={handleSeek}
                    className="w-full h-1 bg-neutral-600 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full hover:[&::-webkit-slider-thumb]:bg-green-500"
                 />
                 <span className="text-xs text-neutral-400 min-w-[40px]">{formatTime(duration)}</span>
            </div>
        </div>

        {/* Volume */}
        <div className="flex items-center justify-end w-[30%] gap-x-2">
            <Volume2 size={20} className="text-neutral-400" />
            <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={handleVolumeChange}
                className="w-24 h-1 bg-neutral-600 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full hover:[&::-webkit-slider-thumb]:bg-green-500"
            />
        </div>
    </div>
  );
}
