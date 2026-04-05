import { useState } from 'react';
import { ChevronLeft, Snowflake } from 'lucide-react';
import PhoneFrame from '../../components/PhoneFrame';
import BottomNav from '../../components/BottomNav';
import { challenges, badges } from '../../data/dummyData';

const calendarDays = Array.from({ length: 30 }, (_, i) => i + 1);
const activeStreakDays = [1, 2, 3, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16, 18, 19, 20];

export default function RewardsScreen({ onNavigate }) {
  const [tab, setTab] = useState('rewards');

  const handleNav = (t) => {
    setTab(t);
    if (t === 'home') onNavigate('home');
    if (t === 'explore') onNavigate('swipeDeck');
    if (t === 'itinerary') onNavigate('itinerary');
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
          <span className="font-bold" style={{ color: '#1C1917' }}>Rewards</span>
          <div style={{ width: 24 }} />
        </div>

        <div className="screen-scroll px-4 pb-4">
          {/* Balance header */}
          <div className="card p-5 mb-4 text-center">
            <p className="text-xs font-semibold mb-1" style={{ color: '#78716C' }}>Koin-mu</p>
            <div className="flex items-center justify-center gap-2 mb-3">
              <span style={{ fontSize: 32 }}>🪙</span>
              <span className="font-black tabular" style={{ fontSize: 36, color: '#F59E0B' }}>1.250</span>
            </div>

            {/* Kredit ring */}
            <div className="flex justify-center mb-3">
              <div className="relative" style={{ width: 100, height: 100 }}>
                <svg viewBox="0 0 100 100" width="100" height="100">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="#f0eee9" strokeWidth="10" />
                  <circle cx="50" cy="50" r="42" fill="none" stroke="#3b82f6" strokeWidth="10"
                    strokeDasharray={`${(156 / 200) * 2 * Math.PI * 42} ${2 * Math.PI * 42}`}
                    strokeLinecap="round"
                    transform="rotate(-90 50 50)"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-black tabular" style={{ fontSize: 20, color: '#1C1917' }}>156</span>
                  <span style={{ fontSize: 9, color: '#78716C', fontWeight: 600 }}>Penjelajah</span>
                </div>
              </div>
            </div>

            {/* Tier progress */}
            <div className="mb-3">
              <div className="flex justify-between text-xs mb-1">
                <span style={{ color: '#78716C' }}>Menuju Pemandu</span>
                <span style={{ color: '#3b82f6', fontWeight: 700 }}>156 / 500</span>
              </div>
              <div className="w-full h-2 rounded-full" style={{ background: '#f0eee9' }}>
                <div className="h-2 rounded-full" style={{ width: `${(156 / 500) * 100}%`, background: '#3b82f6' }} />
              </div>
            </div>

            <button
              onClick={() => onNavigate('redemption')}
              className="w-full py-3 rounded-xl font-bold text-white text-sm"
              style={{ background: '#0D9488', border: 'none', cursor: 'pointer' }}
            >
              Tukar Koin 🛍️
            </button>
          </div>

          {/* Streak calendar */}
          <div className="card p-4 mb-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="font-bold" style={{ color: '#1C1917' }}>Streak April 2026</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="text-xl animate-wiggle">🔥</span>
                  <span className="font-black tabular" style={{ fontSize: 22, color: '#F59E0B' }}>12</span>
                  <span className="text-sm" style={{ color: '#78716C' }}>hari berturut-turut</span>
                </div>
              </div>
              <button className="flex items-center gap-1 px-3 py-1.5 rounded-xl" style={{ background: 'rgba(59,130,246,0.08)', border: 'none', cursor: 'pointer' }}>
                <Snowflake size={14} color="#3b82f6" />
                <span className="text-xs font-bold" style={{ color: '#3b82f6' }}>150 🪙</span>
              </button>
            </div>

            {/* Calendar grid */}
            <div className="grid mb-1" style={{ gridTemplateColumns: 'repeat(7,1fr)', gap: 3 }}>
              {['M', 'S', 'R', 'K', 'J', 'S', 'M'].map((d) => (
                <div key={d} className="text-center" style={{ fontSize: 9, color: '#78716C', fontWeight: 600, paddingBottom: 2 }}>{d}</div>
              ))}
              {calendarDays.map((day) => {
                const isActive = activeStreakDays.includes(day);
                const isToday = day === 5;
                const isMissed = day < 5 && !isActive;
                return (
                  <div key={day} className="flex items-center justify-center rounded-full aspect-square" style={{
                    fontSize: 11,
                    fontWeight: isToday ? 800 : isActive ? 600 : 400,
                    background: isToday ? '#0D9488' : isActive ? '#16A34A' : isMissed ? '#f0eee9' : 'transparent',
                    color: isToday || isActive ? '#fff' : isMissed ? '#d6d3d1' : '#1C1917',
                  }}>
                    {day}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Challenges */}
          <p className="font-bold mb-3" style={{ color: '#1C1917' }}>Tantangan Hari Ini</p>
          <div className="flex flex-col gap-3 mb-4">
            {challenges.map((c) => (
              <div key={c.id} className="card p-4">
                <div className="flex items-center gap-3 mb-2">
                  <span style={{ fontSize: 22 }}>{c.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-semibold" style={{ color: '#1C1917' }}>{c.title}</p>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{ background: '#F59E0B15', color: '#F59E0B' }}>+{c.reward} 🪙</span>
                </div>
                <div className="w-full h-1.5 rounded-full mb-1" style={{ background: '#f0eee9' }}>
                  <div className="h-1.5 rounded-full" style={{ width: `${(c.progress / c.total) * 100}%`, background: '#0D9488' }} />
                </div>
                <p className="text-xs" style={{ color: '#78716C' }}>{c.progress}/{c.total} · Sisa {c.timeLeft}</p>
              </div>
            ))}
          </div>

          {/* Badges */}
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold" style={{ color: '#1C1917' }}>Achievement Terbaru</p>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#0D9488', fontSize: 12, fontWeight: 600 }}>Lihat semua →</button>
          </div>
          <div className="flex gap-3">
            {badges.filter((b) => b.earned).slice(0, 3).map((b) => (
              <div key={b.name} className="flex-1 card p-3 flex flex-col items-center gap-1">
                <span style={{ fontSize: 28 }}>{b.icon}</span>
                <p className="text-xs font-semibold text-center" style={{ color: '#1C1917' }}>{b.name}</p>
              </div>
            ))}
          </div>
        </div>

        <BottomNav active={tab} onNavigate={handleNav} />
      </div>
    </PhoneFrame>
  );
}
