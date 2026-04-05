import { useState } from 'react';
import { Settings, ChevronLeft } from 'lucide-react';
import PhoneFrame from '../../components/PhoneFrame';
import BottomNav from '../../components/BottomNav';
import { destinations, pastTrips, badges } from '../../data/dummyData';

const profileTabs = ['Perjalanan', 'Wishlist', 'Itinerary Publik'];

export default function ProfileScreen({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('Perjalanan');
  const [tab, setTab] = useState('profile');

  const handleNav = (t) => {
    setTab(t);
    if (t === 'home') onNavigate('home');
    if (t === 'explore') onNavigate('swipeDeck');
    if (t === 'itinerary') onNavigate('itinerary');
    if (t === 'rewards') onNavigate('rewards');
  };

  return (
    <PhoneFrame>
      <div className="flex-1 flex flex-col overflow-hidden" style={{ background: '#FAFAF5' }}>
        {/* Cover + avatar */}
        <div className="relative" style={{ height: 140, flexShrink: 0 }}>
          {/* Cover photo */}
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #0D9488 0%, #0891b2 50%, #1a3a2a 100%)' }} />
          <div className="absolute inset-0" style={{ backdropFilter: 'blur(2px)', background: 'rgba(0,0,0,0.2)' }} />

          {/* Settings icon */}
          <button style={{ position: 'absolute', top: 12, right: 16, background: 'rgba(0,0,0,0.3)', border: 'none', borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <Settings size={18} color="#fff" strokeWidth={1.75} />
          </button>
          <button onClick={() => onNavigate('home')} style={{ position: 'absolute', top: 12, left: 16, background: 'rgba(0,0,0,0.3)', border: 'none', borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <ChevronLeft size={18} color="#fff" />
          </button>

          {/* Avatar */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2">
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl" style={{
              background: 'linear-gradient(135deg, #0D9488, #F59E0B)',
              border: '3px solid #FAFAF5',
            }}>
              👤
            </div>
          </div>
        </div>

        {/* Name + badge */}
        <div className="flex flex-col items-center mt-10 mb-4 px-4">
          <h2 className="text-lg font-bold" style={{ color: '#1C1917' }}>Rina Saptari</h2>
          <div className="flex items-center gap-2 mt-1">
            <span className="px-3 py-0.5 rounded-full text-xs font-bold text-white" style={{ background: '#3b82f6' }}>⭐ Penjelajah</span>
            <span className="text-xs" style={{ color: '#78716C' }}>Sejak Januari 2026</span>
          </div>
        </div>

        {/* Stats row */}
        <div className="flex mx-4 mb-4 card p-3">
          {[
            { value: '24', label: 'Dikunjungi' },
            { value: '3.450', label: 'Koin diraih' },
            { value: '12🔥', label: 'Streak' },
            { value: '8', label: 'Badges' },
          ].map(({ value, label }, i) => (
            <div key={label} className="flex-1 flex flex-col items-center" style={{ borderRight: i < 3 ? '1px solid #f0eee9' : 'none' }}>
              <span className="font-black tabular" style={{ fontSize: 15, color: '#1C1917' }}>{value}</span>
              <span style={{ fontSize: 9, color: '#78716C', fontWeight: 600 }}>{label}</span>
            </div>
          ))}
        </div>

        {/* Tab bar */}
        <div className="flex mx-4 mb-3" style={{ borderBottom: '1px solid #f0eee9' }}>
          {profileTabs.map((t) => (
            <button key={t} onClick={() => setActiveTab(t)}
              className="flex-1 py-2 text-xs font-bold text-center"
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: activeTab === t ? '#0D9488' : '#78716C',
                borderBottom: `2px solid ${activeTab === t ? '#0D9488' : 'transparent'}`,
                marginBottom: -1,
              }}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="screen-scroll px-4 pb-4">
          {activeTab === 'Perjalanan' && (
            <div className="flex flex-col gap-3">
              {pastTrips.map((trip) => (
                <div key={trip.id} className="card p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-bold text-sm" style={{ color: '#1C1917' }}>{trip.name}</p>
                      <p className="text-xs mt-0.5" style={{ color: '#78716C' }}>{trip.date}</p>
                    </div>
                    <div className="flex items-center gap-1 px-2 py-0.5 rounded-full" style={{ background: '#F59E0B15' }}>
                      <span style={{ fontSize: 12 }}>⭐</span>
                      <span className="text-xs font-bold" style={{ color: '#F59E0B' }}>{trip.rating}</span>
                    </div>
                  </div>
                  <div className="flex gap-1.5">
                    {trip.thumbs.map((t, i) => (
                      <div key={i} className="flex-1 rounded-xl" style={{ height: 52, background: destinations[t - 1]?.gradient }} />
                    ))}
                    {trip.spots > trip.thumbs.length && (
                      <div className="rounded-xl flex items-center justify-center" style={{ width: 52, height: 52, background: '#f0eee9', fontSize: 11, color: '#78716C', fontWeight: 700 }}>
                        +{trip.spots - trip.thumbs.length}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'Wishlist' && (
            <div className="grid grid-cols-3 gap-2">
              {destinations.slice(0, 9).map((d) => (
                <div key={d.id} className="rounded-xl overflow-hidden" style={{ height: 80, background: d.gradient, cursor: 'pointer' }}>
                  <div className="h-full flex flex-col justify-end p-1.5" style={{ background: 'linear-gradient(0deg, rgba(0,0,0,0.5) 0%, transparent 100%)' }}>
                    <p className="text-white line-clamp-1" style={{ fontSize: 9, fontWeight: 700 }}>{d.name}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'Itinerary Publik' && (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-3" style={{ background: '#f0eee9' }}>
                <span style={{ fontSize: 28 }}>🔒</span>
              </div>
              <p className="font-bold mb-1" style={{ color: '#1C1917' }}>Fitur Terkunci</p>
              <p className="text-sm mb-4" style={{ color: '#78716C', maxWidth: 220 }}>
                Naik ke tier Pemandu untuk membuat itinerary publik
              </p>
              <button className="px-5 py-2.5 rounded-xl font-bold text-sm text-white"
                style={{ background: '#3b82f6', border: 'none', cursor: 'pointer' }}>
                Cara Naik Tier
              </button>
            </div>
          )}
        </div>

        <BottomNav active={tab} onNavigate={handleNav} />
      </div>
    </PhoneFrame>
  );
}
