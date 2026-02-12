'use client';

import Link from 'next/link';
import { Home, Search, Library } from 'lucide-react';
import { usePlayerStore } from '@/store/usePlayerStore';

export default function Sidebar() {
  const { setSearchTerm, searchTerm } = usePlayerStore();

  return (
    <div className="w-64 bg-black h-full flex flex-col p-6 space-y-6">
      <div className="text-white text-2xl font-bold flex items-center gap-2">
        <span>Quran Spotify</span>
      </div>

      <nav className="space-y-4">
        <Link href="/" className="flex items-center gap-4 text-zinc-400 hover:text-white transition-colors">
          <Home size={24} />
          <span className="font-semibold">Home</span>
        </Link>
        <div className="flex items-center gap-4 text-zinc-400 hover:text-white transition-colors cursor-pointer">
          <Search size={24} />
          <span className="font-semibold">Search</span>
        </div>
        <div className="flex items-center gap-4 text-zinc-400 hover:text-white transition-colors cursor-pointer">
           <Library size={24} />
           <span className="font-semibold">Your Library</span>
        </div>
      </nav>

      <div className="mt-4">
          <input
            type="text"
            placeholder="Search reciters..."
            className="w-full bg-zinc-800 text-white px-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Playlists or other links could go here */}
      </div>
    </div>
  );
}
