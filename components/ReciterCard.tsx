import Link from 'next/link';
import { Reciter } from '@/types';

interface ReciterCardProps {
  reciter: Reciter;
}

export default function ReciterCard({ reciter }: ReciterCardProps) {
  return (
    <Link href={`/reciter/${reciter.id}`} className="block p-4 bg-zinc-900 rounded-lg hover:bg-zinc-800 transition-colors group">
      <div className="flex flex-col items-center">
        <div className="w-32 h-32 rounded-full bg-zinc-700 mb-4 flex items-center justify-center text-4xl font-bold text-zinc-500 group-hover:text-white transition-colors">
            {reciter.letter}
        </div>
        <h3 className="text-white font-semibold text-center truncate w-full">{reciter.name}</h3>
        <p className="text-zinc-400 text-sm mt-1">{reciter.moshaf.length} Moshaf</p>
      </div>
    </Link>
  );
}
