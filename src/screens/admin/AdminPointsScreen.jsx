import { useState } from 'react';
import { ChevronLeft, Save, Plus } from 'lucide-react';

const earnRates = [
  { action: 'Swipe destinasi', koin: 2, editable: true },
  { action: 'Check-in destinasi', koin: 50, editable: true },
  { action: 'Review setelah kunjungan', koin: 20, editable: true },
  { action: 'Selesaikan itinerary', koin: 30, editable: true },
  { action: 'Undang teman (referral)', koin: 100, editable: true },
  { action: 'Share itinerary publik', koin: 15, editable: true },
];

const months = ['Apr', 'Mei'];
const daysInMonth = 30;

const tiers = [
  { name: 'Pendatang', icon: '🌱', kredit: 0, color: '#78716C' },
  { name: 'Penjelajah', icon: '⭐', kredit: 100, color: '#3b82f6' },
  { name: 'Pemandu', icon: '🏔️', kredit: 500, color: '#0D9488' },
  { name: 'Duta Jabar', icon: '👑', kredit: 1500, color: '#F59E0B' },
];

const campaigns = [
  { name: 'Weekend Warrior', dates: '6–7 Apr 2026', multiplier: '3×', badge: '⚡', status: 'aktif' },
  { name: 'Libur Lebaran Special', dates: '30 Mar – 5 Apr', multiplier: '2×', badge: '🌙', status: 'selesai' },
];

export default function AdminPointsScreen({ onNavigate }) {
  const [rates, setRates] = useState(earnRates.map((r) => ({ ...r, draft: r.koin })));
  const [selectedDays, setSelectedDays] = useState([6, 7, 13, 14]);
  const [multiplier, setMultiplier] = useState({ 6: '3×', 7: '3×', 13: '2×', 14: '2×' });

  const toggleDay = (day) => {
    if (selectedDays.includes(day)) {
      setSelectedDays((prev) => prev.filter((d) => d !== day));
    } else {
      setSelectedDays((prev) => [...prev, day]);
      setMultiplier((prev) => ({ ...prev, [day]: '2×' }));
    }
  };

  return (
    <div style={{ width: '100%', overflowX: 'auto', display: 'flex', justifyContent: 'center', padding: 20 }}>
      <div className="admin-frame" style={{ minWidth: 1280 }}>
        {/* Top bar */}
        <div className="flex items-center justify-between px-8 py-4" style={{ background: '#0D9488', color: '#fff' }}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.2)' }}>
              🧭
            </div>
            <span className="font-bold text-xl">Arulin</span>
            <span className="text-sm ml-1" style={{ opacity: 0.7 }}>Admin Panel</span>
          </div>
          <button onClick={() => onNavigate('adminDashboard')} className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold"
            style={{ background: 'rgba(255,255,255,0.15)', border: 'none', cursor: 'pointer', color: '#fff' }}>
            <ChevronLeft size={16} />
            Kembali ke Dashboard
          </button>
        </div>

        <div className="px-8 py-6">
          <h2 className="text-xl font-bold mb-6" style={{ color: '#1C1917' }}>⚙️ Konfigurasi Poin & Tier</h2>

          <div className="grid grid-cols-3 gap-8">
            {/* Earn rates */}
            <div className="col-span-1">
              <p className="font-bold mb-4" style={{ color: '#1C1917' }}>Tarif Koin per Aksi</p>
              <div className="card overflow-hidden">
                <div className="flex text-xs font-bold px-4 py-2.5" style={{ background: '#f8f8f6', color: '#78716C', borderBottom: '1px solid #f0eee9' }}>
                  <span className="flex-1">Aksi</span>
                  <span style={{ width: 80, textAlign: 'center' }}>Koin</span>
                  <span style={{ width: 60, textAlign: 'center' }}>Simpan</span>
                </div>
                {rates.map((r, i) => (
                  <div key={i} className="flex items-center px-4 py-3" style={{ borderBottom: '1px solid #f8f8f6' }}>
                    <span className="flex-1 text-sm" style={{ color: '#1C1917' }}>{r.action}</span>
                    <div style={{ width: 80, display: 'flex', justifyContent: 'center' }}>
                      <input
                        type="number"
                        value={r.draft}
                        onChange={(e) => {
                          const next = [...rates];
                          next[i] = { ...next[i], draft: Number(e.target.value) };
                          setRates(next);
                        }}
                        style={{ width: 60, textAlign: 'center', border: '1.5px solid #e7e5e4', borderRadius: 8, padding: '4px 8px', fontSize: 14, fontWeight: 700, fontFamily: 'Plus Jakarta Sans' }}
                      />
                    </div>
                    <div style={{ width: 60, display: 'flex', justifyContent: 'center' }}>
                      <button className="px-2 py-1 rounded-lg text-xs font-bold text-white"
                        style={{ background: '#0D9488', border: 'none', cursor: 'pointer' }}>
                        <Save size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Seasonal multiplier calendar */}
            <div className="col-span-1">
              <p className="font-bold mb-4" style={{ color: '#1C1917' }}>Kalender Multiplier Musiman</p>
              <div className="card p-4">
                <div className="flex gap-2 mb-3">
                  {['2×', '3×'].map((m) => (
                    <div key={m} className="flex items-center gap-1.5">
                      <div className="w-4 h-4 rounded" style={{ background: m === '3×' ? '#F59E0B' : '#0D948840' }} />
                      <span className="text-xs font-semibold" style={{ color: '#78716C' }}>Multiplier {m}</span>
                    </div>
                  ))}
                </div>

                <div className="mb-2">
                  <p className="text-xs font-semibold mb-2" style={{ color: '#78716C' }}>April 2026</p>
                  <div className="grid grid-cols-7 gap-1">
                    {['M', 'S', 'R', 'K', 'J', 'S', 'M'].map((d) => (
                      <div key={d} className="text-center text-xs font-bold py-1" style={{ color: '#a8a29e' }}>{d}</div>
                    ))}
                    {/* Offset for April starting on Wednesday */}
                    {[...Array(1)].map((_, i) => <div key={i} />)}
                    {[...Array(daysInMonth)].map((_, i) => {
                      const day = i + 1;
                      const isSel = selectedDays.includes(day);
                      const mult = multiplier[day];
                      return (
                        <button key={day}
                          onClick={() => toggleDay(day)}
                          className="rounded-lg aspect-square flex items-center justify-center text-xs font-bold"
                          style={{
                            background: isSel && mult === '3×' ? '#F59E0B' : isSel ? 'rgba(13,148,136,0.25)' : 'transparent',
                            color: isSel ? (mult === '3×' ? '#fff' : '#0D9488') : '#1C1917',
                            border: 'none',
                            cursor: 'pointer',
                          }}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-3">
                  <label className="text-xs font-semibold" style={{ color: '#78716C' }}>Multiplier untuk hari dipilih</label>
                  <div className="flex gap-2 mt-2">
                    {['2×', '3×'].map((m) => (
                      <button key={m}
                        onClick={() => {
                          const nextMult = { ...multiplier };
                          selectedDays.forEach((d) => { nextMult[d] = m; });
                          setMultiplier(nextMult);
                        }}
                        className="flex-1 py-2 rounded-xl text-sm font-bold"
                        style={{ background: '#f0eee9', border: 'none', cursor: 'pointer', color: '#1C1917' }}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Tier + Campaign */}
            <div className="col-span-1 flex flex-col gap-6">
              {/* Tier thresholds */}
              <div>
                <p className="font-bold mb-4" style={{ color: '#1C1917' }}>Tier Kredit</p>
                <div className="card p-4">
                  <div className="relative">
                    {/* Connecting line */}
                    <div className="absolute left-6 top-6 bottom-6 w-0.5" style={{ background: '#f0eee9' }} />
                    {tiers.map((t, i) => (
                      <div key={t.name} className="flex items-center gap-3 mb-4 last:mb-0">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl z-10 relative"
                          style={{ background: `${t.color}15`, border: `2px solid ${t.color}30` }}>
                          {t.icon}
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-sm" style={{ color: t.color }}>{t.name}</p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <input
                              type="number"
                              defaultValue={t.kredit}
                              style={{ width: 60, border: '1.5px solid #e7e5e4', borderRadius: 6, padding: '2px 6px', fontSize: 12, fontWeight: 700 }}
                            />
                            <span className="text-xs" style={{ color: '#78716C' }}>Kredit</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Campaign builder */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <p className="font-bold" style={{ color: '#1C1917' }}>Kampanye</p>
                  <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-white"
                    style={{ background: '#0D9488', border: 'none', cursor: 'pointer' }}>
                    <Plus size={12} />
                    Buat Baru
                  </button>
                </div>
                <div className="flex flex-col gap-2">
                  {campaigns.map((c, i) => (
                    <div key={i} className="card p-3 flex items-center gap-3">
                      <span style={{ fontSize: 24 }}>{c.badge}</span>
                      <div className="flex-1">
                        <p className="font-semibold text-sm" style={{ color: '#1C1917' }}>{c.name}</p>
                        <p className="text-xs" style={{ color: '#78716C' }}>{c.dates} · {c.multiplier} Poin</p>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{
                        background: c.status === 'aktif' ? '#16A34A15' : '#f0eee9',
                        color: c.status === 'aktif' ? '#16A34A' : '#78716C',
                      }}>{c.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
