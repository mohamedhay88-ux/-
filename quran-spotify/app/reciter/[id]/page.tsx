import { getReciters, getSuwar } from "@/lib/api";
import { notFound } from "next/navigation";
import ReciterView from "./ReciterView";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ReciterPage({ params }: PageProps) {
  const { id } = await params;
  const reciters = await getReciters();
  const suwar = await getSuwar();

  const reciter = reciters.find((r) => r.id === parseInt(id));

  if (!reciter) {
    notFound();
  }

  // Default to first moshaf
  // Ideally we would allow selecting moshaf, but for filtering simplicity we pick 0
  const moshaf = reciter.moshaf[0];

  if (!moshaf) {
      return <div className="p-10 text-center">لا توجد مصاحف متاحة لهذا القارئ</div>;
  }

  const availableSurahIds = moshaf.surah_list.split(',').map(Number);
  const reciterSurahs = suwar.filter(s => availableSurahIds.includes(s.id));

  // Sort them by ID
  reciterSurahs.sort((a, b) => a.id - b.id);

  return (
    <ReciterView reciter={reciter} moshaf={moshaf} surahs={reciterSurahs} />
  );
}
