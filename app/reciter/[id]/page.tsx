'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getReciters, getSuwar } from '@/services/api';
import { Reciter, Surah } from '@/types';
import { usePlayerStore } from '@/store/usePlayerStore';
import { Play, Pause } from 'lucide-react';

export default function ReciterPage() {
  const params = useParams();
  const id = params?.id as string;

  const [reciter, setReciter] = useState<Reciter | null>(null);
  const [allSuwar, setAllSuwar] = useState<Surah[]>([]);
  const [selectedMoshafIndex, setSelectedMoshafIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const { play, pause, currentSurah, isPlaying, currentReciter } = usePlayerStore();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [recitersData, suwarData] = await Promise.all([
            getReciters(),
            getSuwar()
        ]);

        const foundReciter = recitersData.find(r => r.id === Number(id));
        setReciter(foundReciter || null);
        setAllSuwar(suwarData);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
        fetchData();
    }
  }, [id]);

  if (loading) return (
    <div className="flex items-center justify-center h-full text-white">Loading...</div>
  );

  if (!reciter) return (
    <div className="flex items-center justify-center h-full text-white">Reciter not found</div>
  );

  const currentMoshaf = reciter.moshaf[selectedMoshafIndex];

  // Parse surah_list string into array of numbers
  const availableSurahIds = currentMoshaf.surah_list.split(',').map(s => Number(s.trim()));

  // Filter all suwar to get only the ones available for this moshaf
  const reciterSurahs = allSuwar.filter(s => availableSurahIds.includes(s.id));

  const handlePlay = (surah: Surah) => {
    if (currentSurah?.id === surah.id && currentReciter?.id === reciter.id) {
        if (isPlaying) pause();
        else play(surah, reciter, currentMoshaf.server, reciterSurahs); // Resume or replay
    } else {
        play(surah, reciter, currentMoshaf.server, reciterSurahs);
    }
  };

  return (
    <>
      <div className="flex flex-col md:flex-row items-end gap-6 mb-8 px-4">
        <div className="w-48 h-48 bg-zinc-700 rounded-full flex items-center justify-center text-6xl font-bold text-zinc-500 shadow-lg shrink-0">
          {reciter.letter}
        </div>
        <div className="flex flex-col gap-2 w-full">
            <span className="text-sm font-bold uppercase text-zinc-400">Reciter</span>
            <h1 className="text-3xl md:text-5xl font-bold text-white truncate">{reciter.name}</h1>
            <div className="text-zinc-400 mt-2 flex items-center gap-4">
                {reciter.moshaf.length > 1 ? (
                    <select
                        className="bg-zinc-800 text-white p-2 rounded border border-zinc-700 outline-none focus:border-green-500 cursor-pointer"
                        value={selectedMoshafIndex}
                        onChange={(e) => setSelectedMoshafIndex(Number(e.target.value))}
                    >
                        {reciter.moshaf.map((m, idx) => (
                            <option key={m.id} value={idx}>{m.name}</option>
                        ))}
                    </select>
                ) : (
                    <span className="text-zinc-300 bg-zinc-800 px-3 py-1 rounded-full text-sm">{reciter.moshaf[0].name}</span>
                )}
                <span className="text-sm text-zinc-500">{reciterSurahs.length} Surahs</span>
            </div>
        </div>
      </div>

      <div className="flex flex-col gap-1 pb-10">
        <div className="grid grid-cols-[48px_1fr] px-4 py-2 border-b border-zinc-800 text-zinc-400 text-xs font-semibold uppercase sticky top-0 bg-black/90 backdrop-blur-sm z-10">
            <span className="text-center">#</span>
            <span className="ml-4">Title</span>
        </div>

        {reciterSurahs.map((surah, index) => {
            const isActive = currentSurah?.id === surah.id && currentReciter?.id === reciter.id;

            return (
                <div
                    key={surah.id}
                    className={`group grid grid-cols-[48px_1fr] px-4 py-3 rounded-md cursor-pointer transition-colors ${isActive ? 'bg-zinc-800/60' : 'hover:bg-zinc-800/40'}`}
                    onClick={() => handlePlay(surah)}
                >
                    <div className="flex items-center justify-center relative w-6 mx-auto">
                        {isActive && isPlaying ? (
                            <div className="w-4 h-4 text-green-500">
                                <Pause size={16} fill="currentColor" />
                            </div>
                        ) : isActive && !isPlaying ? (
                             <div className="text-green-500">
                                <span className="group-hover:hidden">{index + 1}</span>
                                <Play size={16} className="hidden group-hover:block" fill="currentColor" />
                             </div>
                        ) : (
                            <div className="text-zinc-400 group-hover:text-white">
                                <span className="group-hover:hidden">{index + 1}</span>
                                <Play size={16} className="hidden group-hover:block" fill="white" />
                            </div>
                        )}
                    </div>
                    <div className={`ml-4 font-medium flex items-center ${isActive ? 'text-green-500' : 'text-zinc-300 group-hover:text-white'}`}>
                        {surah.name}
                    </div>
                </div>
            );
        })}
      </div>
    </>
  );
}
