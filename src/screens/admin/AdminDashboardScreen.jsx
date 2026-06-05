import { useState } from 'react';
import { ChevronDown, Bell, Globe } from 'lucide-react';

const kabupatenData = [
  { name: 'Kota Bandung', visitors: 4521, x: 42, y: 55, r: 32 },
  { name: 'Kab. Bandung', visitors: 3102, x: 38, y: 62, r: 26 },
  { name: 'Kab. Bogor', visitors: 2341, x: 28, y: 42, r: 22 },
  { name: 'Kab. Garut', visitors: 1876, x: 55, y: 70, r: 18 },
  { name: 'Kab. Subang', visitors: 1234, x: 35, y: 35, r: 15 },
  { name: 'Kab. Cianjur', visitors: 987, x: 25, y: 58, r: 13 },
  { name: 'Kota Bogor', visitors: 876, x: 18, y: 48, r: 12 },
  { name: 'Kab. Sukabumi', visitors: 712, x: 15, y: 62, r: 11 },
  { name: 'Kab. Tasikmalaya', visitors: 654, x: 65, y: 72, r: 10 },
  { name: 'Kab. Ciamis', visitors: 543, x: 75, y: 68, r: 9 },
  { name: 'Kab. Majalengka', visitors: 432, x: 70, y: 48, r: 8 },
  { name: 'Kab. Sumedang', visitors: 398, x: 58, y: 52, r: 7 },
  { name: 'Kab. Indramayu', visitors: 287, x: 72, y: 32, r: 6 },
  { name: 'Kab. Cirebon', visitors: 276, x: 82, y: 42, r: 6 },
  { name: 'Kab. Kuningan', visitors: 215, x: 78, y: 55, r: 5 },
  { name: 'Kab. Purwakarta', visitors: 198, x: 45, y: 40, r: 5 },
  { name: 'Kab. Karawang', visitors: 176, x: 30, y: 28, r: 4 },
  { name: 'Kab. Bekasi', visitors: 154, x: 18, y: 33, r: 4 },
];

const topDestinations = [
  { rank: 1, name: 'Kawah Putih', visits: 4821, change: '+12%', trend: 'up' },
  { rank: 2, name: 'Tangkuban Perahu', visits: 3902, change: '+8%', trend: 'up' },
  { rank: 3, name: 'Pantai Pangandaran', visits: 3541, change: '+15%', trend: 'up' },
  { rank: 4, name: 'Situ Patenggang', visits: 2876, change: '-3%', trend: 'down' },
  { rank: 5, name: 'Kampung Naga', visits: 2341, change: '+22%', trend: 'up' },
];

const pendingMerchants = [
  { name: 'Warung Seblak Mang Uki', type: 'Kuliner', location: 'Kota Bandung', submitted: '2 jam lalu' },
  { name: 'Penginapan Alam Ciwidey', type: 'Hotel', location: 'Kab. Bandung', submitted: '5 jam lalu' },
  { name: 'Curug Cimahi Adventure', type: 'Wahana', location: 'Kota Cimahi', submitted: '1 hari lalu' },
];

const kpiData = [
  { icon: '👥', label: 'Total Pengguna', value: '45.230', sub: '+1.2k minggu ini', color: '#0D9488' },
  { icon: '💰', label: 'Pendapatan Merchant', value: 'Rp 2.1M', sub: '+18% vs bulan lalu', color: '#16A34A' },
  { icon: '🏪', label: 'Merchant Aktif', value: '342', sub: '28 pending approval', color: '#F59E0B' },
  { icon: '📍', label: 'Destinasi Terdaftar', value: '187', sub: '12 baru bulan ini', color: '#3b82f6' },
];

export default function AdminDashboardScreen({ onNavigate }) {
  const [hovered, setHovered] = useState(null);
  const [lang, setLang] = useState('ID');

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

          <div className="flex items-center gap-4">
            <button
              onClick={() => setLang(lang === 'ID' ? 'SU' : 'ID')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold"
              style={{ background: 'rgba(255,255,255,0.15)', border: 'none', cursor: 'pointer', color: '#fff' }}
            >
              <Globe size={14} />
              {lang === 'ID' ? '🇮🇩 Indonesia' : '🌿 Sunda'}
            </button>

            <div className="relative cursor-pointer">
              <Bell size={20} color="#fff" />
              <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full" style={{ background: '#E85D30' }} />
            </div>

            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold" style={{ background: 'rgba(255,255,255,0.2)' }}>
                A
              </div>
              <span className="text-sm font-semibold">Admin Jabar</span>
              <ChevronDown size={14} />
            </div>
          </div>
        </div>

        {/* Filter bar */}
        <div className="flex items-center gap-4 px-8 py-3" style={{ background: '#f8f8f6', borderBottom: '1px solid #e7e5e4' }}>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl" style={{ background: '#fff', border: '1.5px solid #e7e5e4', cursor: 'pointer' }}>
            <span className="text-sm font-semibold" style={{ color: '#1C1917' }}>📅 1 Mar – 5 Apr 2026</span>
            <ChevronDown size={14} color="#78716C" />
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl" style={{ background: '#fff', border: '1.5px solid #e7e5e4', cursor: 'pointer' }}>
            <span className="text-sm font-semibold" style={{ color: '#1C1917' }}>Semua Kabupaten</span>
            <ChevronDown size={14} color="#78716C" />
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl" style={{ background: '#fff', border: '1.5px solid #e7e5e4', cursor: 'pointer' }}>
            <span className="text-sm font-semibold" style={{ color: '#1C1917' }}>Semua Kategori</span>
            <ChevronDown size={14} color="#78716C" />
          </div>
          <button
            onClick={() => onNavigate('adminPoints')}
            className="ml-auto px-4 py-2 rounded-xl text-sm font-bold text-white"
            style={{ background: '#0D9488', border: 'none', cursor: 'pointer' }}
          >
            ⚙️ Konfigurasi Poin
          </button>
          <button
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold"
            style={{ background: '#fff', border: '1.5px solid #e7e5e4', cursor: 'pointer', color: '#78716C' }}>
            ⬇️ Export CSV
          </button>
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-4 gap-6 px-8 py-6" style={{ background: '#fafaf5' }}>
          {kpiData.map(({ icon, label, value, sub, color }) => (
            <div key={label} className="card p-5" style={{ borderTop: `4px solid ${color}` }}>
              <div className="flex items-center justify-between mb-2">
                <span style={{ fontSize: 28 }}>{icon}</span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: `${color}15`, color }}>
                  {sub}
                </span>
              </div>
              <p className="font-black tabular" style={{ fontSize: 28, color: '#1C1917' }}>{value}</p>
              <p className="text-sm mt-0.5" style={{ color: '#78716C' }}>{label}</p>
            </div>
          ))}
        </div>

        {/* PAD Revenue row */}
        <div className="px-8 pb-2" style={{ background: '#fafaf5' }}>
          <div className="card p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span style={{ fontSize: 24 }}>🏛️</span>
              <div>
                <p className="text-sm font-bold" style={{ color: '#1C1917' }}>Estimasi PAD Pariwisata (YTD)</p>
                <p className="text-xs" style={{ color: '#78716C' }}>Retribusi digital via QRIS · Kabupaten Bandung</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-black tabular" style={{ fontSize: 22, color: '#16A34A' }}>Rp 14,2 M</p>
              <p className="text-xs font-semibold" style={{ color: '#16A34A' }}>↑ 36,9% vs tahun lalu</p>
            </div>
          </div>
        </div>

        {/* Time-series chart */}
        <div className="px-8 pb-6" style={{ background: '#fafaf5' }}>
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="font-bold text-sm" style={{ color: '#1C1917' }}>Tren Kunjungan Harian (Mar – Apr 2026)</p>
              <div className="flex gap-2">
                {['7H', '1B', '3B'].map((t) => (
                  <button key={t} className="px-3 py-1 rounded-lg text-xs font-bold"
                    style={{ background: t === '1B' ? '#0D9488' : '#f0eee9', color: t === '1B' ? '#fff' : '#78716C', border: 'none', cursor: 'pointer' }}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            {/* Sparkline bars */}
            <div className="flex items-end gap-1" style={{ height: 80 }}>
              {[45, 62, 48, 70, 85, 91, 78, 95, 110, 88, 102, 115, 120, 98].map((v, i) => (
                <div key={i} className="flex-1 rounded-t-sm"
                  style={{ height: `${(v / 120) * 76}px`, background: i === 13 ? '#0D9488' : 'rgba(13,148,136,0.25)', transition: 'all 0.3s' }} />
              ))}
            </div>
            <div className="flex justify-between mt-2">
              <span className="text-xs" style={{ color: '#a8a29e' }}>1 Mar</span>
              <span className="text-xs" style={{ color: '#a8a29e' }}>5 Apr</span>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="flex gap-0" style={{ minHeight: 480 }}>
          {/* Map panel - 60% */}
          <div className="px-8 pb-8" style={{ width: '60%', borderRight: '1px solid #f0eee9' }}>
            <p className="font-bold mb-3 text-sm" style={{ color: '#1C1917' }}>Peta Kunjungan Wisatawan — Jawa Barat</p>
            <div className="rounded-2xl overflow-hidden relative" style={{ background: 'linear-gradient(180deg, #c8e6d4 0%, #e8f5ee 100%)', height: 360 }}>
              {/* West Java SVG map with heat circles */}
              <svg viewBox="0 0 100 100" width="100%" height="360" preserveAspectRatio="xMidYMid meet">
                {/* Simplified Jawa Barat shape */}
                <path d="M 5 35 Q 15 20 35 22 Q 55 18 75 25 Q 90 30 95 45 Q 92 60 85 70 Q 75 80 55 82 Q 35 85 20 75 Q 8 65 5 50 Z"
                  fill="#a8cdbc" stroke="#7fb5a0" strokeWidth="0.5" />

                {/* Heat circles for each kabupaten */}
                {kabupatenData.map((k, i) => {
                  const opacity = 0.15 + (k.visitors / 4521) * 0.55;
                  const color = k.visitors > 3000 ? '#E85D30' : k.visitors > 2000 ? '#F59E0B' : k.visitors > 1000 ? '#0D9488' : '#3b82f6';
                  return (
                    <g key={k.name}>
                      <circle
                        cx={k.x} cy={k.y} r={k.r}
                        fill={color} opacity={opacity}
                        style={{ cursor: 'pointer' }}
                        onMouseEnter={() => setHovered(k)}
                        onMouseLeave={() => setHovered(null)}
                      />
                      <circle cx={k.x} cy={k.y} r={Math.min(k.r * 0.5, 5)} fill={color} opacity={0.8} />
                    </g>
                  );
                })}

                {/* Tooltip */}
                {hovered && (
                  <g>
                    <rect x={hovered.x + 2} y={hovered.y - 12} width="28" height="10" rx="2" fill="rgba(28,25,23,0.85)" />
                    <text x={hovered.x + 3} y={hovered.y - 5} fill="#fff" fontSize="2.5" fontWeight="bold">
                      {hovered.visitors.toLocaleString()} kunjungan
                    </text>
                  </g>
                )}
              </svg>

              {/* Legend */}
              <div className="absolute bottom-3 left-3 flex flex-col gap-1">
                {[
                  { label: '> 3.000', color: '#E85D30' },
                  { label: '2.000–3.000', color: '#F59E0B' },
                  { label: '1.000–2.000', color: '#0D9488' },
                  { label: '< 1.000', color: '#3b82f6' },
                ].map(({ label, color }) => (
                  <div key={label} className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full" style={{ background: color, opacity: 0.7 }} />
                    <span style={{ fontSize: 11, color: '#1C1917', fontWeight: 600 }}>{label}</span>
                  </div>
                ))}
              </div>

              {/* Hovered info */}
              {hovered && (
                <div className="absolute top-3 right-3 rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.95)', boxShadow: '0 4px 16px rgba(0,0,0,0.1)' }}>
                  <p className="font-bold text-sm" style={{ color: '#1C1917' }}>{hovered.name}</p>
                  <p className="text-xs" style={{ color: '#78716C' }}>{hovered.visitors.toLocaleString()} kunjungan</p>
                </div>
              )}
            </div>
          </div>

          {/* Side panel - 40% */}
          <div className="px-6 pb-6 pt-0" style={{ width: '40%' }}>
            {/* Top destinations */}
            <div className="pt-6 mb-6">
              <p className="font-bold mb-3 text-sm" style={{ color: '#1C1917' }}>Top Destinasi</p>
              <div className="flex flex-col gap-2">
                {topDestinations.map((d) => (
                  <div key={d.rank} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: '#fafaf5' }}>
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold" style={{
                      background: d.rank <= 3 ? '#F59E0B' : '#f0eee9',
                      color: d.rank <= 3 ? '#fff' : '#78716C',
                    }}>
                      {d.rank}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold" style={{ color: '#1C1917' }}>{d.name}</p>
                      <p className="text-xs" style={{ color: '#78716C' }}>{d.visits.toLocaleString()} kunjungan</p>
                    </div>
                    <span className="text-xs font-bold" style={{ color: d.trend === 'up' ? '#16A34A' : '#E85D30' }}>
                      {d.trend === 'up' ? '↑' : '↓'} {d.change}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pending merchants */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <p className="font-bold text-sm" style={{ color: '#1C1917' }}>Merchant Pending</p>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{ background: '#E85D3015', color: '#E85D30' }}>28</span>
              </div>
              <div className="flex flex-col gap-2">
                {pendingMerchants.map((m, i) => (
                  <div key={i} className="p-3 rounded-xl" style={{ background: '#fafaf5', border: '1px solid #f0eee9' }}>
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-sm font-semibold" style={{ color: '#1C1917' }}>{m.name}</p>
                        <p className="text-xs" style={{ color: '#78716C' }}>{m.type} · {m.location}</p>
                        <p className="text-xs mt-0.5" style={{ color: '#a8a29e' }}>{m.submitted}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="flex-1 py-1.5 rounded-lg text-xs font-bold text-white" style={{ background: '#16A34A', border: 'none', cursor: 'pointer' }}>
                        ✓ Setujui
                      </button>
                      <button className="flex-1 py-1.5 rounded-lg text-xs font-bold" style={{ background: '#f0eee9', border: 'none', cursor: 'pointer', color: '#78716C' }}>
                        Tolak
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
