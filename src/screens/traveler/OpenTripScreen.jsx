// src/screens/traveler/OpenTripScreen.jsx
import { useState } from 'react';
import { ChevronLeft, Search, Shield, Star, Users, Calendar } from 'lucide-react';
import PhoneFrame from '../../components/PhoneFrame';
import BottomNav from '../../components/BottomNav';

const openTrips = [
  {
    id: 1,
    title: 'Kawah Putih + Ranca Upas',
    guide: 'Asep Hidayat',
    guideTier: 'Pemandu Terverifikasi',
    guideRating: 4.9,
    reviews: 128,
    date: 'Sabtu, 12 Apr',
    slots: 8, filled: 5,
    price: 150000,
    includes: ['Tiket masuk', 'Transportasi', 'Guide lokal'],
    gradient: 'linear-gradient(135deg,#0D9488,#0891b2)',
    verified: true,
    escrow: true,
  },
  {
    id: 2,
    title: 'Sunrise Bukit Bintang Garut',
    guide: 'Rizki Maulana',
    guideTier: 'Pemandu Baru',
    guideRating: 4.7,
    reviews: 34,
    date: 'Minggu, 13 Apr',
    slots: 12, filled: 9,
    price: 95000,
    includes: ['Tiket masuk', 'Snack'],
    gradient: 'linear-gradient(135deg,#F59E0B,#ef4444)',
    verified: true,
    escrow: true,
  },
  {
    id: 3,
    title: 'Tea Walk Ciwidey',
    guide: 'Siti Nuraini',
    guideTier: 'Pemandu Senior',
    guideRating: 5.0,
    reviews: 312,
    date: 'Sabtu, 12 Apr',
    slots: 6, filled: 2,
    price: 175000,
    includes: ['Tiket masuk', 'Makan siang', 'Transportasi', 'Asuransi'],
    gradient: 'linear-gradient(135deg,#16A34A,#0D9488)',
    verified: true,
    escrow: true,
  },
];

export default function OpenTripScreen({ onNavigate }) {
  const [tab, setTab] = useState('explore');
  const [search, setSearch] = useState('');

  const filtered = openTrips.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase()) || t.guide.toLowerCase().includes(search.toLowerCase())
  );

  const handleNav = (t) => {
    setTab(t);
    if (t === 'home') onNavigate('home');
    if (t === 'itinerary') onNavigate('itinerary');
    if (t === 'rewards') onNavigate('rewards');
    if (t === 'profile') onNavigate('profile');
  };

  return (
    <PhoneFrame>
      <div className="flex-1 flex flex-col overflow-hidden" style={{ background: '#FAFAF5' }}>
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={() => onNavigate('home')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <ChevronLeft size={24} color="#78716C" />
          </button>
          <span className="font-bold" style={{ color: '#1C1917' }}>Open Trip Terverifikasi</span>
          <div style={{ width: 24 }} />
        </div>

        {/* Search */}
        <div className="px-4 mb-3">
          <div className="flex items-center gap-3 px-4 py-3 rounded-2xl" style={{ background: '#fff', border: '1.5px solid #e7e5e4' }}>
            <Search size={18} color="#78716C" />
            <input
              style={{ flex: 1, border: 'none', outline: 'none', fontSize: 14, fontFamily: 'Plus Jakarta Sans', background: 'transparent', color: '#1C1917' }}
              placeholder="Cari trip atau pemandu..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Trust badge */}
        <div className="mx-4 mb-3 px-4 py-2.5 rounded-2xl flex items-center gap-2"
          style={{ background: 'rgba(13,148,136,0.06)', border: '1px solid rgba(13,148,136,0.2)' }}>
          <Shield size={14} color="#0D9488" />
          <p className="text-xs font-semibold" style={{ color: '#0D9488' }}>
            Semua pemandu telah diverifikasi KTP/NIK · Pembayaran escrow
          </p>
        </div>

        <div className="screen-scroll px-4 pb-4">
          <div className="flex flex-col gap-3">
            {filtered.map((trip) => (
              <button key={trip.id} onClick={() => onNavigate('openTripDetail')}
                className="card overflow-hidden text-left w-full"
                style={{ border: 'none', cursor: 'pointer', padding: 0 }}>
                {/* Cover */}
                <div className="relative" style={{ height: 110, background: trip.gradient }}>
                  {trip.verified && (
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1 px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(13,148,136,0.85)' }}>
                      <Shield size={10} color="#fff" />
                      <span className="text-xs font-bold text-white">Terverifikasi</span>
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 p-3"
                    style={{ background: 'linear-gradient(0deg,rgba(0,0,0,0.6) 0%,transparent 100%)' }}>
                    <p className="font-bold text-white text-sm">{trip.title}</p>
                  </div>
                </div>

                {/* Body */}
                <div className="p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="text-xs font-bold" style={{ color: '#1C1917' }}>{trip.guide}</p>
                      <p className="text-xs" style={{ color: '#78716C' }}>{trip.guideTier}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star size={11} fill="#F59E0B" color="#F59E0B" />
                      <span className="text-xs font-bold" style={{ color: '#1C1917' }}>{trip.guideRating}</span>
                      <span className="text-xs" style={{ color: '#78716C' }}>({trip.reviews})</span>
                    </div>
                  </div>

                  <div className="flex gap-3 text-xs mb-2">
                    <div className="flex items-center gap-1">
                      <Calendar size={11} color="#78716C" />
                      <span style={{ color: '#78716C' }}>{trip.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users size={11} color="#78716C" />
                      <span style={{ color: '#78716C' }}>{trip.filled}/{trip.slots} peserta</span>
                    </div>
                  </div>

                  <div className="w-full h-1.5 rounded-full mb-2" style={{ background: '#f0eee9' }}>
                    <div className="h-1.5 rounded-full" style={{ width: `${(trip.filled / trip.slots) * 100}%`, background: trip.filled / trip.slots > 0.8 ? '#E85D30' : '#0D9488' }} />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 flex-wrap">
                      {trip.includes.slice(0, 2).map((inc, i) => (
                        <span key={i} className="text-xs px-1.5 py-0.5 rounded-full"
                          style={{ background: 'rgba(13,148,136,0.1)', color: '#0D9488', fontWeight: 600 }}>
                          {inc}
                        </span>
                      ))}
                      {trip.includes.length > 2 && (
                        <span className="text-xs px-1.5 py-0.5 rounded-full"
                          style={{ background: '#f0eee9', color: '#78716C', fontWeight: 600 }}>
                          +{trip.includes.length - 2}
                        </span>
                      )}
                    </div>
                    <span className="font-black tabular text-sm" style={{ color: '#0D9488' }}>
                      Rp {trip.price.toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <BottomNav active={tab} onNavigate={handleNav} />
      </div>
    </PhoneFrame>
  );
}
