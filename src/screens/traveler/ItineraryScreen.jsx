import { useState } from 'react';
import { ChevronLeft, Share2, Pencil, Car, Footprints, Trash2, Shield } from 'lucide-react';
import PhoneFrame from '../../components/PhoneFrame';
import BottomNav from '../../components/BottomNav';
import { itineraryStops, destinations } from '../../data/dummyData';

const transports = [
  { icon: Car, label: '35 mnt via Cipularang' },
  { icon: Footprints, label: '12 mnt jalan kaki' },
  { icon: Car, label: '20 mnt via Tol Cipularang' },
];

export default function ItineraryScreen({ onNavigate }) {
  const [stops, setStops] = useState(itineraryStops);
  const [tab, setTab] = useState('itinerary');

  const handleNav = (t) => {
    setTab(t);
    if (t === 'home') onNavigate('home');
    if (t === 'explore') onNavigate('swipeDeck');
    if (t === 'rewards') onNavigate('rewards');
    if (t === 'profile') onNavigate('profile');
  };

  const totalCost = 'Rp 105.000';

  return (
    <PhoneFrame>
      <div className="flex-1 flex flex-col overflow-hidden" style={{ background: '#FAFAF5' }}>
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={() => onNavigate('home')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <ChevronLeft size={24} color="#78716C" />
          </button>
          <span className="font-bold" style={{ color: '#1C1917' }}>Auto Itinerary</span>
          <div className="flex gap-3">
            <Share2 size={20} color="#78716C" strokeWidth={1.75} style={{ cursor: 'pointer' }} />
            <Pencil size={20} color="#78716C" strokeWidth={1.75} style={{ cursor: 'pointer' }} />
          </div>
        </div>

        {/* Mini illustrated map */}
        <div className="mx-4 mb-3 rounded-2xl overflow-hidden" style={{ height: 160 }}>
          <svg width="100%" height="160" viewBox="0 0 358 160" style={{ background: 'linear-gradient(180deg, #e8f5ee, #c8e6d4)' }}>
            {/* Road */}
            <path d="M 30 140 Q 120 80 180 60 Q 240 40 320 30" stroke="#fff" strokeWidth="8" fill="none" strokeDasharray="0" strokeLinecap="round" opacity="0.8" />
            <path d="M 30 140 Q 120 80 180 60 Q 240 40 320 30" stroke="#0D9488" strokeWidth="3" fill="none" strokeDasharray="12 8" strokeLinecap="round" />
            {/* Pins */}
            {[
              { x: 30, y: 140, n: 1 },
              { x: 180, y: 60, n: 2 },
              { x: 250, y: 42, n: 3 },
              { x: 320, y: 30, n: 4 },
            ].map(({ x, y, n }) => (
              <g key={n}>
                <circle cx={x} cy={y} r="16" fill="#0D9488" opacity="0.15" />
                <circle cx={x} cy={y} r="10" fill="#0D9488" />
                <text x={x} y={y + 4} textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">{n}</text>
              </g>
            ))}
            {/* Trees */}
            {[50, 100, 150, 200, 280].map((x) => (
              <g key={x}>
                <circle cx={x} cy={110} r="10" fill="#2d8a4e" opacity="0.4" />
                <rect x={x - 1.5} y={110} width="3" height="12" fill="#5c3a1e" opacity="0.3" />
              </g>
            ))}
          </svg>
        </div>

        {/* Date bar */}
        <div className="flex items-center justify-between px-4 mb-3">
          <div className="px-4 py-2 rounded-full flex items-center gap-2" style={{ background: '#fff', border: '1.5px solid #e7e5e4' }}>
            <span style={{ fontSize: 16 }}>📅</span>
            <span className="font-semibold text-sm" style={{ color: '#1C1917' }}>Sabtu, 12 Apr</span>
          </div>
          <span className="text-sm font-semibold" style={{ color: '#0D9488' }}>4 tempat · 1 hari</span>
        </div>

        {/* Timeline */}
        <div className="screen-scroll px-4 pb-3">
          {stops.map((stop, i) => (
            <div key={i}>
              <div className="flex gap-3">
                {/* Time column */}
                <div className="flex flex-col items-center" style={{ width: 60, flexShrink: 0 }}>
                  <span className="text-xs font-semibold text-right" style={{ color: '#78716C', whiteSpace: 'nowrap' }}>
                    {stop.time.split(' - ')[0]}
                  </span>
                  {i < stops.length - 1 && (
                    <div className="flex-1 w-0.5 my-1" style={{ background: 'linear-gradient(180deg, #0D9488, rgba(13,148,136,0.2))', minHeight: 40, borderRadius: 2, borderStyle: 'dashed', borderColor: '#0D9488', borderWidth: '0 0 0 2px' }} />
                  )}
                </div>

                {/* Stop card */}
                <div className="flex-1 card p-3 mb-2 flex gap-3">
                  <div className="rounded-xl overflow-hidden flex-shrink-0" style={{ width: 52, height: 52, background: destinations[stop.thumb - 1]?.gradient || '#ccc' }} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <p className="font-bold text-sm line-clamp-1" style={{ color: '#1C1917' }}>{stop.name}</p>
                      <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, marginLeft: 8 }}>
                        <Trash2 size={14} color="#d6d3d1" />
                      </button>
                    </div>
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(13,148,136,0.1)', color: '#0D9488', fontWeight: 600 }}>
                      {stop.category}
                    </span>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-xs" style={{ color: '#78716C' }}>{stop.duration}</span>
                      <span className="text-xs font-semibold" style={{ color: '#1C1917' }}>{stop.cost}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Transport between stops */}
              {i < stops.length - 1 && (
                <div className="flex gap-3 mb-1">
                  <div style={{ width: 60, flexShrink: 0 }} />
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full mb-2" style={{ background: '#f5f5f4', width: 'fit-content' }}>
                    <Car size={12} color="#78716C" />
                    <span className="text-xs" style={{ color: '#78716C' }}>{transports[i]?.label}</span>
                  </div>
                </div>
              )}

              {/* Hotel suggestion (after stop 2) */}
              {i === 1 && (
                <div className="flex gap-3 mb-2">
                  <div style={{ width: 60, flexShrink: 0 }} />
                  <div className="flex-1 rounded-xl p-3 flex items-center gap-2" style={{ border: '1.5px solid #F59E0B', background: 'rgba(245,158,11,0.05)' }}>
                    <span style={{ fontSize: 22 }}>🏨</span>
                    <div>
                      <p className="text-xs font-bold" style={{ color: '#1C1917' }}>Mau menginap?</p>
                      <p className="text-xs" style={{ color: '#78716C' }}>Mulai Rp 250.000/malam</p>
                    </div>
                    <ChevronLeft size={14} color="#F59E0B" style={{ transform: 'rotate(180deg)', marginLeft: 'auto' }} />
                  </div>
                </div>
              )}

              {/* Insurance upsell */}
              {i === 1 && (
                <div className="flex gap-3 mb-2">
                  <div style={{ width: 60, flexShrink: 0 }} />
                  <div className="flex-1 card p-3 flex items-center gap-3"
                    style={{ border: '1.5px solid #16A34A', background: 'rgba(22,163,74,0.03)' }}>
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: '#16A34A15' }}>
                      <Shield size={20} color="#16A34A" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold" style={{ color: '#1C1917' }}>Lindungi perjalananmu</p>
                      <p className="text-xs" style={{ color: '#78716C' }}>Mulai Rp 8.500 · AI profil risiko aktif</p>
                    </div>
                    <button onClick={() => onNavigate('insurance')}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold text-white flex-shrink-0"
                      style={{ background: '#16A34A', border: 'none', cursor: 'pointer' }}>
                      Pilih
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Summary footer */}
        <div className="px-4 py-3" style={{ background: '#fff', borderTop: '1px solid #f5f5f4' }}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs" style={{ color: '#78716C' }}>4 tempat · ~Rp 105.000 · 6 jam perjalanan</span>
          </div>
          <button
            onClick={() => onNavigate('insurance')}
            className="w-full py-3.5 rounded-2xl text-base font-bold text-white"
            style={{ background: '#0D9488', border: 'none', cursor: 'pointer' }}
          >
            Booking & Bayar 💳
          </button>
        </div>

        <BottomNav active={tab} onNavigate={handleNav} />
      </div>
    </PhoneFrame>
  );
}
