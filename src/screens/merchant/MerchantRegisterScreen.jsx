import { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import PhoneFrame from '../../components/PhoneFrame';

const businessTypes = [
  { label: 'Hotel', emoji: '🏨', desc: 'Penginapan & resort' },
  { label: 'Wahana', emoji: '🎢', desc: 'Atraksi & permainan' },
  { label: 'Kawasan Wisata', emoji: '🏞️', desc: 'Destinasi & taman' },
  { label: 'Warung/Pedagang Mikro', emoji: '🍜', desc: 'Kuliner & UMKM' },
  { label: 'Oleh-oleh', emoji: '🛍️', desc: 'Souvenir & produk lokal' },
];

export default function MerchantRegisterScreen({ onNavigate }) {
  const [selected, setSelected] = useState(null);

  return (
    <PhoneFrame>
      <div className="flex-1 flex flex-col" style={{ background: '#FAFAF5' }}>
        <div className="flex items-center px-4 pt-2 pb-3">
          <button onClick={() => onNavigate('home')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8 }}>
            <ChevronLeft size={24} color="#78716C" />
          </button>
          <span className="font-bold text-base ml-2" style={{ color: '#1C1917' }}>Daftar Merchant</span>
        </div>

        {/* Header card */}
        <div className="mx-4 mb-4 rounded-2xl overflow-hidden p-4" style={{ background: 'linear-gradient(135deg, #92400e, #F59E0B)' }}>
          <p className="font-bold text-lg text-white">Mulai Berjualan</p>
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.8)' }}>Raih ribuan pelancong Jawa Barat</p>
        </div>

        <div className="screen-scroll px-4">
          <p className="font-bold mb-3" style={{ color: '#1C1917' }}>Jenis Bisnis</p>

          <div className="flex flex-col gap-3 mb-4">
            {businessTypes.map((b) => {
              const isSel = selected === b.label;
              const isMikro = b.label === 'Warung/Pedagang Mikro';
              return (
                <div key={b.label}>
                  <button
                    onClick={() => setSelected(isSel ? null : b.label)}
                    className="w-full flex items-center gap-3 p-4 rounded-2xl text-left"
                    style={{
                      background: isSel ? 'rgba(245,158,11,0.08)' : '#fff',
                      border: `2px solid ${isSel ? '#F59E0B' : '#e7e5e4'}`,
                      cursor: 'pointer',
                      transition: 'all 0.15s',
                    }}
                  >
                    <span style={{ fontSize: 32 }}>{b.emoji}</span>
                    <div className="flex-1">
                      <p className="font-bold text-sm" style={{ color: '#1C1917' }}>{b.label}</p>
                      <p className="text-xs" style={{ color: '#78716C' }}>{b.desc}</p>
                    </div>
                    <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{
                      border: `2px solid ${isSel ? '#F59E0B' : '#e7e5e4'}`,
                      background: isSel ? '#F59E0B' : 'transparent',
                    }}>
                      {isSel && <span style={{ color: '#fff', fontSize: 14 }}>✓</span>}
                    </div>
                  </button>
                  {/* Mikro note */}
                  {isSel && isMikro && (
                    <div className="mx-2 mt-2 px-3 py-2.5 rounded-xl flex items-start gap-2" style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid #F59E0B30' }}>
                      <span style={{ fontSize: 16 }}>⚡</span>
                      <p className="text-xs" style={{ color: '#92400e' }}>
                        <strong>Pendaftaran cepat</strong> — hanya butuh nama, foto, dan nomor HP
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="px-4 pb-2 pt-3" style={{ borderTop: '1px solid #f5f5f4', background: '#FAFAF5' }}>
          <button
            onClick={() => selected && onNavigate('merchantLocation')}
            className="w-full py-4 rounded-2xl text-base font-bold text-white"
            style={{
              background: selected ? '#F59E0B' : '#d6d3d1',
              border: 'none',
              cursor: selected ? 'pointer' : 'not-allowed',
              transition: 'background 0.2s',
            }}
          >
            Lanjutkan
          </button>
        </div>
      </div>
    </PhoneFrame>
  );
}
