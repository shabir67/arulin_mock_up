import { useState } from 'react';
import { Bell, Compass, MapPin, Ticket, Gift, ChevronRight, Clock, Flame, Star, Shield } from 'lucide-react';
import PhoneFrame from '../../components/PhoneFrame';
import BottomNav from '../../components/BottomNav';
import CrowdAlert from '../../components/CrowdAlert';
import { destinations, challenges } from '../../data/dummyData';

function SmallDestCard({ d, onClick }) {
  return (
    <div onClick={onClick} className="rounded-2xl overflow-hidden flex-shrink-0" style={{ width: 140, background: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', cursor: 'pointer' }}>
      <div style={{ height: 88, background: d.gradient }} />
      <div className="p-2.5">
        <p className="font-bold text-xs" style={{ color: '#1C1917' }}>{d.name}</p>
        <div className="flex items-center justify-between mt-1">
          <span className="text-xs" style={{ color: '#78716C' }}>⭐ {d.rating}</span>
          {d.trending && <span style={{ fontSize: 10, color: '#E85D30' }}>🔥</span>}
        </div>
      </div>
    </div>
  );
}

export default function HomeScreen({ onNavigate }) {
  const [tab, setTab] = useState('home');

  const handleNav = (t) => {
    setTab(t);
    if (t === 'explore') onNavigate('swipeDeck');
    if (t === 'itinerary') onNavigate('itinerary');
    if (t === 'rewards') onNavigate('rewards');
    if (t === 'profile') onNavigate('profile');
  };

  return (
    <PhoneFrame>
      <div className="flex-1 flex flex-col overflow-hidden" style={{ background: '#FAFAF5' }}>

        {/* Greeting */}
        <div className="flex items-center justify-between px-4 pt-3 pb-2">
          <div>
            <p className="text-xs" style={{ color: '#78716C' }}>Sabtu, 5 April 2026</p>
            <h2 className="text-lg font-bold" style={{ color: '#1C1917' }}>Selamat pagi, Rina 👋</h2>
          </div>
          <div className="relative">
            <button onClick={() => onNavigate('notifications')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', position: 'relative' }}>
              <Bell size={22} color="#78716C" />
              <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full" style={{ background: '#E85D30' }} />
            </button>
          </div>
        </div>

        <div className="screen-scroll px-4 pb-4">
          {/* Stats row */}
          <div className="flex gap-2.5 mb-4">
            {[
              { icon: '🔥', label: 'Streak', value: '12 hari', color: '#F59E0B' },
              { icon: '🪙', label: 'Koin', value: '1.250', color: '#F59E0B' },
              { icon: '⭐', label: 'Kredit', value: '156', color: '#3b82f6' },
            ].map(({ icon, label, value, color }) => (
              <div key={label} className="flex-1 card p-3 flex flex-col items-center">
                <span style={{ fontSize: 20 }}>{icon}</span>
                <p className="font-bold tabular mt-1" style={{ color, fontSize: 15 }}>{value}</p>
                <p style={{ fontSize: 10, color: '#78716C' }}>{label}</p>
              </div>
            ))}
          </div>

          {/* Challenge card */}
          <div className="card p-4 mb-4" style={{ borderLeft: '4px solid #F59E0B' }}>
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <span style={{ fontSize: 22 }}>🗺️</span>
                <div>
                  <p className="text-sm font-bold" style={{ color: '#1C1917' }}>Swipe 15 destinasi di Garut</p>
                  <p className="text-xs" style={{ color: '#78716C' }}>Tantangan harian</p>
                </div>
              </div>
              <div className="px-2.5 py-1 rounded-full" style={{ background: 'rgba(245,158,11,0.1)' }}>
                <span className="text-xs font-bold" style={{ color: '#F59E0B' }}>+25 🪙</span>
              </div>
            </div>
            <div className="mb-2">
              <div className="flex justify-between text-xs mb-1">
                <span style={{ color: '#78716C' }}>7/15 destinasi</span>
                <span style={{ color: '#0D9488', fontWeight: 700 }}>47%</span>
              </div>
              <div className="w-full h-2 rounded-full" style={{ background: '#f0eee9' }}>
                <div className="h-2 rounded-full" style={{ width: '47%', background: 'linear-gradient(90deg, #0D9488, #0891b2)' }} />
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Clock size={12} color="#78716C" />
              <span className="text-xs" style={{ color: '#78716C' }}>Sisa 8 jam</span>
            </div>
          </div>

          {/* Crowd alert */}
          <CrowdAlert destination="Kawah Putih" onNavigate={onNavigate} />

          {/* Quick actions */}}
          <div className="flex justify-around mb-5">
            {[
              { icon: Compass, label: 'Swipe', screen: 'swipeDeck', bg: '#0D9488' },
              { icon: MapPin, label: 'Itinerary', screen: 'itinerary', bg: '#3b82f6' },
              { icon: Ticket, label: 'Tiket', screen: 'tickets', bg: '#8b5cf6' },
              { icon: Gift, label: 'Redeem', screen: 'redemption', bg: '#F59E0B' },
            ].map(({ icon: Icon, label, screen, bg }) => (
              <button key={label} onClick={() => onNavigate(screen)}
                className="flex flex-col items-center gap-1.5" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: `${bg}15` }}>
                  <Icon size={22} color={bg} strokeWidth={1.75} />
                </div>
                <span style={{ fontSize: 11, fontWeight: 600, color: '#78716C' }}>{label}</span>
              </button>
            ))}
          </div>

          {/* Lanjutkan Perjalanan */}
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold" style={{ color: '#1C1917' }}>Lanjutkan Perjalananmu</h3>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#0D9488', fontSize: 13, fontWeight: 600 }}>
              Lihat semua <ChevronRight size={14} />
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 mb-5" style={{ scrollbarWidth: 'none' }}>
            {[
              { name: 'Weekend Garut', progress: '3/5 tempat', date: 'Minggu, 6 Apr', color: '#0D9488' },
              { name: 'Bandung Barat', progress: '4/4 tempat', date: 'Sabtu, 7 Apr', color: '#3b82f6' },
            ].map((t) => (
              <div key={t.name} onClick={() => onNavigate('itinerary')} className="flex-shrink-0 card p-3" style={{ width: 180, cursor: 'pointer' }}>
                <div className="h-10 rounded-xl mb-2 flex items-center justify-center text-xl" style={{ background: `${t.color}15` }}>
                  🗺️
                </div>
                <p className="text-sm font-bold" style={{ color: '#1C1917' }}>{t.name}</p>
                <p className="text-xs mt-0.5" style={{ color: '#0D9488', fontWeight: 600 }}>{t.progress}</p>
                <p className="text-xs mt-0.5" style={{ color: '#78716C' }}>{t.date}</p>
              </div>
            ))}
          </div>

          {/* Open Trip section */}
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold" style={{ color: '#1C1917' }}>Open Trip Terdekat 🧑‍🤝‍🧑</h3>
            <button onClick={() => onNavigate('openTrip')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#0D9488', fontSize: 13, fontWeight: 600 }}>
              Lihat semua <ChevronRight size={14} />
            </button>
          </div>
          <div className="card p-3 mb-5 flex items-center gap-3" onClick={() => onNavigate('openTrip')} style={{ cursor: 'pointer' }}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#0D9488,#0891b2)' }}>
              <span style={{ fontSize: 24 }}>🧑‍🤝‍🧑</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold" style={{ color: '#1C1917' }}>Kawah Putih + Ranca Upas</p>
              <p className="text-xs" style={{ color: '#78716C' }}>Asep Hidayat · ⭐ 4.9 · Sabtu 12 Apr</p>
            </div>
            <div>
              <p className="text-xs font-bold" style={{ color: '#0D9488' }}>3 slot</p>
              <p className="text-xs" style={{ color: '#78716C' }}>tersisa</p>
            </div>
          </div>

          {/* Trending */}
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold" style={{ color: '#1C1917' }}>Trending di Jabar 🔥</h3>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#0D9488', fontSize: 13, fontWeight: 600 }}>
              Lihat semua <ChevronRight size={14} />
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 mb-5" style={{ scrollbarWidth: 'none' }}>
            {destinations.filter((d) => d.trending).map((d) => (
              <SmallDestCard key={d.id} d={d} onClick={() => onNavigate('swipeDeck')} />
            ))}
          </div>

          {/* Weekend banner */}
          <div className="rounded-2xl overflow-hidden p-4 mb-2" style={{ background: 'linear-gradient(135deg, #1e3a5f 0%, #0D9488 100%)' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold" style={{ color: 'rgba(255,255,255,0.7)' }}>Weekend Special</p>
                <p className="text-base font-bold text-white">Weekend Warrior 🏆</p>
                <p className="text-sm font-bold" style={{ color: '#F59E0B' }}>3× Poin hari ini!</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <p className="text-xs" style={{ color: 'rgba(255,255,255,0.7)' }}>Berakhir dalam</p>
                <p className="text-xl font-bold tabular text-white">06:24:11</p>
              </div>
            </div>
          </div>
        </div>

        <BottomNav active={tab} onNavigate={handleNav} />
      </div>
    </PhoneFrame>
  );
}
