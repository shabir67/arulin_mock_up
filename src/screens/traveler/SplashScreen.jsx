import { useState } from 'react';
import PhoneFrame from '../../components/PhoneFrame';

export default function SplashScreen({ onNavigate }) {
  const [loading, setLoading] = useState(false);

  const handleDaftar = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onNavigate('register'); }, 400);
  };

  return (
    <PhoneFrame darkStatus>
      <div className="flex-1 flex flex-col relative overflow-hidden" style={{ background: '#0a1f0f' }}>

        {/* Layered landscape */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Sky gradient */}
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(180deg, #0a1628 0%, #0D9488 55%, #7fb5a0 80%, #c8e6c9 100%)'
          }} />
          {/* Stars */}
          {[...Array(20)].map((_, i) => (
            <div key={i} className="absolute rounded-full" style={{
              width: Math.random() * 2 + 1,
              height: Math.random() * 2 + 1,
              background: '#fff',
              top: `${Math.random() * 30}%`,
              left: `${Math.random() * 100}%`,
              opacity: 0.6 + Math.random() * 0.4,
            }} />
          ))}
          {/* Far mountain layer */}
          <svg className="animate-mountain absolute bottom-52 left-0 w-full" style={{ animationDelay: '1s', animationDuration: '8s' }} viewBox="0 0 390 200" preserveAspectRatio="none">
            <polygon points="0,200 60,80 120,140 180,60 240,110 300,50 360,90 390,60 390,200" fill="#1a3a28" opacity="0.5" />
          </svg>
          {/* Mid mountain */}
          <svg className="animate-mountain absolute bottom-44 left-0 w-full" style={{ animationDuration: '6s' }} viewBox="0 0 390 200" preserveAspectRatio="none">
            <polygon points="0,200 50,100 100,140 160,70 220,120 280,60 340,100 390,70 390,200" fill="#145a35" opacity="0.7" />
          </svg>
          {/* Tea plantation foreground */}
          <div className="absolute bottom-36 left-0 right-0 h-32" style={{
            background: 'linear-gradient(180deg, #1e6b3b 0%, #2d8a4e 100%)'
          }}>
            {/* Tea rows */}
            {[...Array(8)].map((_, i) => (
              <div key={i} className="absolute" style={{
                bottom: i * 14,
                left: i % 2 === 0 ? '-5%' : '5%',
                right: i % 2 === 0 ? '5%' : '-5%',
                height: 10,
                background: '#1a5c31',
                borderRadius: '50% 50% 0 0 / 100% 100% 0 0',
                opacity: 0.7 + i * 0.03,
              }} />
            ))}
          </div>
        </div>

        {/* Logo area */}
        <div className="relative z-10 flex flex-col items-center pt-24 px-6">
          {/* Compass logo */}
          <div className="w-20 h-20 rounded-2xl flex items-center justify-center mb-4" style={{
            background: 'rgba(255,255,255,0.15)',
            backdropFilter: 'blur(12px)',
            border: '1.5px solid rgba(255,255,255,0.3)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
          }}>
            <svg viewBox="0 0 64 64" width="52" height="52">
              {/* Batik-inspired compass */}
              <circle cx="32" cy="32" r="28" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
              <circle cx="32" cy="32" r="5" fill="#F59E0B" />
              {/* Compass arrows */}
              <polygon points="32,6 28,28 32,24 36,28" fill="#fff" opacity="0.9" />
              <polygon points="32,58 28,36 32,40 36,36" fill="rgba(255,255,255,0.4)" />
              <polygon points="6,32 28,28 24,32 28,36" fill="rgba(255,255,255,0.4)" />
              <polygon points="58,32 36,28 40,32 36,36" fill="#F59E0B" opacity="0.9" />
              {/* Batik mega mendung curves */}
              <path d="M 20 20 Q 32 12 44 20" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
              <path d="M 20 44 Q 32 52 44 44" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
              <path d="M 14 26 Q 8 32 14 38" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
              <path d="M 50 26 Q 56 32 50 38" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
            </svg>
          </div>

          <h1 className="text-4xl font-bold text-white mb-1" style={{ letterSpacing: '-0.5px', textShadow: '0 2px 12px rgba(0,0,0,0.3)' }}>
            Arulin
          </h1>
          <p className="text-center text-sm font-medium" style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.5, maxWidth: 260, marginTop: 4 }}>
            Jelajahi Jawa Barat, Kumpulkan Petualanganmu
          </p>
        </div>

        {/* Bottom CTA area */}
        <div className="relative z-10 mt-auto px-6 pb-2" style={{
          background: 'linear-gradient(0deg, rgba(10,31,15,0.95) 0%, rgba(10,31,15,0) 100%)',
          paddingTop: 60,
        }}>
          <button
            onClick={handleDaftar}
            className="w-full py-4 rounded-2xl text-base font-bold text-white mb-3"
            style={{ background: '#0D9488', boxShadow: '0 4px 20px rgba(13,148,136,0.5)', border: 'none', cursor: 'pointer' }}
          >
            {loading ? '...' : 'Daftar'}
          </button>
          <button
            onClick={() => onNavigate('register')}
            className="w-full py-4 rounded-2xl text-base font-bold mb-3"
            style={{ background: 'transparent', border: '1.5px solid rgba(255,255,255,0.35)', color: '#fff', cursor: 'pointer' }}
          >
            Masuk
          </button>
          <button
            onClick={() => onNavigate('home')}
            style={{ display: 'block', width: '100%', background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', fontSize: 13, cursor: 'pointer', paddingBottom: 4 }}
          >
            Lanjutkan sebagai tamu
          </button>
        </div>
      </div>
    </PhoneFrame>
  );
}
