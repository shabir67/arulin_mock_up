// src/screens/traveler/InsuranceScreen.jsx
import { useState } from 'react';
import { ChevronLeft, Shield, AlertTriangle, Mountain, Users } from 'lucide-react';
import PhoneFrame from '../../components/PhoneFrame';

const riskFactors = [
  { icon: Mountain, label: 'Destinasi alam terbuka', level: 'medium', color: '#F59E0B' },
  { icon: Users, label: '4 destinasi dalam 1 hari', level: 'low', color: '#16A34A' },
  { icon: AlertTriangle, label: 'Rute Kawah Putih (Cuaca)', level: 'medium', color: '#F59E0B' },
];

const plans = [
  {
    id: 'none',
    name: 'Tanpa Asuransi',
    price: 0,
    coverage: null,
    color: '#d6d3d1',
    desc: 'Tidak ada perlindungan',
    features: [],
  },
  {
    id: 'basic',
    name: 'Dasar',
    price: 8500,
    coverage: 5000000,
    color: '#0D9488',
    desc: 'Untuk wisata ringan',
    recommended: false,
    features: ['Kecelakaan Rp 5 jt', 'Evakuasi darurat', 'Klaim digital'],
  },
  {
    id: 'standard',
    name: 'Standar',
    price: 15000,
    coverage: 15000000,
    color: '#3b82f6',
    desc: 'Paling populer',
    recommended: true,
    features: ['Kecelakaan Rp 15 jt', 'Evakuasi & SAR', 'Pembatalan trip', 'Klaim digital 24 jam'],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 29000,
    coverage: 50000000,
    color: '#F59E0B',
    desc: 'Perlindungan penuh',
    recommended: false,
    features: ['Kecelakaan Rp 50 jt', 'Evakuasi helikopter', 'Pembatalan & delay', 'Kehilangan barang', 'Klaim 1 jam'],
  },
];

export default function InsuranceScreen({ onNavigate }) {
  const [selected, setSelected] = useState('standard');

  const selectedPlan = plans.find((p) => p.id === selected);

  return (
    <PhoneFrame>
      <div className="flex-1 flex flex-col overflow-hidden" style={{ background: '#FAFAF5' }}>
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={() => onNavigate('itinerary')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <ChevronLeft size={24} color="#78716C" />
          </button>
          <span className="font-bold" style={{ color: '#1C1917' }}>Asuransi Perjalanan</span>
          <div style={{ width: 24 }} />
        </div>

        <div className="screen-scroll px-4 pb-4">
          {/* AI Risk profile */}
          <div className="card p-4 mb-4" style={{ borderLeft: '4px solid #F59E0B' }}>
            <p className="font-bold text-sm mb-2" style={{ color: '#1C1917' }}>Profil Risiko Itinerary</p>
            <div className="flex flex-col gap-2">
              {riskFactors.map(({ icon: Icon, label, level, color }, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Icon size={14} color={color} />
                  <span className="text-xs flex-1" style={{ color: '#78716C' }}>{label}</span>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full"
                    style={{ background: `${color}15`, color }}>
                    {level === 'medium' ? 'Sedang' : 'Rendah'}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-xs mt-2 font-semibold" style={{ color: '#F59E0B' }}>
              🤖 AI merekomendasikan paket Standar untuk perjalanan ini
            </p>
          </div>

          {/* Plan cards */}
          <p className="font-bold mb-3" style={{ color: '#1C1917' }}>Pilih Paket</p>
          <div className="flex flex-col gap-3 mb-4">
            {plans.map((plan) => (
              <button key={plan.id} onClick={() => setSelected(plan.id)}
                className="card p-4 text-left w-full relative"
                style={{
                  border: selected === plan.id ? `2px solid ${plan.color}` : '1px solid transparent',
                  cursor: 'pointer', background: '#fff',
                }}>
                {plan.recommended && (
                  <div className="absolute -top-2 right-4 px-2.5 py-0.5 rounded-full text-xs font-bold text-white"
                    style={{ background: '#3b82f6' }}>Rekomendasi AI</div>
                )}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Shield size={18} color={plan.color} />
                    <span className="font-bold" style={{ color: '#1C1917' }}>{plan.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-black tabular" style={{ color: plan.color, fontSize: 16 }}>
                      {plan.price === 0 ? 'Gratis' : `Rp ${plan.price.toLocaleString('id-ID')}`}
                    </span>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center`}
                      style={{ borderColor: plan.color, background: selected === plan.id ? plan.color : 'transparent' }}>
                      {selected === plan.id && <div className="w-2 h-2 rounded-full bg-white" />}
                    </div>
                  </div>
                </div>
                {plan.features.length > 0 && (
                  <div className="flex flex-col gap-0.5">
                    {plan.features.map((f, i) => (
                      <p key={i} className="text-xs" style={{ color: '#78716C' }}>✓ {f}</p>
                    ))}
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Partner note */}
          <p className="text-xs text-center" style={{ color: '#a8a29e' }}>
            Diproses oleh mitra asuransi berlisensi OJK · Arulin sebagai agregator
          </p>
        </div>

        <div className="px-4 py-3" style={{ background: '#fff', borderTop: '1px solid #f5f5f4' }}>
          <button
            onClick={() => onNavigate('checkout')}
            className="w-full py-3.5 rounded-2xl text-base font-bold text-white"
            style={{ background: '#0D9488', border: 'none', cursor: 'pointer' }}
          >
            Lanjut dengan {selectedPlan?.name}
            {selectedPlan?.price > 0 ? ` (+Rp ${selectedPlan.price.toLocaleString('id-ID')})` : ''}
          </button>
        </div>
      </div>
    </PhoneFrame>
  );
}
