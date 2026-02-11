import axios from 'axios';
import { Reciter, Surah } from '../types';

const API_BASE = 'https://www.mp3quran.net/api/v3';

export const getReciters = async (): Promise<Reciter[]> => {
  try {
    const response = await axios.get(`${API_BASE}/reciters?language=ar`);
    return response.data.reciters;
  } catch (error) {
    console.error('Error fetching reciters:', error);
    return [];
  }
};

export const getSuwar = async (): Promise<Surah[]> => {
  try {
    const response = await axios.get(`${API_BASE}/suwar?language=ar`);
    return response.data.suwar;
  } catch (error) {
    console.error('Error fetching suwar:', error);
    return [];
  }
};

export const getAudioUrl = (server: string, surahId: number): string => {
  const paddedId = surahId.toString().padStart(3, '0');
  return `${server}${paddedId}.mp3`;
};
