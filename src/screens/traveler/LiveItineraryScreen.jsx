import { useState } from 'react';
import { ChevronLeft, Camera, Navigation, MapPin } from 'lucide-react';
import PhoneFrame from '../../components/PhoneFrame';
import { itineraryStops, destinations } from '../../data/dummyData';

function FloatingKoin({ show }) {
  if (!show) return null;
  return (
    <div className="absolute top-1/3 left-1/2 -translate-x-1/2 pointer-events-none z-40" style={{ animation: 'floatUp 1s ease-out forwards' }}>
      <div className="flex items-center gap-1 px-3 py-1.5 rounded-full font-bold" style={{ background: '#0D9488', color: '#fff', fontSize: 14, boxShadow: '0 4px 16px rgba(13,148,136,0.4)' }}>
        📍 +50 Koin
      </div>
    </div>
  );
}

export default function LiveItineraryScreen({ onNavigate }) {
  const [checkedIn, setCheckedIn] = useState([true, true, false, false]);
  const [showSheet, setShowSheet] = useState(true);
  const [showKoin, setShowKoin] = useState(false);

  const handleCheckin = () => {
    const next = [...checkedIn];
    const idx = next.findIndex((c) => !c);
    if (idx !== -1) {
      next[idx] = true;
      setCheckedIn(next);
    }
    setShowKoin(true);
    setTimeout(() => setShowKoin(false), 1200);
    setShowSheet(false);
  };

  const progress = checkedIn.filter(Boolean).length;
  const currentIdx = checkedIn.findIndex((c) => !c);
  const currentStop = itineraryStops[currentIdx] || itineraryStops[itineraryStops.length - 1];

  return (
    <PhoneFrame>
      <div className="flex-1 flex flex-col overflow-hidden relative" style={{ background: '#FAFAF5' }}>
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={() => onNavigate('itinerary')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <ChevronLeft size={24} color="#78716C" />
          </button>
          <span className="font-bold" style={{ color: '#1C1917' }}>Trip Berlangsung</span>
          <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#16A34A15' }}>
            <MapPin size={16} color="#16A34A" />
          </div>
        </div>

        {/* Progress bar */}
        <div className="px-4 mb-4">
          <div className="flex justify-between text-xs mb-1.5">
            <span style={{ color: '#78716C' }}>Progress perjalanan</span>
            <span style={{ color: '#0D9488', fontWeight: 700 }}>{progress}/{itineraryStops.length} tempat</span>
          </div>
          <div className="w-full h-2.5 rounded-full" style={{ background: '#f0eee9' }}>
            <div className="h-2.5 rounded-full transition-all" style={{ width: `${(progress / itineraryStops.length) * 100}%`, background: 'linear-gradient(90deg, #0D9488, #16A34A)' }} />
          </div>
        </div>

        {/* Timeline */}
        <div className="screen-scroll px-4 pb-36">
          {itineraryStops.map((stop, i) => {
            const done = checkedIn[i];
            const isCurrent = i === currentIdx;
            return (
              <div key={i} className="flex gap-3 mb-3">
                {/* Indicator */}
                <div className="flex flex-col items-center" style={{ width: 36, flexShrink: 0 }}>
                  <div className="relative flex items-center justify-center" style={{ width: 32, height: 32 }}>
                    {isCurrent && (
                      <>
                        <div className="absolute w-8 h-8 rounded-full animate-pulse-ring" style={{ background: '#0D9488', opacity: 0.2 }} />
                        <div className="absolute w-8 h-8 rounded-full animate-pulse-ring" style={{ background: '#0D9488', opacity: 0.1, animationDelay: '0.4s' }} />
                      </>
                    )}
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold relative z-10" style={{
                      background: done ? '#16A34A' : isCurrent ? '#0D9488' : '#f0eee9',
                      color: done || isCurrent ? '#fff' : '#78716C',
                    }}>
                      {done ? '✓' : i + 1}
                    </div>
                  </div>
                  {i < itineraryStops.length - 1 && (
                    <div className="w-0.5 flex-1 my-1" style={{ background: done ? '#16A34A' : '#e7e5e4', minHeight: 24 }} />
                  )}
                </div>

                {/* Stop card */}
                <div className="flex-1 card p-3" style={{
                  opacity: done ? 0.6 : 1,
                  border: isCurrent ? '2px solid #0D9488' : '1px solid transparent',
                }}>
                  <div className="flex gap-3">
                    <div className="rounded-xl flex-shrink-0 relative" style={{ width: 52, height: 52, background: destinations[stop.thumb - 1]?.gradient }}>
                      {done && (
                        <div className="absolute inset-0 rounded-xl flex items-center justify-center" style={{ background: 'rgba(22,163,74,0.7)' }}>
                          <span className="text-white text-xl">✓</span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-sm" style={{ color: '#1C1917' }}>{stop.name}</p>
                      <p className="text-xs mt-0.5" style={{ color: '#78716C' }}>{stop.time}</p>
                      {isCurrent && (
                        <button
                          onClick={() => setShowSheet(true)}
                          className="mt-2 px-3 py-1.5 rounded-lg text-xs font-bold text-white flex items-center gap-1"
                          style={{ background: '#0D9488', border: 'none', cursor: 'pointer' }}
                        >
                          <Navigation size={12} />
                          Navigasi
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Real-time transport */}
                  {isCurrent && (
                    <div className="mt-2 flex items-center gap-1.5 px-3 py-1.5 rounded-full" style={{ background: 'rgba(13,148,136,0.08)', width: 'fit-content' }}>
                      <span style={{ fontSize: 14 }}>🚐</span>
                      <span className="text-xs font-semibold" style={{ color: '#0D9488' }}>Angkot Ciwidey — 10 mnt lagi</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Check-in bottom sheet */}
        {showSheet && currentIdx !== -1 && (
          <div className="absolute bottom-0 left-0 right-0 animate-slide-up" style={{ zIndex: 30 }}>
            <div className="rounded-t-3xl p-5" style={{ background: '#fff', boxShadow: '0 -8px 32px rgba(0,0,0,0.12)' }}>
              <div className="w-10 h-1 rounded-full mx-auto mb-4" style={{ background: '#e7e5e4' }} />
              <div className="flex items-center gap-2 mb-1">
                <span style={{ fontSize: 20 }}>📍</span>
                <p className="font-bold" style={{ color: '#1C1917' }}>Kamu sudah di {currentStop.name}!</p>
              </div>
              <p className="text-sm mb-4" style={{ color: '#78716C' }}>Check-in sekarang dan dapatkan Koin ekstra</p>
              <button
                onClick={handleCheckin}
                className="w-full py-4 rounded-2xl font-bold text-white text-base flex items-center justify-center gap-2 mb-3"
                style={{ background: '#0D9488', border: 'none', cursor: 'pointer' }}
              >
                Check-in +50 🪙 Koin
              </button>
              <button
                onClick={() => setShowSheet(false)}
                className="w-full py-3 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2"
                style={{ background: '#f5f5f4', border: 'none', cursor: 'pointer', color: '#78716C' }}
              >
                <Camera size={16} />
                Tambah Foto
              </button>
              <button
                onClick={() => { setShowSheet(false); onNavigate('passport'); }}
                className="w-full py-3 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2"
                style={{ background: '#f5f5f4', border: 'none', cursor: 'pointer', color: '#0D9488' }}
              >
                🧭 Lihat Smart Passport
              </button>
            </div>
          </div>
        )}

        <FloatingKoin show={showKoin} />
      </div>
    </PhoneFrame>
  );
}
