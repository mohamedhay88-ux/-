"use client";

import { Play } from "lucide-react";
import { Surah } from "@/lib/api";

interface TrackListProps {
  surahs: Surah[];
  onPlay: (surah: Surah) => void;
  currentSurahId?: number;
  isPlaying?: boolean;
}

export default function TrackList({ surahs, onPlay, currentSurahId, isPlaying }: TrackListProps) {
  return (
    <div className="flex flex-col w-full pb-4">
      <div className="grid grid-cols-[auto_1fr_auto] gap-4 px-4 py-2 text-neutral-400 border-b border-neutral-800 text-sm mb-2 sticky top-0 bg-neutral-900 z-10">
        <span className="w-8 text-center">#</span>
        <span>العنوان</span>
        <span>النوع</span>
      </div>
      {surahs.map((surah, index) => {
        const isCurrent = currentSurahId === surah.id;
        return (
          <div
              key={surah.id}
              onClick={() => onPlay(surah)}
              className={`grid grid-cols-[auto_1fr_auto] gap-4 px-4 py-2 hover:bg-white/10 rounded-md cursor-pointer group transition items-center ${isCurrent ? 'text-green-500' : 'text-neutral-300'}`}
          >
              <div className="w-8 flex items-center justify-center">
                 {isCurrent && isPlaying ? (
                    <div className="flex gap-[2px] items-end h-3">
                        <div className="w-[3px] bg-green-500 animate-[bounce_1s_infinite] h-full"></div>
                        <div className="w-[3px] bg-green-500 animate-[bounce_1.2s_infinite] h-[60%]"></div>
                        <div className="w-[3px] bg-green-500 animate-[bounce_0.8s_infinite] h-[80%]"></div>
                    </div>
                 ) : (
                    <>
                      <span className="group-hover:hidden text-neutral-400">{index + 1}</span>
                      <Play size={16} className="hidden group-hover:block text-white fill-white" />
                    </>
                 )}
              </div>
              <div className="flex flex-col">
                  <span className={`text-base ${isCurrent ? 'text-green-500' : 'text-white'}`}>{surah.name}</span>
              </div>
              <div className="flex items-center text-sm text-neutral-500">
                  {surah.makkia ? 'مكية' : 'مدنية'}
              </div>
          </div>
        );
      })}
    </div>
  );
}
