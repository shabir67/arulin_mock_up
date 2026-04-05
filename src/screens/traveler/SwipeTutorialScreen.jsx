import { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import PhoneFrame from '../../components/PhoneFrame';

const gestures = [
  { dir: '←', label: 'Bukan gayaku', color: 'rgba(232,93,48,0.18)', textColor: '#E85D30', icon: '✕', arrow: '←' },
  { dir: '→', label: 'Menarik!', color: 'rgba(22,163,74,0.18)', textColor: '#16A34A', icon: '♥', arrow: '→' },
  { dir: '↑', label: 'Wajib dikunjungi!', color: 'rgba(59,130,246,0.18)', textColor: '#3b82f6', icon: '★', arrow: '↑' },
  { dir: '↓', label: 'Pernah ke sini', color: 'rgba(245,158,11,0.18)', textColor: '#F59E0B', icon: '✓', arrow: '↓' },
];

function Stepper({ step }) {
  return (
    <div className="flex items-center justify-center gap-2 py-4">
      {[1, 2, 3].map((s) => (
        <div key={s} className="rounded-full transition-all" style={{
          width: s === step ? 24 : 8, height: 8,
          background: s === step ? '#0D9488' : s < step ? '#0D9488' : '#e7e5e4',
          opacity: s < step ? 0.4 : 1,
        }} />
      ))}
    </div>
  );
}

export default function SwipeTutorialScreen({ onNavigate }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % gestures.length);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const g = gestures[current];

  return (
    <PhoneFrame>
      <div className="flex-1 flex flex-col" style={{ background: '#FAFAF5' }}>
        <div className="px-4 pt-2 pb-3">
          <span className="font-bold text-base" style={{ color: '#1C1917' }}>Tutorial Swipe</span>
        </div>
        <Stepper step={3} />

        <div className="flex-1 flex flex-col items-center px-6 pt-2 pb-4">
          <h2 className="text-2xl font-bold text-center mb-2" style={{ color: '#1C1917', letterSpacing: '-0.3px' }}>
            Cara Bermain
          </h2>
          <p className="text-sm text-center mb-6" style={{ color: '#78716C' }}>
            Swipe destinasi sesuai minatmu dan kumpulkan Koin!
          </p>

          {/* Gesture demo card */}
          <div className="relative w-full flex justify-center mb-6" style={{ height: 300 }}>
            {/* Card background */}
            <div className="absolute" style={{
              width: 220, height: 280,
              borderRadius: 24,
              background: 'linear-gradient(180deg, #2d6a4f 0%, #52b788 100%)',
              transform: 'rotate(-3deg)',
              opacity: 0.3,
              top: 8, left: '50%', marginLeft: -110,
            }} />
            <div className="absolute" style={{
              width: 220, height: 280,
              borderRadius: 24,
              background: 'linear-gradient(180deg, #1e3a5f 0%, #2196f3 100%)',
              transform: 'rotate(3deg)',
              opacity: 0.3,
              top: 4, left: '50%', marginLeft: -110,
            }} />
            {/* Main card */}
            <div
              className="absolute flex flex-col items-center justify-center"
              style={{
                width: 220, height: 280,
                borderRadius: 24,
                background: g.color,
                border: `2.5px solid ${g.textColor}`,
                left: '50%', marginLeft: -110,
                transition: 'all 0.4s ease',
                boxShadow: `0 8px 32px ${g.color}`,
              }}
            >
              {/* Hand icon */}
              <div style={{ fontSize: 64, marginBottom: 16 }}>
                {current === 0 ? '👈' : current === 1 ? '👉' : current === 2 ? '☝️' : '👇'}
              </div>
              {/* Stamp */}
              <div style={{
                fontSize: 42, fontWeight: 900, color: g.textColor,
                border: `4px solid ${g.textColor}`,
                borderRadius: 8,
                padding: '4px 16px',
                opacity: 0.9,
                fontFamily: 'Plus Jakarta Sans',
              }}>
                {g.icon}
              </div>
              {/* Overlay */}
              <div className="absolute inset-0 rounded-3xl flex items-end justify-center pb-4" style={{ background: `${g.color}` }}>
                <div style={{
                  background: g.textColor,
                  color: '#fff',
                  borderRadius: 20,
                  padding: '6px 16px',
                  fontSize: 13,
                  fontWeight: 700,
                }}>
                  {g.arrow} {g.label}
                </div>
              </div>
            </div>
          </div>

          {/* Gesture dots */}
          <div className="flex gap-2 mb-8">
            {gestures.map((_, i) => (
              <div key={i} className="w-2 h-2 rounded-full transition-all" style={{
                background: i === current ? '#0D9488' : '#d6d3d1',
                width: i === current ? 20 : 8,
              }} />
            ))}
          </div>

          {/* Direction hints */}
          <div className="grid grid-cols-2 gap-3 w-full mb-6">
            {gestures.map((g) => (
              <div key={g.dir} className="flex items-center gap-2 px-3 py-2.5 rounded-xl" style={{
                background: '#fff', border: '1px solid #f0eee9'
              }}>
                <span style={{ fontSize: 18 }}>{g.icon}</span>
                <div>
                  <div className="text-xs font-bold" style={{ color: g.textColor }}>{g.arrow} Swipe {g.dir}</div>
                  <div className="text-xs" style={{ color: '#78716C' }}>{g.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="px-5 pb-2 pt-3" style={{ borderTop: '1px solid #f5f5f4', background: '#FAFAF5' }}>
          <button
            onClick={() => onNavigate('swipeDeck')}
            className="w-full py-4 rounded-2xl text-base font-bold text-white flex items-center justify-center gap-2"
            style={{ background: '#0D9488', border: 'none', cursor: 'pointer' }}
          >
            Mulai Swipe!
            <ChevronDown size={20} className="animate-bounce-arrow" />
          </button>
        </div>
      </div>
    </PhoneFrame>
  );
}
