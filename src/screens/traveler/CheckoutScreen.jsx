// src/screens/traveler/CheckoutScreen.jsx
import { useState } from 'react';
import { ChevronLeft, Shield, ChevronRight } from 'lucide-react';
import PhoneFrame from '../../components/PhoneFrame';

const checkoutItems = [
  { name: 'Kawah Putih', qty: 1, price: 28000 },
  { name: 'Ranca Upas', qty: 1, price: 20000 },
  { name: 'Situ Patenggang', qty: 1, price: 20000 },
  { name: 'Bukit Moko', qty: 1, price: 15000 },
];
const parkingFee = 5000;
const insuranceFee = 8500;
const platformFee = 3000;

function formatRp(n) {
  return 'Rp ' + n.toLocaleString('id-ID');
}

export default function CheckoutScreen({ onNavigate }) {
  const [withInsurance, setWithInsurance] = useState(true);
  const [payStep, setPayStep] = useState('review'); // 'review' | 'qris' | 'done'
  const [useKoin, setUseKoin] = useState(false);

  const ticketTotal = checkoutItems.reduce((s, i) => s + i.price, 0);
  const koinDiscount = useKoin ? 5000 : 0;
  const total = ticketTotal + parkingFee + (withInsurance ? insuranceFee : 0) + platformFee - koinDiscount;

  if (payStep === 'done') {
    return (
      <PhoneFrame>
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center" style={{ background: '#FAFAF5' }}>
          <div className="w-20 h-20 rounded-full flex items-center justify-center mb-4" style={{ background: '#16A34A15' }}>
            <span style={{ fontSize: 40 }}>✅</span>
          </div>
          <h2 className="text-xl font-bold mb-2" style={{ color: '#1C1917' }}>Pembayaran Berhasil!</h2>
          <p className="text-sm mb-6" style={{ color: '#78716C' }}>Smart Tourism Passport kamu siap digunakan</p>
          <button
            onClick={() => onNavigate('passport')}
            className="w-full py-4 rounded-2xl text-base font-bold text-white mb-3"
            style={{ background: '#0D9488', border: 'none', cursor: 'pointer' }}
          >
            🧭 Lihat Smart Passport
          </button>
          <button
            onClick={() => onNavigate('liveItinerary')}
            className="w-full py-3 rounded-2xl text-sm font-bold"
            style={{ background: 'transparent', border: '1.5px solid #0D9488', color: '#0D9488', cursor: 'pointer' }}
          >
            Mulai Trip 🚀
          </button>
        </div>
      </PhoneFrame>
    );
  }

  if (payStep === 'qris') {
    return (
      <PhoneFrame>
        <div className="flex-1 flex flex-col overflow-hidden" style={{ background: '#FAFAF5' }}>
          <div className="flex items-center justify-between px-4 py-3">
            <button onClick={() => setPayStep('review')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              <ChevronLeft size={24} color="#78716C" />
            </button>
            <span className="font-bold" style={{ color: '#1C1917' }}>Bayar via QRIS</span>
            <div style={{ width: 24 }} />
          </div>

          <div className="flex-1 flex flex-col items-center justify-center px-6">
            <p className="text-xs font-bold mb-1" style={{ color: '#78716C', letterSpacing: 2 }}>TOTAL PEMBAYARAN</p>
            <p className="font-black tabular mb-6" style={{ fontSize: 32, color: '#1C1917' }}>{formatRp(total)}</p>

            {/* QRIS logo + QR */}
            <div className="card p-5 flex flex-col items-center mb-4 w-full">
              <div className="flex items-center gap-2 mb-3">
                <div className="px-2 py-0.5 rounded text-xs font-black" style={{ background: '#E85D30', color: '#fff' }}>QRIS</div>
                <span className="text-xs font-semibold" style={{ color: '#78716C' }}>Scan dengan aplikasi apapun</span>
              </div>
              <svg viewBox="0 0 100 100" width="180" height="180">
                <rect x="0" y="0" width="100" height="100" fill="white" />
                <rect x="5" y="5" width="30" height="30" fill="#1C1917" rx="3" />
                <rect x="9" y="9" width="22" height="22" fill="white" rx="2" />
                <rect x="13" y="13" width="14" height="14" fill="#1C1917" rx="1" />
                <rect x="65" y="5" width="30" height="30" fill="#1C1917" rx="3" />
                <rect x="69" y="9" width="22" height="22" fill="white" rx="2" />
                <rect x="73" y="13" width="14" height="14" fill="#1C1917" rx="1" />
                <rect x="5" y="65" width="30" height="30" fill="#1C1917" rx="3" />
                <rect x="9" y="69" width="22" height="22" fill="white" rx="2" />
                <rect x="13" y="73" width="14" height="14" fill="#1C1917" rx="1" />
                <circle cx="50" cy="50" r="6" fill="#E85D30" />
                {[0,1,0,1,1,0,1,0,1,1,0,0,1,0,1,1,0,1,1,0,0,1,0,1,0].map((b, i) =>
                  b ? <rect key={i} x={40 + (i % 5) * 4} y={40 + Math.floor(i / 5) * 4} width="3" height="3" fill="#1C1917" /> : null
                )}
              </svg>
              <p className="text-xs mt-2" style={{ color: '#78716C' }}>Berlaku 15 menit • TRP-20260412</p>
            </div>

            <p className="text-xs text-center" style={{ color: '#78716C' }}>MDR 0% untuk destinasi wisata publik (BI)</p>
          </div>

          <div className="px-4 py-3" style={{ background: '#fff', borderTop: '1px solid #f5f5f4' }}>
            <button
              onClick={() => setPayStep('done')}
              className="w-full py-4 rounded-2xl text-base font-bold text-white"
              style={{ background: '#16A34A', border: 'none', cursor: 'pointer' }}
            >
              Simulasi: Bayar Sekarang ✓
            </button>
          </div>
        </div>
      </PhoneFrame>
    );
  }

  // review step
  return (
    <PhoneFrame>
      <div className="flex-1 flex flex-col overflow-hidden" style={{ background: '#FAFAF5' }}>
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={() => onNavigate('itinerary')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <ChevronLeft size={24} color="#78716C" />
          </button>
          <span className="font-bold" style={{ color: '#1C1917' }}>Ringkasan Booking</span>
          <div style={{ width: 24 }} />
        </div>

        <div className="screen-scroll px-4 pb-4">
          {/* Trip summary */}
          <div className="card p-4 mb-3">
            <p className="font-bold text-sm mb-3" style={{ color: '#1C1917' }}>Weekend Bandung Selatan · 4 destinasi</p>
            {checkoutItems.map((item, i) => (
              <div key={i} className="flex justify-between text-sm mb-1.5">
                <span style={{ color: '#78716C' }}>{item.name}</span>
                <span style={{ color: '#1C1917', fontWeight: 600 }}>{formatRp(item.price)}</span>
              </div>
            ))}
            <div className="flex justify-between text-sm mb-1.5">
              <span style={{ color: '#78716C' }}>Parkir (inklusif)</span>
              <span style={{ color: '#1C1917', fontWeight: 600 }}>{formatRp(parkingFee)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span style={{ color: '#78716C' }}>Platform fee</span>
              <span style={{ color: '#1C1917', fontWeight: 600 }}>{formatRp(platformFee)}</span>
            </div>
          </div>

          {/* Insurance toggle */}
          <div className="card p-4 mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: withInsurance ? '#16A34A15' : '#f0eee9' }}>
                <Shield size={20} color={withInsurance ? '#16A34A' : '#d6d3d1'} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold" style={{ color: '#1C1917' }}>Asuransi Perjalanan Dasar</p>
                <p className="text-xs" style={{ color: '#78716C' }}>Perlindungan Rp 5.000.000 · {formatRp(insuranceFee)}</p>
              </div>
              <button
                onClick={() => setWithInsurance(!withInsurance)}
                className="w-12 h-6 rounded-full relative transition-all"
                style={{ background: withInsurance ? '#16A34A' : '#d6d3d1', border: 'none', cursor: 'pointer' }}
              >
                <div className="absolute top-1 rounded-full transition-all"
                  style={{ width: 16, height: 16, background: '#fff', left: withInsurance ? 'calc(100% - 20px)' : 4 }} />
              </button>
            </div>
          </div>

          {/* Koin discount */}
          <div className="card p-4 mb-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold" style={{ color: '#1C1917' }}>Pakai Koin</p>
                <p className="text-xs" style={{ color: '#78716C' }}>500 🪙 = Rp 5.000 diskon</p>
              </div>
              <button
                onClick={() => setUseKoin(!useKoin)}
                className="w-12 h-6 rounded-full relative"
                style={{ background: useKoin ? '#F59E0B' : '#d6d3d1', border: 'none', cursor: 'pointer' }}
              >
                <div className="absolute top-1 rounded-full"
                  style={{ width: 16, height: 16, background: '#fff', left: useKoin ? 'calc(100% - 20px)' : 4 }} />
              </button>
            </div>
          </div>

          {/* Total */}
          <div className="card p-4 mb-2">
            {useKoin && (
              <div className="flex justify-between text-sm mb-1.5">
                <span style={{ color: '#F59E0B' }}>Diskon Koin</span>
                <span style={{ color: '#F59E0B', fontWeight: 700 }}>- {formatRp(koinDiscount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="font-bold" style={{ color: '#1C1917' }}>Total</span>
              <span className="font-black tabular" style={{ color: '#0D9488', fontSize: 18 }}>{formatRp(total)}</span>
            </div>
          </div>
        </div>

        <div className="px-4 py-3" style={{ background: '#fff', borderTop: '1px solid #f5f5f4' }}>
          <button
            onClick={() => setPayStep('qris')}
            className="w-full py-4 rounded-2xl text-base font-bold text-white"
            style={{ background: '#0D9488', border: 'none', cursor: 'pointer' }}
          >
            Bayar via QRIS {formatRp(total)}
          </button>
        </div>
      </div>
    </PhoneFrame>
  );
}
