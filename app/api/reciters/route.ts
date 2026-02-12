import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const res = await fetch('https://www.mp3quran.net/api/v3/reciters?language=ar', {
        headers: {
            'User-Agent': 'Mozilla/5.0 (compatible; QuranApp/1.0)',
            'Accept': 'application/json'
        }
    });
    if (!res.ok) throw new Error('Failed to fetch reciters');
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
  }
}
