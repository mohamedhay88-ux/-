import { Reciter, Surah } from '../types';

const API_BASE = '/api';

export const getReciters = async (): Promise<Reciter[]> => {
  try {
    const response = await fetch(`${API_BASE}/reciters`);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.reciters;
  } catch (error) {
    console.error('Error fetching reciters:', error);
    return [];
  }
};

export const getSuwar = async (): Promise<Surah[]> => {
  try {
    const response = await fetch(`${API_BASE}/suwar`);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.suwar;
  } catch (error) {
    console.error('Error fetching suwar:', error);
    return [];
  }
};

export const getAudioUrl = (server: string, surahId: number): string => {
  const paddedId = surahId.toString().padStart(3, '0');
  return `${server}${paddedId}.mp3`;
};
