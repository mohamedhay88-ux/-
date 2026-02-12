'use client';

import { useEffect, useState } from 'react';
import ReciterCard from '@/components/reciter/ReciterCard';
import { getReciters } from '@/services/api';
import { Reciter } from '@/types';
import { usePlayerStore } from '@/store/usePlayerStore';

export default function Home() {
  const [reciters, setReciters] = useState<Reciter[]>([]);
  const { searchTerm } = usePlayerStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getReciters();
      setReciters(data);
      setLoading(false);
    };
    fetchData();
  }, []);

  const filteredReciters = reciters.filter(reciter =>
    reciter.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white mb-2">Reciters</h1>
      </div>

      {loading ? (
          <div className="text-white">Loading...</div>
      ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {filteredReciters.map(reciter => (
              <ReciterCard key={reciter.id} reciter={reciter} />
            ))}
          </div>
      )}
    </>
  );
}
