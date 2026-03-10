import Sidebar from './Sidebar';
import Player from '@/components/player/Player';
import { SplashScreen } from '@/components/SplashScreen';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-black overflow-hidden">
      <SplashScreen />
      <Sidebar />
      <div className="flex-1 flex flex-col relative bg-gradient-to-b from-zinc-800 to-black overflow-hidden rounded-lg m-2 ml-0">
          <main className="flex-1 overflow-y-auto p-8 pb-24">
            {children}
          </main>
          <Player />
      </div>
    </div>
  );
}
