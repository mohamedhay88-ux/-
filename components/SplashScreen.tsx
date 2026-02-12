'use client';

import { useEffect } from 'react';
import { useStore } from '@/store/useStore';

export function SplashScreen() {
  const hideSplash = useStore(s => s.hideSplash);
  const showSplash = useStore(s => s.showSplash);

  useEffect(() => {
    const t = setTimeout(hideSplash, 4200);
    return () => clearTimeout(t);
  }, [hideSplash]);

  if (!showSplash) return null;

  return (
    <div className="fixed inset-0 z-[999] flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at center, #0f1a0f 0%, #050505 70%, #000 100%)' }}>

      {/* Animated Islamic geometric background */}
      <div className="absolute inset-0 opacity-[0.04] islamic-pattern" />

      {/* Animated concentric rings */}
      {[1, 2, 3, 4].map(i => (
        <div key={i} className="absolute rounded-full border opacity-[0.06]"
          style={{
            width: `${i * 200}px`, height: `${i * 200}px`,
            borderColor: i % 2 === 0 ? '#D4AF37' : '#1DB954',
            animation: `ripple ${3 + i}s ease-out infinite ${i * 0.5}s`,
          }} />
      ))}

      {/* Floating stars */}
      {[...Array(8)].map((_, i) => (
        <div key={i} className="absolute"
          style={{
            top: `${15 + (i * 10)}%`,
            left: `${10 + (i * 11)}%`,
            animation: `floatStar ${3 + (i * 0.5)}s ease-in-out infinite ${i * 0.3}s`,
          }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="#D4AF37" opacity="0.15">
            <path d="M12 2l2.4 7.4H22l-6 4.6 2.3 7L12 16.4 5.7 21l2.3-7L2 9.4h7.6z"/>
          </svg>
        </div>
      ))}

      {/* Main Logo Container */}
      <div className="relative z-10 flex flex-col items-center"
        style={{ animation: 'splashLogo 1.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards' }}>

        {/* Outer rotating octagonal border */}
        <div className="relative mb-10">
          <div className="absolute -inset-8 rounded-full opacity-30"
            style={{
              border: '1px dashed #D4AF37',
              animation: 'spinSlow 30s linear infinite',
            }} />
          <div className="absolute -inset-4 rounded-full opacity-20"
            style={{
              border: '1px solid #1DB954',
              animation: 'spinSlow 20s linear infinite reverse',
            }} />

          {/* Main Logo */}
          <div className="w-40 h-40 rounded-full flex items-center justify-center relative"
            style={{
              background: 'linear-gradient(145deg, #0d2818 0%, #0a1f14 50%, #071510 100%)',
              animation: 'glowPulse 3s ease-in-out infinite',
              border: '2px solid rgba(212,175,55,0.3)',
            }}>

            {/* Inner decorative ring */}
            <div className="absolute inset-2 rounded-full border border-gold/20" />
            <div className="absolute inset-4 rounded-full border border-sp-green/15" />

            {/* Islamic Star Pattern - 8-pointed star */}
            <svg viewBox="0 0 200 200" className="w-28 h-28 absolute" style={{ opacity: 0.08 }}>
              <polygon points="100,10 120,80 190,80 135,120 155,190 100,150 45,190 65,120 10,80 80,80"
                fill="none" stroke="#D4AF37" strokeWidth="1"/>
              <polygon points="100,10 120,80 190,80 135,120 155,190 100,150 45,190 65,120 10,80 80,80"
                fill="none" stroke="#D4AF37" strokeWidth="1" transform="rotate(45 100 100)"/>
            </svg>

            {/* Quran Icon */}
            <div className="relative z-10 flex flex-col items-center">
              <svg viewBox="0 0 64 64" className="w-16 h-16 mb-1" fill="none">
                {/* Book shape */}
                <path d="M32 12C28 10 22 9 16 9C12 9 8 10 5 11V50C8 49 12 48 16 48C22 48 28 49 32 52C36 49 42 48 48 48C52 48 56 49 59 50V11C56 10 52 9 48 9C42 9 36 10 32 12Z"
                  fill="url(#bookGrad)" stroke="#D4AF37" strokeWidth="1.2" strokeLinejoin="round"/>
                {/* Center line */}
                <line x1="32" y1="14" x2="32" y2="50" stroke="#D4AF37" strokeWidth="0.8" opacity="0.5"/>
                {/* Text lines left */}
                <line x1="12" y1="20" x2="27" y2="20" stroke="#D4AF37" strokeWidth="0.6" opacity="0.3"/>
                <line x1="12" y1="26" x2="25" y2="26" stroke="#D4AF37" strokeWidth="0.6" opacity="0.3"/>
                <line x1="12" y1="32" x2="27" y2="32" stroke="#D4AF37" strokeWidth="0.6" opacity="0.3"/>
                <line x1="12" y1="38" x2="24" y2="38" stroke="#D4AF37" strokeWidth="0.6" opacity="0.3"/>
                {/* Text lines right */}
                <line x1="37" y1="20" x2="52" y2="20" stroke="#D4AF37" strokeWidth="0.6" opacity="0.3"/>
                <line x1="37" y1="26" x2="50" y2="26" stroke="#D4AF37" strokeWidth="0.6" opacity="0.3"/>
                <line x1="37" y1="32" x2="52" y2="32" stroke="#D4AF37" strokeWidth="0.6" opacity="0.3"/>
                <line x1="37" y1="38" x2="49" y2="38" stroke="#D4AF37" strokeWidth="0.6" opacity="0.3"/>
                {/* Crescent on top */}
                <circle cx="32" cy="6" r="4" fill="none" stroke="#1DB954" strokeWidth="1" opacity="0.6"/>
                <circle cx="34" cy="5" r="3" fill="#0a1f14"/>
                <defs>
                  <linearGradient id="bookGrad" x1="5" y1="9" x2="59" y2="52">
                    <stop offset="0%" stopColor="#1DB954" stopOpacity="0.15"/>
                    <stop offset="50%" stopColor="#0D7377" stopOpacity="0.1"/>
                    <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.15"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-5xl font-black mb-3 tracking-tight flex items-center gap-3">
          <span className="text-sp-green drop-shadow-[0_0_20px_rgba(29,185,84,0.3)]">Quran</span>
          <span className="text-gold/40 text-2xl">✦</span>
          <span className="drop-shadow-[0_0_20px_rgba(212,175,55,0.3)]"
            style={{
              background: 'linear-gradient(135deg, #D4AF37, #F4D03F, #D4AF37)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>Spotify</span>
        </h1>

        {/* Quranic verse */}
        <p className="text-gold/60 text-xl mt-1"
          style={{ fontFamily: "'Amiri', serif", animation: 'textGlow 3s ease-in-out infinite' }}>
          ﴿ وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا ﴾
        </p>
        <p className="text-sp-text/40 text-xs mt-2 tracking-widest">سورة المزمل - آية ٤</p>
      </div>

      {/* Loading Bar */}
      <div className="relative z-10 mt-16 w-72 h-[2px] bg-white/5 rounded-full overflow-hidden">
        <div className="h-full rounded-full"
          style={{
            background: 'linear-gradient(90deg, #1DB954, #D4AF37, #1DB954)',
            backgroundSize: '200% 100%',
            animation: 'loadbar 3.5s cubic-bezier(0.4, 0, 0.2, 1) forwards, shimmer 1.5s linear infinite',
          }} />
      </div>

      {/* Developer Credit */}
      <div className="absolute bottom-12 z-10 text-center"
        style={{ animation: 'splashText 0.8s ease-out 2s forwards', opacity: 0 }}>
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-6 h-[1px] bg-gradient-to-r from-transparent to-gold/30" />
          <p className="text-gold/30 text-[10px] tracking-[0.3em] uppercase font-semibold">Developed by</p>
          <div className="w-6 h-[1px] bg-gradient-to-l from-transparent to-gold/30" />
        </div>
        <p className="text-xl font-bold" style={{
          background: 'linear-gradient(135deg, #D4AF37, #F4D03F, #D4AF37)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}>محمد هانى</p>
        <div className="flex justify-center gap-1.5 mt-4">
          {[0, 0.2, 0.4].map((d, i) => (
            <div key={i} className="w-1 h-1 rounded-full bg-sp-green/60"
              style={{ animation: `eq1 1.2s ease-in-out infinite ${d}s` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
