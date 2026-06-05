// src/screens/traveler/OpenTripDetailScreen.jsx
import { useState } from 'react';
import { ChevronLeft, Shield, Star, Users, Lock, MapPin } from 'lucide-react';
import PhoneFrame from '../../components/PhoneFrame';

const trip = {
  title: 'Kawah Putih + Ranca Upas',
  guide: 'Asep Hidayat',
  guideTier: 'Pemandu Terverifikasi',
  guideRating: 4.9,
  reviews: 128,
  date: 'Sabtu, 12 Apr 2026',
  meetPoint: 'Alun-alun Soreang, 06:30',
  slots: 8, filled: 5,
  price: 150000,
  gradient: 'linear-gradient(135deg,#0D9488,#0891b2)',
  includes: ['Tiket masuk Kawah Putih (Rp 28.000)', 'Tiket masuk Ranca Upas (Rp 20.000)', 'Transportasi angkot PP', 'Guide lokal berpengalaman'],
  itinerary: ['06:30 Kumpul di Alun-alun Soreang', '07:30 Tiba Kawah Putih', '10:30 Perjalanan ke Ranca Upas', '11:00 Tiba Ranca Upas + makan siang', '14:00 Kembali ke Soreang'],
  reviews_list: [
    { name: 'Budi S.', rating: 5, comment: 'Asep sangat profesional dan ramah, sangat recommended!', date: '15 Mar' },
    { name: 'Maya R.', rating: 5, comment: 'Harga transparan, tidak ada biaya tambahan tersembunyi.', date: '8 Mar' },
  ],
};

export default function OpenTripDetailScreen({ onNavigate }) {
  const [joined, setJoined] = useState(false);
  const spotsLeft = trip.slots - trip.filled;

  return (
    <PhoneFrame>
      <div className="flex-1 flex flex-col overflow-hidden" style={{ background: '#FAFAF5' }}>
        {/* Hero */}
        <div className="relative" style={{ height: 180, flexShrink: 0, background: trip.gradient }}>
          <button onClick={() => onNavigate('openTrip')}
            style={{ position: 'absolute', top: 12, left: 16, background: 'rgba(0,0,0,0.3)', border: 'none', borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <ChevronLeft size={20} color="#fff" />
          </button>
          <div className="absolute bottom-0 left-0 right-0 p-4" style={{ background: 'linear-gradient(0deg,rgba(0,0,0,0.65) 0%,transparent 100%)' }}>
            <p className="text-xl font-bold text-white">{trip.title}</p>
            <div className="flex items-center gap-2 mt-1">
              <Shield size={12} color="#4ade80" />
              <span className="text-xs font-semibold" style={{ color: '#4ade80' }}>Terverifikasi · Pembayaran Escrow</span>
            </div>
          </div>
        </div>

        <div className="screen-scroll px-4 pb-4">
          {/* Guide card */}
          <div className="card p-3 mb-3 flex items-center gap-3 mt-3">
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold"
              style={{ background: 'linear-gradient(135deg,#0D9488,#F59E0B)' }}>
              A
            </div>
            <div className="flex-1">
              <p className="font-bold" style={{ color: '#1C1917' }}>{trip.guide}</p>
              <p className="text-xs" style={{ color: '#78716C' }}>{trip.guideTier}</p>
              <div className="flex items-center gap-1 mt-0.5">
                <Star size={11} fill="#F59E0B" color="#F59E0B" />
                <span className="text-xs font-bold" style={{ color: '#1C1917' }}>{trip.guideRating}</span>
                <span className="text-xs" style={{ color: '#78716C' }}>· {trip.reviews} ulasan</span>
              </div>
            </div>
            <div className="px-2.5 py-1 rounded-full" style={{ background: '#0D948815' }}>
              <span className="text-xs font-bold" style={{ color: '#0D9488' }}>KTP ✓</span>
            </div>
          </div>

          {/* Info row */}
          <div className="flex gap-2 mb-3">
            {[
              { icon: '📅', label: trip.date },
              { icon: '📍', label: trip.meetPoint },
            ].map(({ icon, label }, i) => (
              <div key={i} className="flex-1 card p-2.5 flex items-center gap-2">
                <span style={{ fontSize: 16 }}>{icon}</span>
                <p className="text-xs font-semibold" style={{ color: '#1C1917' }}>{label}</p>
              </div>
            ))}
          </div>

          {/* Slots */}
          <div className="card p-3 mb-3">
            <div className="flex justify-between text-xs mb-1.5">
              <span style={{ color: '#78716C' }}>Sisa slot</span>
              <span style={{ color: spotsLeft <= 2 ? '#E85D30' : '#0D9488', fontWeight: 700 }}>{spotsLeft} dari {trip.slots}</span>
            </div>
            <div className="w-full h-2 rounded-full" style={{ background: '#f0eee9' }}>
              <div className="h-2 rounded-full" style={{ width: `${(trip.filled / trip.slots) * 100}%`, background: spotsLeft <= 2 ? '#E85D30' : '#0D9488' }} />
            </div>
          </div>

          {/* Includes */}
          <p className="font-bold mb-2" style={{ color: '#1C1917' }}>Sudah Termasuk</p>
          <div className="card p-3 mb-3">
            {trip.includes.map((inc, i) => (
              <p key={i} className="text-sm mb-1" style={{ color: '#78716C' }}>✓ {inc}</p>
            ))}
          </div>

          {/* Itinerary */}
          <p className="font-bold mb-2" style={{ color: '#1C1917' }}>Jadwal Trip</p>
          <div className="card p-3 mb-3">
            {trip.itinerary.map((item, i) => (
              <p key={i} className="text-sm mb-1" style={{ color: '#78716C' }}>• {item}</p>
            ))}
          </div>

          {/* Escrow note */}
          <div className="rounded-2xl p-3 mb-3 flex items-start gap-2"
            style={{ background: 'rgba(13,148,136,0.06)', border: '1px solid rgba(13,148,136,0.15)' }}>
            <Lock size={14} color="#0D9488" style={{ flexShrink: 0, marginTop: 2 }} />
            <p className="text-xs" style={{ color: '#78716C' }}>
              Pembayaranmu ditahan secara <strong style={{ color: '#0D9488' }}>escrow</strong> hingga trip selesai. Dana baru diteruskan ke pemandu setelah kamu konfirmasi keberangkatan.
            </p>
          </div>

          {/* Reviews */}
          <p className="font-bold mb-2" style={{ color: '#1C1917' }}>Ulasan</p>
          {trip.reviews_list.map((r, i) => (
            <div key={i} className="card p-3 mb-2">
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm" style={{ color: '#1C1917' }}>{r.name}</span>
                <div className="flex items-center gap-0.5">
                  {[...Array(r.rating)].map((_, j) => <Star key={j} size={10} fill="#F59E0B" color="#F59E0B" />)}
                  <span className="text-xs ml-1" style={{ color: '#78716C' }}>{r.date}</span>
                </div>
              </div>
              <p className="text-xs" style={{ color: '#78716C' }}>{r.comment}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="px-4 py-3" style={{ background: '#fff', borderTop: '1px solid #f5f5f4' }}>
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-xs" style={{ color: '#78716C' }}>Harga per orang</p>
              <p className="font-black tabular" style={{ color: '#0D9488', fontSize: 20 }}>
                Rp {trip.price.toLocaleString('id-ID')}
              </p>
            </div>
          </div>
          <button
            onClick={() => { setJoined(true); onNavigate('checkout'); }}
            className="w-full py-3.5 rounded-2xl text-base font-bold text-white"
            style={{ background: spotsLeft === 0 ? '#d6d3d1' : '#0D9488', border: 'none', cursor: spotsLeft === 0 ? 'default' : 'pointer' }}
            disabled={spotsLeft === 0}
          >
            {spotsLeft === 0 ? 'Penuh' : `Gabung Trip · Rp ${trip.price.toLocaleString('id-ID')}`}
          </button>
        </div>
      </div>
    </PhoneFrame>
  );
}
