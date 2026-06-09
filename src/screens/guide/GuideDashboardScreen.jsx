// src/screens/guide/GuideDashboardScreen.jsx
import { useState } from 'react';
import { Bell, Plus, ChevronRight, Users, Star, TrendingUp } from 'lucide-react';
import PhoneFrame from '../../components/PhoneFrame';

const activeTrips = [
  { id: 1, title: 'Kawah Putih + Ranca Upas', date: 'Sabtu, 12 Apr', slots: 8, filled: 5, status: 'open', earnings: 750000 },
  { id: 2, title: 'Ciwidey Tea Plantation', date: 'Minggu, 13 Apr', slots: 6, filled: 6, status: 'full', earnings: 1050000 },
];

const stats = [
  { icon: '🧑‍🤝‍🧑', label: 'Trip selesai', value: '47', color: '#0D9488' },
  { icon: '⭐', label: 'Rating rata-rata', value: '4.9', color: '#F59E0B' },
  { icon: '💰', label: 'Komisi bulan ini', value: 'Rp 2,4jt', color: '#16A34A' },
];

export default function GuideDashboardScreen({ onNavigate }) {
  const [tab, setTab] = useState('trips');

  return (
    <PhoneFrame>
      <div className="flex-1 flex flex-col overflow-hidden" style={{ background: '#FAFAF5' }}>
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3" style={{ background: '#0D9488' }}>
          <div>
            <p className="text-xs" style={{ color: 'rgba(255,255,255,0.7)' }}>Selamat pagi,</p>
            <p className="font-bold text-white">Asep Hidayat 🧭</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Bell size={22} color="#fff" />
              <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full" style={{ background: '#F59E0B' }} />
            </div>
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
              style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}>A</div>
          </div>
        </div>

        {/* KYC verified strip */}
        <div className="px-4 py-2 flex items-center gap-2" style={{ background: '#16A34A15' }}>
          <span style={{ fontSize: 14 }}>✅</span>
          <p className="text-xs font-semibold" style={{ color: '#16A34A' }}>Identitas KTP terverifikasi · Akun aktif</p>
        </div>

        <div className="screen-scroll px-4 pb-4">
          {/* Stats */}
          <div className="flex gap-2.5 mt-4 mb-4">
            {stats.map(({ icon, label, value, color }) => (
              <div key={label} className="flex-1 card p-3 flex flex-col items-center">
                <span style={{ fontSize: 18 }}>{icon}</span>
                <p className="font-bold tabular mt-1" style={{ color, fontSize: 14 }}>{value}</p>
                <p style={{ fontSize: 9, color: '#78716C', textAlign: 'center' }}>{label}</p>
              </div>
            ))}
          </div>

          {/* Create trip CTA */}
          <button
            onClick={() => onNavigate('guideCreateTrip')}
            className="w-full py-3.5 rounded-2xl text-base font-bold text-white flex items-center justify-center gap-2 mb-4"
            style={{ background: '#0D9488', border: 'none', cursor: 'pointer' }}>
            <Plus size={18} /> Buat Trip Baru
          </button>

          {/* Active trips */}
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold" style={{ color: '#1C1917' }}>Trip Aktifmu</p>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#0D9488', fontSize: 12, fontWeight: 600 }}>
              Arsip →
            </button>
          </div>

          <div className="flex flex-col gap-3 mb-4">
            {activeTrips.map((trip) => (
              <div key={trip.id} className="card p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-bold text-sm" style={{ color: '#1C1917' }}>{trip.title}</p>
                    <p className="text-xs mt-0.5" style={{ color: '#78716C' }}>{trip.date}</p>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                    style={{ background: trip.status === 'full' ? '#E85D3015' : '#0D948815', color: trip.status === 'full' ? '#E85D30' : '#0D9488' }}>
                    {trip.status === 'full' ? 'Penuh' : 'Open'}
                  </span>
                </div>

                <div className="w-full h-1.5 rounded-full mb-2" style={{ background: '#f0eee9' }}>
                  <div className="h-1.5 rounded-full" style={{ width: `${(trip.filled / trip.slots) * 100}%`, background: trip.status === 'full' ? '#E85D30' : '#0D9488' }} />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Users size={12} color="#78716C" />
                    <span className="text-xs" style={{ color: '#78716C' }}>{trip.filled}/{trip.slots} peserta</span>
                  </div>
                  <span className="text-xs font-bold" style={{ color: '#16A34A' }}>+Rp {(trip.earnings).toLocaleString('id-ID')}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Tiket agregasi strip */}
          <div className="card p-4" style={{ borderLeft: '4px solid #F59E0B' }}>
            <p className="font-bold text-sm mb-1" style={{ color: '#1C1917' }}>Beli Tiket Destinasi</p>
            <p className="text-xs mb-3" style={{ color: '#78716C' }}>
              Sebagai agregator, kamu dapat membeli tiket bulk untuk pesertamu langsung dari platform
            </p>
            <button onClick={() => onNavigate('tickets')}
              className="flex items-center gap-1 text-sm font-bold"
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#0D9488' }}>
              Beli Tiket <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}
