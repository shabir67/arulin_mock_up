import { useState } from 'react';
import { Search, SlidersHorizontal, Star, ChevronLeft } from 'lucide-react';
import PhoneFrame from '../../components/PhoneFrame';
import BottomNav from '../../components/BottomNav';
import { tickets, destinations } from '../../data/dummyData';

const filters = ['Semua', 'Wahana', 'Kawasan', 'Hotel', 'Event', 'Bisa pakai Koin 🪙'];

export default function TicketScreen({ onNavigate }) {
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState('explore');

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
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={() => onNavigate('home')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <ChevronLeft size={24} color="#78716C" />
          </button>
          <span className="font-bold" style={{ color: '#1C1917' }}>Tiket & Wahana</span>
          <SlidersHorizontal size={20} color="#78716C" strokeWidth={1.75} style={{ cursor: 'pointer' }} />
        </div>

        {/* Search */}
        <div className="px-4 mb-3">
          <div className="flex items-center gap-3 px-4 py-3 rounded-2xl" style={{ background: '#fff', border: '1.5px solid #e7e5e4' }}>
            <Search size={18} color="#78716C" />
            <input
              style={{ flex: 1, border: 'none', outline: 'none', fontSize: 14, fontFamily: 'Plus Jakarta Sans', background: 'transparent', color: '#1C1917' }}
              placeholder="Cari tiket, wahana, hotel..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Filter chips */}
        <div className="flex gap-2 px-4 mb-4 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
          {filters.map((f) => (
            <button key={f} onClick={() => setActiveFilter(f)}
              className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold"
              style={{
                background: activeFilter === f ? '#0D9488' : '#fff',
                color: activeFilter === f ? '#fff' : '#78716C',
                border: `1.5px solid ${activeFilter === f ? '#0D9488' : '#e7e5e4'}`,
                cursor: 'pointer',
                transition: 'all 0.15s',
                whiteSpace: 'nowrap',
              }}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="screen-scroll px-4 pb-4">
          {/* Featured carousel */}
          <div className="flex gap-3 overflow-x-auto mb-5 pb-1" style={{ scrollbarWidth: 'none' }}>
            {destinations.slice(0, 3).map((d, i) => (
              <div key={d.id} className="flex-shrink-0 rounded-2xl overflow-hidden relative" style={{ width: 240, height: 130 }}>
                <div className="absolute inset-0" style={{ background: d.gradient }} />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(0deg, rgba(0,0,0,0.6) 0%, transparent 100%)' }} />
                {i === 0 && (
                  <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full text-xs font-bold" style={{ background: '#E85D30', color: '#fff' }}>PROMO</div>
                )}
                {i === 1 && (
                  <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full text-xs font-bold" style={{ background: '#0D9488', color: '#fff' }}>BARU</div>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="font-bold text-sm text-white">{d.name}</p>
                  <p className="text-xs" style={{ color: 'rgba(255,255,255,0.7)' }}>{d.location}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Ticket list */}
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-sm" style={{ color: '#1C1917' }}>Semua Tiket</p>
            <button className="text-xs font-semibold flex items-center gap-1" style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#0D9488' }}>
              Termurah ▼
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {tickets.map((t) => {
              const dest = destinations[t.thumb - 1];
              return (
                <div key={t.id} className="card p-3 flex gap-3">
                  <div className="rounded-xl flex-shrink-0" style={{ width: 80, height: 80, background: dest?.gradient }} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-bold text-sm line-clamp-1" style={{ color: '#1C1917' }}>{t.name}</p>
                      {t.badge && (
                        <span className="flex-shrink-0 px-2 py-0.5 rounded-full text-xs font-bold" style={{
                          background: t.badge === 'PROMO' ? '#E85D3015' : '#0D948815',
                          color: t.badge === 'PROMO' ? '#E85D30' : '#0D9488',
                        }}>{t.badge}</span>
                      )}
                    </div>
                    <p className="text-xs mt-0.5" style={{ color: '#78716C' }}>{t.location}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Star size={11} fill="#F59E0B" color="#F59E0B" />
                      <span className="text-xs font-semibold" style={{ color: '#1C1917' }}>{t.rating}</span>
                      <span className="text-xs" style={{ color: '#78716C' }}>({t.reviews.toLocaleString()})</span>
                    </div>
                    <div className="flex items-center justify-between mt-1.5">
                      <div>
                        <p className="font-bold text-sm" style={{ color: '#1C1917' }}>{t.price}</p>
                        {t.canUseKoin && (
                          <p className="text-xs" style={{ color: '#78716C' }}>atau {t.koin.toLocaleString()} 🪙</p>
                        )}
                      </div>
                      {t.canUseKoin && (
                        <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{ background: '#F59E0B15', color: '#F59E0B' }}>Bisa pakai Koin</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <BottomNav active={tab} onNavigate={handleNav} />
      </div>
    </PhoneFrame>
  );
}
