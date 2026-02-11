import { getReciters } from "@/lib/api";
import ReciterCard from "@/components/ReciterCard";

export default async function Home() {
  const reciters = await getReciters();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">القراء</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {reciters.map((reciter) => (
          <ReciterCard key={reciter.id} reciter={reciter} />
        ))}
      </div>
    </div>
  );
}
