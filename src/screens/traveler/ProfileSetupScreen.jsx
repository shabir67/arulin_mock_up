import { useState } from 'react';
import { Camera, ChevronLeft, ChevronDown } from 'lucide-react';
import PhoneFrame from '../../components/PhoneFrame';

function Stepper({ step }) {
  return (
    <div className="flex items-center justify-center gap-2 py-4">
      {[1, 2, 3].map((s) => (
        <div key={s} className="rounded-full transition-all" style={{
          width: s === step ? 24 : 8,
          height: 8,
          background: s === step ? '#0D9488' : s < step ? '#0D9488' : '#e7e5e4',
          opacity: s < step ? 0.4 : 1,
        }} />
      ))}
    </div>
  );
}

const frequencies = ['Jarang', 'Bulanan', 'Mingguan', 'Setiap weekend'];
const travelStyles = [
  { label: 'Alam', emoji: '🌿' },
  { label: 'Kuliner', emoji: '🍜' },
  { label: 'Budaya', emoji: '🎭' },
  { label: 'Adventure', emoji: '⛰️' },
  { label: 'Religi', emoji: '🕌' },
  { label: 'Fotografi', emoji: '📸' },
];
const cities = ['Bandung', 'Bogor', 'Jakarta', 'Bekasi', 'Depok'];

export default function ProfileSetupScreen({ onNavigate }) {
  const [freq, setFreq] = useState('Mingguan');
  const [styles, setStyles] = useState(['Alam', 'Fotografi']);
  const [city, setCity] = useState('Bandung');
  const [showCity, setShowCity] = useState(false);

  const toggleStyle = (s) => {
    setStyles((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);
  };

  return (
    <PhoneFrame>
      <div className="flex-1 flex flex-col" style={{ background: '#FAFAF5' }}>
        <div className="flex items-center px-4 pt-2 pb-3">
          <button onClick={() => onNavigate('register')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8 }}>
            <ChevronLeft size={24} color="#78716C" />
          </button>
          <span className="font-bold text-base ml-2" style={{ color: '#1C1917' }}>Profil Kamu</span>
        </div>

        <Stepper step={2} />

        <div className="screen-scroll px-5">
          {/* Avatar */}
          <div className="flex flex-col items-center mb-6">
            <div className="relative">
              <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{
                background: 'linear-gradient(135deg, #0D9488, #0891b2)',
                fontSize: 32,
              }}>
                👤
              </div>
              <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center" style={{
                background: '#0D9488', border: '2px solid #FAFAF5', cursor: 'pointer'
              }}>
                <Camera size={14} color="#fff" />
              </div>
            </div>
            <p className="text-sm mt-2" style={{ color: '#78716C' }}>Tap untuk ganti foto</p>
          </div>

          {/* City */}
          <div className="mb-5">
            <label className="block text-sm font-semibold mb-2" style={{ color: '#1C1917' }}>Kota Asal</label>
            <button
              onClick={() => setShowCity(!showCity)}
              className="w-full flex items-center justify-between px-4 py-3.5 rounded-xl"
              style={{ background: '#fff', border: '1.5px solid #e7e5e4', cursor: 'pointer' }}
            >
              <span className="font-medium" style={{ color: '#1C1917' }}>{city}</span>
              <ChevronDown size={18} color="#78716C" style={{ transform: showCity ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
            </button>
            {showCity && (
              <div className="rounded-xl overflow-hidden mt-1.5 card">
                {cities.map((c) => (
                  <button key={c} onClick={() => { setCity(c); setShowCity(false); }}
                    className="w-full text-left px-4 py-3 border-b last:border-0"
                    style={{ border: 'none', borderBottom: '1px solid #f5f5f4', background: c === city ? 'rgba(13,148,136,0.05)' : '#fff', cursor: 'pointer', color: c === city ? '#0D9488' : '#1C1917', fontWeight: c === city ? 700 : 400 }}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Frequency */}
          <div className="mb-5">
            <label className="block text-sm font-semibold mb-2" style={{ color: '#1C1917' }}>Seberapa sering kamu travel?</label>
            <div className="flex gap-2 flex-wrap">
              {frequencies.map((f) => (
                <button key={f} onClick={() => setFreq(f)}
                  className="px-4 py-2 rounded-full text-sm font-semibold"
                  style={{
                    background: freq === f ? '#0D9488' : '#fff',
                    color: freq === f ? '#fff' : '#78716C',
                    border: `1.5px solid ${freq === f ? '#0D9488' : '#e7e5e4'}`,
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Travel style */}
          <div className="mb-6">
            <label className="block text-sm font-semibold mb-1" style={{ color: '#1C1917' }}>Gaya Perjalanan</label>
            <p className="text-xs mb-3" style={{ color: '#78716C' }}>Pilih sebanyak yang kamu mau</p>
            <div className="grid grid-cols-2 gap-2.5">
              {travelStyles.map(({ label, emoji }) => {
                const selected = styles.includes(label);
                return (
                  <button key={label} onClick={() => toggleStyle(label)}
                    className="flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm"
                    style={{
                      background: selected ? '#0D9488' : '#fff',
                      color: selected ? '#fff' : '#1C1917',
                      border: `1.5px solid ${selected ? '#0D9488' : '#e7e5e4'}`,
                      cursor: 'pointer',
                      transition: 'all 0.15s',
                    }}
                  >
                    <span>{emoji}</span> {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="px-5 pb-2 pt-3" style={{ borderTop: '1px solid #f5f5f4', background: '#FAFAF5' }}>
          <button
            onClick={() => onNavigate('swipeTutorial')}
            className="w-full py-4 rounded-2xl text-base font-bold text-white"
            style={{ background: '#0D9488', border: 'none', cursor: 'pointer' }}
          >
            Lanjutkan
          </button>
        </div>
      </div>
    </PhoneFrame>
  );
}
