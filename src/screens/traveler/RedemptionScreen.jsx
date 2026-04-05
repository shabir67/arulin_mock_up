import { useState } from 'react';
import { ChevronLeft, SlidersHorizontal } from 'lucide-react';
import PhoneFrame from '../../components/PhoneFrame';
import { rewards } from '../../data/dummyData';

export default function RedemptionScreen({ onNavigate }) {
  const [selected, setSelected] = useState(null);
  const [showQR, setShowQR] = useState(false);

  const handleTukar = (r) => {
    if (r.hasEnough) {
      setSelected(r);
      setShowQR(true);
    }
  };

  return (
    <PhoneFrame>
      <div className="flex-1 flex flex-col overflow-hidden relative" style={{ background: '#FAFAF5' }}>
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={() => onNavigate('rewards')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <ChevronLeft size={24} color="#78716C" />
          </button>
          <span className="font-bold" style={{ color: '#1C1917' }}>Tukar Koin</span>
          <SlidersHorizontal size={20} color="#78716C" strokeWidth={1.75} style={{ cursor: 'pointer' }} />
        </div>

        {/* Balance pill */}
        <div className="flex justify-center mb-4">
          <div className="flex items-center gap-2 px-5 py-2 rounded-full" style={{ background: '#F59E0B15', border: '1.5px solid #F59E0B30' }}>
            <span style={{ fontSize: 18 }}>🪙</span>
            <span className="font-bold tabular" style={{ color: '#F59E0B' }}>Koin-mu: 1.250</span>
          </div>
        </div>

        {/* Grid */}
        <div className="screen-scroll px-4 pb-4">
          <div className="grid grid-cols-2 gap-3">
            {rewards.map((r, i) => (
              <div key={i} className="card overflow-hidden">
                {/* Image */}
                <div className="h-24 relative" style={{ background: r.gradient }}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span style={{ fontSize: 32 }}>
                      {r.category === 'F&B' ? '🍵' : r.category === 'Wisata' ? '🎫' : r.category === 'Hotel' ? '🏨' : '🅿️'}
                    </span>
                  </div>
                  <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-xs font-bold" style={{ background: 'rgba(0,0,0,0.4)', color: '#fff' }}>
                    {r.category}
                  </div>
                </div>
                <div className="p-3">
                  <p className="font-bold text-xs mb-0.5" style={{ color: '#78716C' }}>{r.merchant}</p>
                  <p className="font-bold text-sm line-clamp-1" style={{ color: '#1C1917' }}>{r.name}</p>
                  <div className="flex items-center gap-1 mt-1 mb-2">
                    <div className="px-2 py-0.5 rounded-full" style={{ background: '#F59E0B15' }}>
                      <span className="text-xs font-bold" style={{ color: '#F59E0B' }}>{r.cost.toLocaleString()} 🪙</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs mb-2" style={{ color: '#78716C' }}>
                    <span>📍 {r.distance}</span>
                    <span>⏱ {r.expiry}</span>
                  </div>
                  {r.hasEnough ? (
                    <button
                      onClick={() => handleTukar(r)}
                      className="w-full py-2 rounded-xl text-xs font-bold text-white"
                      style={{ background: '#0D9488', border: 'none', cursor: 'pointer' }}
                    >
                      Tukar
                    </button>
                  ) : (
                    <p className="text-xs text-center" style={{ color: '#a8a29e' }}>Kurang {(r.cost - 1250).toLocaleString()} 🪙</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* QR confirmation bottom sheet */}
        {showQR && selected && (
          <div className="absolute inset-0 flex flex-col justify-end" style={{ background: 'rgba(0,0,0,0.5)', zIndex: 30 }}
            onClick={() => setShowQR(false)}>
            <div className="rounded-t-3xl p-5 animate-slide-up" style={{ background: '#fff' }}
              onClick={(e) => e.stopPropagation()}>
              <div className="w-10 h-1 rounded-full mx-auto mb-4" style={{ background: '#e7e5e4' }} />
              <p className="text-center font-bold text-lg mb-1" style={{ color: '#1C1917' }}>Tukar Berhasil! 🎉</p>
              <p className="text-center text-sm mb-4" style={{ color: '#78716C' }}>{selected.name} — {selected.merchant}</p>

              {/* QR code */}
              <div className="flex justify-center mb-4">
                <div className="p-4 rounded-2xl" style={{ border: '2px solid #e7e5e4' }}>
                  <svg viewBox="0 0 100 100" width="140" height="140">
                    {/* Simplified QR-like pattern */}
                    <rect x="0" y="0" width="100" height="100" fill="white" />
                    {/* Corner squares */}
                    <rect x="5" y="5" width="30" height="30" fill="#1C1917" rx="3" />
                    <rect x="9" y="9" width="22" height="22" fill="white" rx="2" />
                    <rect x="13" y="13" width="14" height="14" fill="#1C1917" rx="1" />

                    <rect x="65" y="5" width="30" height="30" fill="#1C1917" rx="3" />
                    <rect x="69" y="9" width="22" height="22" fill="white" rx="2" />
                    <rect x="73" y="13" width="14" height="14" fill="#1C1917" rx="1" />

                    <rect x="5" y="65" width="30" height="30" fill="#1C1917" rx="3" />
                    <rect x="9" y="69" width="22" height="22" fill="white" rx="2" />
                    <rect x="13" y="73" width="14" height="14" fill="#1C1917" rx="1" />

                    {/* Data pattern */}
                    {[0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 1, 0].map((b, i) =>
                      b ? <rect key={i} x={40 + (i % 5) * 10} y={40 + Math.floor(i / 5) * 10} width="8" height="8" fill="#1C1917" rx="1" /> : null
                    )}
                  </svg>
                </div>
              </div>

              <p className="text-center text-xs mb-4" style={{ color: '#78716C' }}>Tunjukkan QR ini ke kasir • Berlaku {selected.expiry}</p>
              <button onClick={() => setShowQR(false)} className="w-full py-3.5 rounded-2xl font-bold text-white"
                style={{ background: '#0D9488', border: 'none', cursor: 'pointer' }}>
                Selesai
              </button>
            </div>
          </div>
        )}
      </div>
    </PhoneFrame>
  );
}
