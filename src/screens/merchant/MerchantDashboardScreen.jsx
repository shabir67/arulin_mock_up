import { useState } from 'react';
import { ChevronLeft, Bell } from 'lucide-react';
import PhoneFrame from '../../components/PhoneFrame';

const weekData = [23, 31, 18, 42, 38, 55, 29];
const weekDays = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
const maxVal = Math.max(...weekData);

const alerts = [
  { icon: '⭐', text: '3 ulasan baru masuk', color: '#F59E0B', sub: '2 jam yang lalu' },
  { icon: '⚠️', text: 'Stok tiket hampir habis', color: '#E85D30', sub: 'Sisa 5 tiket' },
  { icon: '📈', text: 'Skor naik +5 minggu ini', color: '#16A34A', sub: 'Peringkat #12 di Bandung' },
];

export default function MerchantDashboardScreen({ onNavigate }) {
  const score = 78;
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const pct = score / 100;
  const offset = circumference * (1 - pct);

  return (
    <PhoneFrame>
      <div className="flex-1 flex flex-col overflow-hidden" style={{ background: '#FFF8F0' }}>
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3" style={{ background: '#fff', borderBottom: '1px solid #f0eee9' }}>
          <button onClick={() => onNavigate('home')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <ChevronLeft size={24} color="#78716C" />
          </button>
          <span className="font-bold" style={{ color: '#1C1917' }}>Dashboard Merchant</span>
          <div className="relative">
            <Bell size={20} color="#78716C" strokeWidth={1.75} />
            <div className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full" style={{ background: '#E85D30' }} />
          </div>
        </div>

        <div className="screen-scroll px-4 py-4">
          {/* Merchant name */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ background: 'linear-gradient(135deg,#F59E0B,#ef4444)' }}>
              🏔️
            </div>
            <div>
              <p className="font-bold" style={{ color: '#1C1917' }}>Kawah Putih Adventure</p>
              <p className="text-xs" style={{ color: '#78716C' }}>Kawasan Wisata · Kab. Bandung</p>
            </div>
          </div>

          {/* Score gauge */}
          <div className="card p-4 mb-4">
            <p className="font-bold mb-3" style={{ color: '#1C1917' }}>Skor Merchant</p>
            <div className="flex items-center gap-6">
              <div className="relative" style={{ width: 120, height: 120 }}>
                <svg viewBox="0 0 120 120" width="120" height="120">
                  <circle cx="60" cy="60" r={radius} fill="none" stroke="#f0eee9" strokeWidth="12" />
                  {/* Color zones */}
                  <circle cx="60" cy="60" r={radius} fill="none" stroke="#E85D30" strokeWidth="12"
                    strokeDasharray={`${circumference * 0.25} ${circumference}`}
                    strokeDashoffset={circumference * 0.25}
                    transform="rotate(-90 60 60)" opacity="0.3" />
                  <circle cx="60" cy="60" r={radius} fill="none" stroke="#F59E0B" strokeWidth="12"
                    strokeDasharray={`${circumference * 0.25} ${circumference}`}
                    strokeDashoffset={circumference * 0}
                    transform="rotate(-90 60 60)" opacity="0.3" />
                  <circle cx="60" cy="60" r={radius} fill="none" stroke="#0D9488" strokeWidth="12"
                    strokeDasharray={`${circumference * 0.5} ${circumference}`}
                    strokeDashoffset={circumference * -0.25}
                    transform="rotate(-90 60 60)" opacity="0.3" />
                  {/* Score arc */}
                  <circle cx="60" cy="60" r={radius} fill="none"
                    stroke={score >= 75 ? '#16A34A' : score >= 50 ? '#F59E0B' : '#E85D30'}
                    strokeWidth="12"
                    strokeDasharray={`${circumference * pct} ${circumference}`}
                    strokeDashoffset={circumference * 0.25}
                    strokeLinecap="round"
                    transform="rotate(-90 60 60)" />
                  <text x="60" y="57" textAnchor="middle" fontSize="24" fontWeight="900" fill="#1C1917">{score}</text>
                  <text x="60" y="70" textAnchor="middle" fontSize="10" fill="#78716C">/ 100</text>
                </svg>
              </div>

              <div className="flex flex-col gap-2 flex-1">
                {[
                  { label: 'Rating', val: 82, color: '#F59E0B' },
                  { label: 'Redemptions', val: 71, color: '#0D9488' },
                  { label: 'Responsiveness', val: 80, color: '#3b82f6' },
                ].map(({ label, val, color }) => (
                  <div key={label}>
                    <div className="flex justify-between text-xs mb-0.5">
                      <span style={{ color: '#78716C' }}>{label}</span>
                      <span style={{ color, fontWeight: 700 }}>{val}</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full" style={{ background: '#f0eee9' }}>
                      <div className="h-1.5 rounded-full" style={{ width: `${val}%`, background: color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Today stats */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            {[
              { icon: '👥', label: 'Pengunjung check-in', val: '23', color: '#0D9488' },
              { icon: '🎫', label: 'Tiket terjual', val: '15', color: '#3b82f6' },
              { icon: '🪙', label: 'Koin diterima', val: '2.300', color: '#F59E0B' },
              { icon: '💰', label: 'Pendapatan', val: 'Rp 3,75jt', color: '#16A34A' },
            ].map(({ icon, label, val, color }) => (
              <div key={label} className="card p-3">
                <span style={{ fontSize: 20 }}>{icon}</span>
                <p className="font-black tabular mt-1" style={{ color, fontSize: 18 }}>{val}</p>
                <p style={{ fontSize: 10, color: '#78716C', fontWeight: 600 }}>{label}</p>
              </div>
            ))}
          </div>

          {/* Weekly chart */}
          <div className="card p-4 mb-4">
            <p className="font-bold mb-3 text-sm" style={{ color: '#1C1917' }}>Pengunjung 7 Hari Terakhir</p>
            <div className="flex items-end gap-1.5" style={{ height: 70 }}>
              {weekData.map((v, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full rounded-t-md" style={{
                    height: `${(v / maxVal) * 60}px`,
                    background: i === 5 ? '#F59E0B' : '#0D9488',
                    opacity: i === 5 ? 1 : 0.5 + (v / maxVal) * 0.5,
                  }} />
                  <span style={{ fontSize: 8, color: '#78716C' }}>{weekDays[i]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Alerts */}
          <p className="font-bold mb-3 text-sm" style={{ color: '#1C1917' }}>Notifikasi</p>
          <div className="flex flex-col gap-2 mb-4">
            {alerts.map((a, i) => (
              <div key={i} className="card p-3 flex items-center gap-3">
                <span style={{ fontSize: 22 }}>{a.icon}</span>
                <div className="flex-1">
                  <p className="text-sm font-semibold" style={{ color: '#1C1917' }}>{a.text}</p>
                  <p className="text-xs" style={{ color: '#78716C' }}>{a.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Quick actions */}
          <p className="font-bold mb-3 text-sm" style={{ color: '#1C1917' }}>Aksi Cepat</p>
          <div className="flex gap-2 flex-wrap">
            <button onClick={() => onNavigate('merchantScan')} className="px-3 py-2 rounded-xl text-xs font-bold"
              style={{ background: 'rgba(13,148,136,0.1)', color: '#0D9488', border: '1px solid rgba(13,148,136,0.3)', cursor: 'pointer' }}>
              📷 Scan Passport
            </button>
            {['Update Stok', 'Lihat Ulasan', 'Buat Promo', 'Terima Koin'].map((a) => (
              <button key={a} className="px-3 py-2 rounded-xl text-xs font-bold"
                style={{ background: 'rgba(245,158,11,0.1)', color: '#92400e', border: '1px solid rgba(245,158,11,0.3)', cursor: 'pointer' }}>
                {a}
              </button>
            ))}
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}
