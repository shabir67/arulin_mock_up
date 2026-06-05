// src/screens/traveler/PassportScreen.jsx
import { useState } from 'react';
import { ChevronLeft, Share2, Download, Shield } from 'lucide-react';
import PhoneFrame from '../../components/PhoneFrame';

const passportTrip = {
  id: 'TRP-20260412',
  name: 'Weekend Bandung Selatan',
  date: 'Sabtu, 12 Apr 2026',
  stops: [
    { name: 'Kawah Putih', time: '08:00', ticket: 'Rp 28.000', status: 'used' },
    { name: 'Ranca Upas', time: '10:30', ticket: 'Rp 20.000', status: 'used' },
    { name: 'Situ Patenggang', time: '13:00', ticket: 'Rp 20.000', status: 'active' },
    { name: 'Bukit Moko', time: '15:30', ticket: 'Rp 15.000', status: 'pending' },
  ],
  totalPaid: 'Rp 105.000',
  insurance: { plan: 'Dasar', coverage: 'Rp 5.000.000', premium: 'Rp 8.500' },
  koinEarned: 150,
};

// QR code SVG component
function QRCode({ size = 160 }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size}>
      <rect x="0" y="0" width="100" height="100" fill="white" />
      {/* Corner squares */}
      <rect x="5" y="5" width="30" height="30" fill="#0D9488" rx="3" />
      <rect x="9" y="9" width="22" height="22" fill="white" rx="2" />
      <rect x="13" y="13" width="14" height="14" fill="#0D9488" rx="1" />
      <rect x="65" y="5" width="30" height="30" fill="#0D9488" rx="3" />
      <rect x="69" y="9" width="22" height="22" fill="white" rx="2" />
      <rect x="73" y="13" width="14" height="14" fill="#0D9488" rx="1" />
      <rect x="5" y="65" width="30" height="30" fill="#0D9488" rx="3" />
      <rect x="9" y="69" width="22" height="22" fill="white" rx="2" />
      <rect x="13" y="73" width="14" height="14" fill="#0D9488" rx="1" />
      {/* Arulin compass center */}
      <circle cx="50" cy="50" r="8" fill="#0D9488" opacity="0.15" />
      <circle cx="50" cy="50" r="4" fill="#0D9488" />
      {/* Data dots */}
      {[0,1,0,1,1,0,1,0,1,1,0,0,1,0,1,1,0,1,1,0,0,1,0,1,0].map((b, i) =>
        b ? <rect key={i} x={40 + (i % 5) * 5} y={40 + Math.floor(i / 5) * 5} width="4" height="4" fill="#1C1917" rx="0.5" /> : null
      )}
    </svg>
  );
}

export default function PassportScreen({ onNavigate }) {
  const [activeStop, setActiveStop] = useState(2); // index of current active stop

  const statusColor = { used: '#16A34A', active: '#0D9488', pending: '#d6d3d1' };
  const statusLabel = { used: 'Sudah masuk ✓', active: 'Sekarang →', pending: 'Menunggu' };

  return (
    <PhoneFrame>
      <div className="flex-1 flex flex-col overflow-hidden" style={{ background: '#FAFAF5' }}>
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={() => onNavigate('itinerary')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <ChevronLeft size={24} color="#78716C" />
          </button>
          <span className="font-bold" style={{ color: '#1C1917' }}>Smart Tourism Passport</span>
          <Share2 size={20} color="#78716C" strokeWidth={1.75} style={{ cursor: 'pointer' }} />
        </div>

        <div className="screen-scroll px-4 pb-4">
          {/* Passport card */}
          <div className="rounded-3xl overflow-hidden mb-4" style={{
            background: 'linear-gradient(135deg, #0a1f0f 0%, #0D9488 60%, #0891b2 100%)',
            boxShadow: '0 8px 32px rgba(13,148,136,0.35)',
          }}>
            {/* Header strip */}
            <div className="px-5 pt-5 pb-3 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold" style={{ color: 'rgba(255,255,255,0.6)', letterSpacing: 2 }}>ARULIN PASSPORT</p>
                <p className="text-base font-bold text-white mt-0.5">{passportTrip.name}</p>
                <p className="text-xs" style={{ color: 'rgba(255,255,255,0.6)' }}>{passportTrip.date}</p>
              </div>
              <div className="text-3xl">🧭</div>
            </div>

            {/* QR area */}
            <div className="mx-5 mb-4 rounded-2xl p-4 flex flex-col items-center" style={{ background: 'rgba(255,255,255,0.95)' }}>
              <QRCode size={150} />
              <p className="text-xs mt-2 font-bold" style={{ color: '#0D9488', letterSpacing: 1 }}>
                {passportTrip.id}
              </p>
              <p className="text-xs mt-0.5" style={{ color: '#78716C' }}>
                Tunjukkan QR ini di setiap gerbang masuk
              </p>
            </div>

            {/* Stop pills */}
            <div className="flex gap-2 px-5 pb-5 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
              {passportTrip.stops.map((s, i) => (
                <button key={i} onClick={() => setActiveStop(i)}
                  className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-bold"
                  style={{
                    background: activeStop === i ? '#fff' : 'rgba(255,255,255,0.15)',
                    color: activeStop === i ? statusColor[s.status] : 'rgba(255,255,255,0.7)',
                    border: 'none', cursor: 'pointer',
                  }}>
                  {i + 1}. {s.name}
                </button>
              ))}
            </div>
          </div>

          {/* Active stop detail */}
          <div className="card p-4 mb-4">
            <div className="flex items-center justify-between mb-3">
              <p className="font-bold" style={{ color: '#1C1917' }}>{passportTrip.stops[activeStop].name}</p>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                style={{ background: `${statusColor[passportTrip.stops[activeStop].status]}15`, color: statusColor[passportTrip.stops[activeStop].status] }}>
                {statusLabel[passportTrip.stops[activeStop].status]}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span style={{ color: '#78716C' }}>Jam masuk</span>
              <span className="font-semibold" style={{ color: '#1C1917' }}>{passportTrip.stops[activeStop].time}</span>
            </div>
            <div className="flex justify-between text-sm mt-1">
              <span style={{ color: '#78716C' }}>Tiket</span>
              <span className="font-semibold" style={{ color: '#1C1917' }}>{passportTrip.stops[activeStop].ticket}</span>
            </div>
          </div>

          {/* Insurance badge */}
          <div className="card p-3 mb-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#16A34A15' }}>
              <Shield size={20} color="#16A34A" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold" style={{ color: '#1C1917' }}>Asuransi {passportTrip.insurance.plan} Aktif</p>
              <p className="text-xs" style={{ color: '#78716C' }}>Perlindungan hingga {passportTrip.insurance.coverage}</p>
            </div>
            <span className="text-xs font-bold" style={{ color: '#16A34A' }}>✓</span>
          </div>

          {/* Summary */}
          <div className="card p-4">
            <p className="font-bold text-sm mb-3" style={{ color: '#1C1917' }}>Ringkasan Perjalanan</p>
            <div className="flex justify-between text-sm mb-1.5">
              <span style={{ color: '#78716C' }}>Total tiket</span>
              <span className="font-semibold" style={{ color: '#1C1917' }}>{passportTrip.totalPaid}</span>
            </div>
            <div className="flex justify-between text-sm mb-1.5">
              <span style={{ color: '#78716C' }}>Premi asuransi</span>
              <span className="font-semibold" style={{ color: '#1C1917' }}>{passportTrip.insurance.premium}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span style={{ color: '#78716C' }}>Koin diraih</span>
              <span className="font-semibold" style={{ color: '#F59E0B' }}>+{passportTrip.koinEarned} 🪙</span>
            </div>
          </div>
        </div>

        {/* Download button */}
        <div className="px-4 py-3" style={{ background: '#fff', borderTop: '1px solid #f5f5f4' }}>
          <button
            className="w-full py-3.5 rounded-2xl text-base font-bold text-white flex items-center justify-center gap-2"
            style={{ background: '#0D9488', border: 'none', cursor: 'pointer' }}
          >
            <Download size={18} /> Simpan Passport
          </button>
        </div>
      </div>
    </PhoneFrame>
  );
}
