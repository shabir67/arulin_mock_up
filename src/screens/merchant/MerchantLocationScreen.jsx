import { useState } from 'react';
import { ChevronLeft, MapPin, Clock } from 'lucide-react';
import PhoneFrame from '../../components/PhoneFrame';

const days = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
const priceRanges = ['$', '$$', '$$$', '$$$$'];
const categories = ['Alam', 'Kuliner', 'Budaya', 'Adventure', 'Religi', 'Hotel'];

export default function MerchantLocationScreen({ onNavigate }) {
  const [activeDays, setActiveDays] = useState(['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']);
  const [price, setPrice] = useState('$$');
  const [cats, setCats] = useState(['Alam']);
  const [pin, setPin] = useState({ x: 55, y: 55 });
  const [draggingPin, setDraggingPin] = useState(false);

  const toggleDay = (d) => setActiveDays((prev) => prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]);
  const toggleCat = (c) => setCats((prev) => prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]);

  return (
    <PhoneFrame>
      <div className="flex-1 flex flex-col" style={{ background: '#FAFAF5' }}>
        <div className="flex items-center px-4 pt-2 pb-3">
          <button onClick={() => onNavigate('merchantRegister')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8 }}>
            <ChevronLeft size={24} color="#78716C" />
          </button>
          <span className="font-bold text-base ml-2" style={{ color: '#1C1917' }}>Lokasi Bisnis</span>
        </div>

        {/* Map */}
        <div className="mx-4 rounded-2xl overflow-hidden mb-4 relative select-none" style={{ height: 180 }}>
          <svg width="100%" height="180" viewBox="0 0 340 180"
            style={{ background: 'linear-gradient(180deg, #e8f5ee, #c8e6d4)', cursor: 'crosshair' }}
            onMouseDown={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              setPin({ x: ((e.clientX - rect.left) / rect.width) * 100, y: ((e.clientY - rect.top) / rect.height) * 100 });
            }}
          >
            {/* Road grid */}
            <line x1="0" y1="90" x2="340" y2="90" stroke="#fff" strokeWidth="12" opacity="0.4" />
            <line x1="170" y1="0" x2="170" y2="180" stroke="#fff" strokeWidth="8" opacity="0.4" />
            <line x1="0" y1="50" x2="340" y2="50" stroke="#fff" strokeWidth="4" opacity="0.2" />
            <line x1="0" y1="130" x2="340" y2="130" stroke="#fff" strokeWidth="4" opacity="0.2" />
            <line x1="90" y1="0" x2="90" y2="180" stroke="#fff" strokeWidth="4" opacity="0.2" />
            <line x1="250" y1="0" x2="250" y2="180" stroke="#fff" strokeWidth="4" opacity="0.2" />

            {/* Buildings */}
            {[{ x: 20, y: 20, w: 30, h: 20 }, { x: 200, y: 15, w: 25, h: 25 }, { x: 280, y: 60, w: 20, h: 30 },
              { x: 30, y: 110, w: 35, h: 25 }, { x: 200, y: 100, w: 30, h: 20 }, { x: 270, y: 130, w: 25, h: 25 }
            ].map((b, i) => (
              <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} fill="#a8cdbc" rx="2" opacity="0.6" />
            ))}

            {/* Trees */}
            {[{ x: 130, y: 25 }, { x: 140, y: 145 }, { x: 290, y: 30 }, { x: 50, y: 70 }].map((t, i) => (
              <circle key={i} cx={t.x} cy={t.y} r="8" fill="#2d8a4e" opacity="0.5" />
            ))}

            {/* Draggable pin */}
            <g transform={`translate(${(pin.x / 100) * 340}, ${(pin.y / 100) * 180})`} style={{ cursor: 'grab' }}>
              <circle cx="0" cy="0" r="14" fill="rgba(245,158,11,0.2)" />
              <circle cx="0" cy="-6" r="8" fill="#F59E0B" />
              <path d="M 0 2 L 0 14" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
              <circle cx="0" cy="-6" r="4" fill="#fff" />
            </g>
          </svg>
        </div>

        <div className="screen-scroll px-4">
          {/* Address */}
          <div className="flex items-center gap-2 p-3 rounded-xl mb-4" style={{ background: '#fff', border: '1.5px solid #e7e5e4' }}>
            <MapPin size={18} color="#F59E0B" />
            <div className="flex-1">
              <p className="text-sm font-semibold" style={{ color: '#1C1917' }}>Jl. Raya Ciwidey No. 45</p>
              <p className="text-xs" style={{ color: '#78716C' }}>Kabupaten Bandung, Jawa Barat</p>
            </div>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#F59E0B', fontSize: 12, fontWeight: 600 }}>Edit</button>
          </div>

          {/* Categories */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: '#1C1917' }}>Kategori</label>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button key={c} onClick={() => toggleCat(c)}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold"
                  style={{
                    background: cats.includes(c) ? '#F59E0B' : '#fff',
                    color: cats.includes(c) ? '#fff' : '#78716C',
                    border: `1.5px solid ${cats.includes(c) ? '#F59E0B' : '#e7e5e4'}`,
                    cursor: 'pointer',
                  }}
                >{c}</button>
              ))}
            </div>
          </div>

          {/* Operating hours */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: '#1C1917' }}>
              <Clock size={14} className="inline mr-1" /> Jam Operasional
            </label>
            <div className="flex gap-1.5 mb-3">
              {days.map((d) => (
                <button key={d} onClick={() => toggleDay(d)}
                  className="flex-1 py-1.5 rounded-lg text-xs font-bold"
                  style={{
                    background: activeDays.includes(d) ? '#F59E0B' : '#f0eee9',
                    color: activeDays.includes(d) ? '#fff' : '#78716C',
                    border: 'none', cursor: 'pointer',
                  }}
                >{d}</button>
              ))}
            </div>
            <div className="flex gap-3">
              <div className="flex-1">
                <label className="text-xs" style={{ color: '#78716C' }}>Buka</label>
                <div className="input-field mt-1 text-sm font-semibold" style={{ padding: '10px 14px' }}>08:00</div>
              </div>
              <div className="flex-1">
                <label className="text-xs" style={{ color: '#78716C' }}>Tutup</label>
                <div className="input-field mt-1 text-sm font-semibold" style={{ padding: '10px 14px' }}>17:00</div>
              </div>
            </div>
          </div>

          {/* Price range */}
          <div className="mb-5">
            <label className="block text-sm font-semibold mb-2" style={{ color: '#1C1917' }}>Kisaran Harga</label>
            <div className="flex gap-2">
              {priceRanges.map((p) => (
                <button key={p} onClick={() => setPrice(p)}
                  className="flex-1 py-2.5 rounded-xl text-sm font-bold"
                  style={{
                    background: price === p ? '#F59E0B' : '#fff',
                    color: price === p ? '#fff' : '#78716C',
                    border: `1.5px solid ${price === p ? '#F59E0B' : '#e7e5e4'}`,
                    cursor: 'pointer',
                  }}
                >{p}</button>
              ))}
            </div>
          </div>
        </div>

        <div className="px-4 pb-2 pt-3" style={{ borderTop: '1px solid #f5f5f4', background: '#FAFAF5' }}>
          <button
            onClick={() => onNavigate('merchantDashboard')}
            className="w-full py-4 rounded-2xl text-base font-bold text-white"
            style={{ background: '#F59E0B', border: 'none', cursor: 'pointer' }}
          >
            Simpan & Lanjutkan
          </button>
        </div>
      </div>
    </PhoneFrame>
  );
}
