export interface Moshaf {
  id: number;
  name: string;
  server: string;
  surah_total: number;
  moshaf_type: number;
  surah_list: string;
}

export interface Reciter {
  id: number;
  name: string;
  letter: string;
  date: string;
  moshaf: Moshaf[];
}

export interface Surah {
  id: number;
  name: string;
  start_page: number;
  end_page: number;
  makkia: number;
  type: number;
}

const API_BASE_URL = "https://mp3quran.net/api/v3";

export async function getReciters(): Promise<Reciter[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/reciters?language=ar`, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error("Failed to fetch reciters");
    const data = await res.json();
    return data.reciters;
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function getSuwar(): Promise<Surah[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/suwar?language=ar`, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error("Failed to fetch suwar");
    const data = await res.json();
    return data.suwar;
  } catch (error) {
    console.error(error);
    return [];
  }
}
