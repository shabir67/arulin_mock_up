# Arulin Mockup — Implementation Plan

> **For agentic workers:** Use `superpowers:subagent-driven-development` or `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bring the hi-fi mockup in full alignment with the 2nd Submission Proposal — closing the gap between what's visually demonstrated and every key claim in the document.

**Architecture:** React + Vite + Tailwind. All screens are stateful mockup-only (no real backend). Navigation is prop-drilled via `onNavigate`. New screens follow the existing `PhoneFrame` / `BottomNav` pattern; desktop views use the `admin-frame` class. Data lives in per-file constant arrays — no global state needed.

**Tech Stack:** React 19, Tailwind CSS 3, Lucide-React, Vite 5

---

## Gap Summary (Proposal vs Current Mockup)

| Status | Feature |
|--------|---------|
| ✅ Built | Splash, Register, ProfileSetup, SwipeTutorial, SwipeDeck (BFQ) |
| ✅ Built | Home, Itinerary, LiveItinerary, Tickets, Rewards, Redemption, Profile |
| ✅ Built | MerchantDashboard, MerchantRegister, MerchantLocation |
| ✅ Built | AdminDashboard (heatmap + KPIs), AdminPoints |
| ❌ Missing | **Smart Tourism Passport screen** (unified QR multi-destination ticket) |
| ❌ Missing | **Checkout / QRIS payment flow** (ItineraryScreen skips straight to Live) |
| ❌ Missing | **Insurance selection screen** (embedded travel insurance is a core differentiator) |
| ❌ Missing | **Open Trip discovery + detail screen** (Phase 1 core: verified open-trip operators) |
| ❌ Missing | **Local Guide Dashboard** (Phase 1: guide as ticket aggregator, package creator) |
| ❌ Missing | **QR Scan screen** (merchant side: scanning tourist's Smart Passport at entry gate) |
| ❌ Missing | **Overtourism / Crowd Alert** (adaptive destination swap when capacity breached) |
| ❌ Missing | **Notifications screen** (bell icon exists on Home + Admin but leads nowhere) |
| 🔧 Needs update | HomeScreen — add Open Trip widget + Insurance promo banner |
| 🔧 Needs update | ItineraryScreen — add Insurance upsell card + "Book & Pay" CTA before Live |
| 🔧 Needs update | LiveItineraryScreen — show Smart Passport QR + overtourism crowd badge |
| 🔧 Needs update | TicketScreen — add ticket detail sheet + "Add to Passport" flow |
| 🔧 Needs update | AdminDashboard — add time-series chart + PAD revenue row + CSV export button |
| 🔧 Needs update | App.jsx nav groups — wire new screens into tab navigation |

---

## Task 1: Smart Tourism Passport Screen

**Proposal reference:** "sistem menerbitkan satu QR Code sebagai Smart Tourism Passport yang berfungsi ganda: tiket masuk multi-destinasi sekaligus gateway untuk klaim layanan mitra dan diskon UMKM"

**Files:**
- Create: `src/screens/traveler/PassportScreen.jsx`
- Modify: `src/App.jsx` (add `passport` to SCREENS map + nav group)

- [ ] **Step 1: Create PassportScreen.jsx**

```jsx
// src/screens/traveler/PassportScreen.jsx
import { useState } from 'react';
import { ChevronLeft, Share2, Download, Shield } from 'lucide-react';
import PhoneFrame from '../../components/PhoneFrame';

const passportTrip = {
  id: 'TRP-20260412',
  name: 'Weekend Bandung Selatan',
  date: 'Sabtu, 12 Apr 2026',
  stops: [
    { name: 'Kawah Putih', time: '08:00', ticket: 'Rp 28.000', status: 'used' },
    { name: 'Ranca Upas', time: '10:30', ticket: 'Rp 20.000', status: 'used' },
    { name: 'Situ Patenggang', time: '13:00', ticket: 'Rp 20.000', status: 'active' },
    { name: 'Bukit Moko', time: '15:30', ticket: 'Rp 15.000', status: 'pending' },
  ],
  totalPaid: 'Rp 105.000',
  insurance: { plan: 'Dasar', coverage: 'Rp 5.000.000', premium: 'Rp 8.500' },
  koinEarned: 150,
};

// QR code SVG component
function QRCode({ size = 160 }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size}>
      <rect x="0" y="0" width="100" height="100" fill="white" />
      {/* Corner squares */}
      <rect x="5" y="5" width="30" height="30" fill="#0D9488" rx="3" />
      <rect x="9" y="9" width="22" height="22" fill="white" rx="2" />
      <rect x="13" y="13" width="14" height="14" fill="#0D9488" rx="1" />
      <rect x="65" y="5" width="30" height="30" fill="#0D9488" rx="3" />
      <rect x="69" y="9" width="22" height="22" fill="white" rx="2" />
      <rect x="73" y="13" width="14" height="14" fill="#0D9488" rx="1" />
      <rect x="5" y="65" width="30" height="30" fill="#0D9488" rx="3" />
      <rect x="9" y="69" width="22" height="22" fill="white" rx="2" />
      <rect x="13" y="73" width="14" height="14" fill="#0D9488" rx="1" />
      {/* Arulin compass center */}
      <circle cx="50" cy="50" r="8" fill="#0D9488" opacity="0.15" />
      <circle cx="50" cy="50" r="4" fill="#0D9488" />
      {/* Data dots */}
      {[0,1,0,1,1,0,1,0,1,1,0,0,1,0,1,1,0,1,1,0,0,1,0,1,0].map((b, i) =>
        b ? <rect key={i} x={40 + (i % 5) * 5} y={40 + Math.floor(i / 5) * 5} width="4" height="4" fill="#1C1917" rx="0.5" /> : null
      )}
    </svg>
  );
}

export default function PassportScreen({ onNavigate }) {
  const [activeStop, setActiveStop] = useState(2); // index of current active stop

  const statusColor = { used: '#16A34A', active: '#0D9488', pending: '#d6d3d1' };
  const statusLabel = { used: 'Sudah masuk ✓', active: 'Sekarang →', pending: 'Menunggu' };

  return (
    <PhoneFrame>
      <div className="flex-1 flex flex-col overflow-hidden" style={{ background: '#FAFAF5' }}>
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={() => onNavigate('itinerary')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <ChevronLeft size={24} color="#78716C" />
          </button>
          <span className="font-bold" style={{ color: '#1C1917' }}>Smart Tourism Passport</span>
          <Share2 size={20} color="#78716C" strokeWidth={1.75} style={{ cursor: 'pointer' }} />
        </div>

        <div className="screen-scroll px-4 pb-4">
          {/* Passport card */}
          <div className="rounded-3xl overflow-hidden mb-4" style={{
            background: 'linear-gradient(135deg, #0a1f0f 0%, #0D9488 60%, #0891b2 100%)',
            boxShadow: '0 8px 32px rgba(13,148,136,0.35)',
          }}>
            {/* Header strip */}
            <div className="px-5 pt-5 pb-3 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold" style={{ color: 'rgba(255,255,255,0.6)', letterSpacing: 2 }}>ARULIN PASSPORT</p>
                <p className="text-base font-bold text-white mt-0.5">{passportTrip.name}</p>
                <p className="text-xs" style={{ color: 'rgba(255,255,255,0.6)' }}>{passportTrip.date}</p>
              </div>
              <div className="text-3xl">🧭</div>
            </div>

            {/* QR area */}
            <div className="mx-5 mb-4 rounded-2xl p-4 flex flex-col items-center" style={{ background: 'rgba(255,255,255,0.95)' }}>
              <QRCode size={150} />
              <p className="text-xs mt-2 font-bold" style={{ color: '#0D9488', letterSpacing: 1 }}>
                {passportTrip.id}
              </p>
              <p className="text-xs mt-0.5" style={{ color: '#78716C' }}>
                Tunjukkan QR ini di setiap gerbang masuk
              </p>
            </div>

            {/* Stop pills */}
            <div className="flex gap-2 px-5 pb-5 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
              {passportTrip.stops.map((s, i) => (
                <button key={i} onClick={() => setActiveStop(i)}
                  className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-bold"
                  style={{
                    background: activeStop === i ? '#fff' : 'rgba(255,255,255,0.15)',
                    color: activeStop === i ? statusColor[s.status] : 'rgba(255,255,255,0.7)',
                    border: 'none', cursor: 'pointer',
                  }}>
                  {i + 1}. {s.name}
                </button>
              ))}
            </div>
          </div>

          {/* Active stop detail */}
          <div className="card p-4 mb-4">
            <div className="flex items-center justify-between mb-3">
              <p className="font-bold" style={{ color: '#1C1917' }}>{passportTrip.stops[activeStop].name}</p>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                style={{ background: `${statusColor[passportTrip.stops[activeStop].status]}15`, color: statusColor[passportTrip.stops[activeStop].status] }}>
                {statusLabel[passportTrip.stops[activeStop].status]}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span style={{ color: '#78716C' }}>Jam masuk</span>
              <span className="font-semibold" style={{ color: '#1C1917' }}>{passportTrip.stops[activeStop].time}</span>
            </div>
            <div className="flex justify-between text-sm mt-1">
              <span style={{ color: '#78716C' }}>Tiket</span>
              <span className="font-semibold" style={{ color: '#1C1917' }}>{passportTrip.stops[activeStop].ticket}</span>
            </div>
          </div>

          {/* Insurance badge */}
          <div className="card p-3 mb-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#16A34A15' }}>
              <Shield size={20} color="#16A34A" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold" style={{ color: '#1C1917' }}>Asuransi {passportTrip.insurance.plan} Aktif</p>
              <p className="text-xs" style={{ color: '#78716C' }}>Perlindungan hingga {passportTrip.insurance.coverage}</p>
            </div>
            <span className="text-xs font-bold" style={{ color: '#16A34A' }}>✓</span>
          </div>

          {/* Summary */}
          <div className="card p-4">
            <p className="font-bold text-sm mb-3" style={{ color: '#1C1917' }}>Ringkasan Perjalanan</p>
            <div className="flex justify-between text-sm mb-1.5">
              <span style={{ color: '#78716C' }}>Total tiket</span>
              <span className="font-semibold" style={{ color: '#1C1917' }}>{passportTrip.totalPaid}</span>
            </div>
            <div className="flex justify-between text-sm mb-1.5">
              <span style={{ color: '#78716C' }}>Premi asuransi</span>
              <span className="font-semibold" style={{ color: '#1C1917' }}>{passportTrip.insurance.premium}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span style={{ color: '#78716C' }}>Koin diraih</span>
              <span className="font-semibold" style={{ color: '#F59E0B' }}>+{passportTrip.koinEarned} 🪙</span>
            </div>
          </div>
        </div>

        {/* Download button */}
        <div className="px-4 py-3" style={{ background: '#fff', borderTop: '1px solid #f5f5f4' }}>
          <button
            className="w-full py-3.5 rounded-2xl text-base font-bold text-white flex items-center justify-center gap-2"
            style={{ background: '#0D9488', border: 'none', cursor: 'pointer' }}
          >
            <Download size={18} /> Simpan Passport
          </button>
        </div>
      </div>
    </PhoneFrame>
  );
}
```

- [ ] **Step 2: Register PassportScreen in App.jsx**

In `src/App.jsx`, add to the `SCREENS` map:
```js
passport: lazy(() => import('./screens/traveler/PassportScreen')),
```
And add `{ id: 'passport', label: 'Passport' }` under the Traveler nav group.

- [ ] **Step 3: Wire PassportScreen from TicketScreen and LiveItineraryScreen**

In `src/screens/traveler/LiveItineraryScreen.jsx`, add a "Lihat Passport" button to the check-in bottom sheet:
```jsx
<button
  onClick={() => { setShowSheet(false); onNavigate('passport'); }}
  className="w-full py-3 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2"
  style={{ background: '#f5f5f4', border: 'none', cursor: 'pointer', color: '#0D9488' }}
>
  🧭 Lihat Smart Passport
</button>
```

---

## Task 2: Checkout / QRIS Payment Screen

**Proposal reference:** "Fase 1: local guide melakukan negosiasi dan pembelian tiket... setelah pembayaran tunggal, sistem menerbitkan satu QR Code"

**Files:**
- Create: `src/screens/traveler/CheckoutScreen.jsx`
- Modify: `src/App.jsx` (add `checkout` to SCREENS)
- Modify: `src/screens/traveler/ItineraryScreen.jsx` (change "Mulai Trip" button to "Booking & Bayar")

- [ ] **Step 1: Create CheckoutScreen.jsx**

```jsx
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
```

- [ ] **Step 2: Add `checkout` to App.jsx SCREENS + nav group**

- [ ] **Step 3: Update ItineraryScreen "Mulai Trip" button to go to checkout**

In `src/screens/traveler/ItineraryScreen.jsx`, change:
```jsx
onClick={() => onNavigate('liveItinerary')}
```
to:
```jsx
onClick={() => onNavigate('checkout')}
```
And change button label from `Mulai Trip 🚀` to `Booking & Bayar 💳`.

---

## Task 3: Insurance Selection Screen

**Proposal reference:** "setiap pemesanan akan dilakukan profil risiko itinerary diteruskan ke mitra asuransi untuk menghitung fee & plafon, menghasilkan paket asuransi yang sesuai per perjalanan"

**Files:**
- Create: `src/screens/traveler/InsuranceScreen.jsx`
- Modify: `src/App.jsx` (add `insurance`)
- Modify: `src/screens/traveler/ItineraryScreen.jsx` (add insurance upsell card)

- [ ] **Step 1: Create InsuranceScreen.jsx**

```jsx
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
```

- [ ] **Step 2: Add `insurance` to App.jsx SCREENS + nav group**

- [ ] **Step 3: Add insurance upsell card to ItineraryScreen**

In `src/screens/traveler/ItineraryScreen.jsx`, add below the hotel suggestion block (after `i === 1` block) and before the summary footer:

```jsx
{/* Insurance upsell */}
<div className="card p-3 mb-3 flex items-center gap-3"
  style={{ border: '1.5px solid #16A34A', background: 'rgba(22,163,74,0.03)' }}>
  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
    style={{ background: '#16A34A15' }}>
    <Shield size={20} color="#16A34A" />
  </div>
  <div className="flex-1 min-w-0">
    <p className="text-sm font-bold" style={{ color: '#1C1917' }}>Lindungi perjalananmu</p>
    <p className="text-xs" style={{ color: '#78716C' }}>Mulai Rp 8.500 · AI profil risiko aktif</p>
  </div>
  <button onClick={() => onNavigate('insurance')}
    className="px-3 py-1.5 rounded-xl text-xs font-bold text-white flex-shrink-0"
    style={{ background: '#16A34A', border: 'none', cursor: 'pointer' }}>
    Pilih
  </button>
</div>
```

Also update the "Booking & Bayar" button flow: `onClick={() => onNavigate('insurance')}` (insurance → checkout → liveItinerary).

---

## Task 4: Open Trip Discovery + Detail Screens

**Proposal reference:** "Social Coordination Layer untuk open trip dan pemandu lokal terverifikasi... verifikasi identitas (KTP/NIK) mitra, sistem rating-review, dan pembayaran escrow dalam aplikasi"

**Files:**
- Create: `src/screens/traveler/OpenTripScreen.jsx`
- Create: `src/screens/traveler/OpenTripDetailScreen.jsx`
- Modify: `src/App.jsx` (add `openTrip`, `openTripDetail`)
- Modify: `src/screens/traveler/HomeScreen.jsx` (add Open Trip widget)

- [ ] **Step 1: Create OpenTripScreen.jsx**

```jsx
// src/screens/traveler/OpenTripScreen.jsx
import { useState } from 'react';
import { ChevronLeft, Search, Shield, Star, Users, Calendar } from 'lucide-react';
import PhoneFrame from '../../components/PhoneFrame';
import BottomNav from '../../components/BottomNav';

const openTrips = [
  {
    id: 1,
    title: 'Kawah Putih + Ranca Upas',
    guide: 'Asep Hidayat',
    guideTier: 'Pemandu Terverifikasi',
    guideRating: 4.9,
    reviews: 128,
    date: 'Sabtu, 12 Apr',
    slots: 8, filled: 5,
    price: 150000,
    includes: ['Tiket masuk', 'Transportasi', 'Guide lokal'],
    gradient: 'linear-gradient(135deg,#0D9488,#0891b2)',
    verified: true,
    escrow: true,
  },
  {
    id: 2,
    title: 'Sunrise Bukit Bintang Garut',
    guide: 'Rizki Maulana',
    guideTier: 'Pemandu Baru',
    guideRating: 4.7,
    reviews: 34,
    date: 'Minggu, 13 Apr',
    slots: 12, filled: 9,
    price: 95000,
    includes: ['Tiket masuk', 'Snack'],
    gradient: 'linear-gradient(135deg,#F59E0B,#ef4444)',
    verified: true,
    escrow: true,
  },
  {
    id: 3,
    title: 'Tea Walk Ciwidey',
    guide: 'Siti Nuraini',
    guideTier: 'Pemandu Senior',
    guideRating: 5.0,
    reviews: 312,
    date: 'Sabtu, 12 Apr',
    slots: 6, filled: 2,
    price: 175000,
    includes: ['Tiket masuk', 'Makan siang', 'Transportasi', 'Asuransi'],
    gradient: 'linear-gradient(135deg,#16A34A,#0D9488)',
    verified: true,
    escrow: true,
  },
];

export default function OpenTripScreen({ onNavigate }) {
  const [tab, setTab] = useState('explore');
  const [search, setSearch] = useState('');

  const filtered = openTrips.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase()) || t.guide.toLowerCase().includes(search.toLowerCase())
  );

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
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={() => onNavigate('home')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <ChevronLeft size={24} color="#78716C" />
          </button>
          <span className="font-bold" style={{ color: '#1C1917' }}>Open Trip Terverifikasi</span>
          <div style={{ width: 24 }} />
        </div>

        {/* Search */}
        <div className="px-4 mb-3">
          <div className="flex items-center gap-3 px-4 py-3 rounded-2xl" style={{ background: '#fff', border: '1.5px solid #e7e5e4' }}>
            <Search size={18} color="#78716C" />
            <input
              style={{ flex: 1, border: 'none', outline: 'none', fontSize: 14, fontFamily: 'Plus Jakarta Sans', background: 'transparent', color: '#1C1917' }}
              placeholder="Cari trip atau pemandu..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Trust badge */}
        <div className="mx-4 mb-3 px-4 py-2.5 rounded-2xl flex items-center gap-2"
          style={{ background: 'rgba(13,148,136,0.06)', border: '1px solid rgba(13,148,136,0.2)' }}>
          <Shield size={14} color="#0D9488" />
          <p className="text-xs font-semibold" style={{ color: '#0D9488' }}>
            Semua pemandu telah diverifikasi KTP/NIK · Pembayaran escrow
          </p>
        </div>

        <div className="screen-scroll px-4 pb-4">
          <div className="flex flex-col gap-3">
            {filtered.map((trip) => (
              <button key={trip.id} onClick={() => onNavigate('openTripDetail')}
                className="card overflow-hidden text-left w-full"
                style={{ border: 'none', cursor: 'pointer', padding: 0 }}>
                {/* Cover */}
                <div className="relative" style={{ height: 110, background: trip.gradient }}>
                  {trip.verified && (
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1 px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(13,148,136,0.85)' }}>
                      <Shield size={10} color="#fff" />
                      <span className="text-xs font-bold text-white">Terverifikasi</span>
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 p-3"
                    style={{ background: 'linear-gradient(0deg,rgba(0,0,0,0.6) 0%,transparent 100%)' }}>
                    <p className="font-bold text-white text-sm">{trip.title}</p>
                  </div>
                </div>

                {/* Body */}
                <div className="p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="text-xs font-bold" style={{ color: '#1C1917' }}>{trip.guide}</p>
                      <p className="text-xs" style={{ color: '#78716C' }}>{trip.guideTier}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star size={11} fill="#F59E0B" color="#F59E0B" />
                      <span className="text-xs font-bold" style={{ color: '#1C1917' }}>{trip.guideRating}</span>
                      <span className="text-xs" style={{ color: '#78716C' }}>({trip.reviews})</span>
                    </div>
                  </div>

                  <div className="flex gap-3 text-xs mb-2">
                    <div className="flex items-center gap-1">
                      <Calendar size={11} color="#78716C" />
                      <span style={{ color: '#78716C' }}>{trip.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users size={11} color="#78716C" />
                      <span style={{ color: '#78716C' }}>{trip.filled}/{trip.slots} peserta</span>
                    </div>
                  </div>

                  <div className="w-full h-1.5 rounded-full mb-2" style={{ background: '#f0eee9' }}>
                    <div className="h-1.5 rounded-full" style={{ width: `${(trip.filled / trip.slots) * 100}%`, background: trip.filled / trip.slots > 0.8 ? '#E85D30' : '#0D9488' }} />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 flex-wrap">
                      {trip.includes.slice(0, 2).map((inc, i) => (
                        <span key={i} className="text-xs px-1.5 py-0.5 rounded-full"
                          style={{ background: 'rgba(13,148,136,0.1)', color: '#0D9488', fontWeight: 600 }}>
                          {inc}
                        </span>
                      ))}
                      {trip.includes.length > 2 && (
                        <span className="text-xs px-1.5 py-0.5 rounded-full"
                          style={{ background: '#f0eee9', color: '#78716C', fontWeight: 600 }}>
                          +{trip.includes.length - 2}
                        </span>
                      )}
                    </div>
                    <span className="font-black tabular text-sm" style={{ color: '#0D9488' }}>
                      Rp {trip.price.toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <BottomNav active={tab} onNavigate={handleNav} />
      </div>
    </PhoneFrame>
  );
}
```

- [ ] **Step 2: Create OpenTripDetailScreen.jsx**

```jsx
// src/screens/traveler/OpenTripDetailScreen.jsx
import { useState } from 'react';
import { ChevronLeft, Shield, Star, Users, Lock, MapPin } from 'lucide-react';
import PhoneFrame from '../../components/PhoneFrame';

const trip = {
  title: 'Kawah Putih + Ranca Upas',
  guide: 'Asep Hidayat',
  guideTier: 'Pemandu Terverifikasi',
  guideRating: 4.9,
  reviews: 128,
  date: 'Sabtu, 12 Apr 2026',
  meetPoint: 'Alun-alun Soreang, 06:30',
  slots: 8, filled: 5,
  price: 150000,
  gradient: 'linear-gradient(135deg,#0D9488,#0891b2)',
  includes: ['Tiket masuk Kawah Putih (Rp 28.000)', 'Tiket masuk Ranca Upas (Rp 20.000)', 'Transportasi angkot PP', 'Guide lokal berpengalaman'],
  itinerary: ['06:30 Kumpul di Alun-alun Soreang', '07:30 Tiba Kawah Putih', '10:30 Perjalanan ke Ranca Upas', '11:00 Tiba Ranca Upas + makan siang', '14:00 Kembali ke Soreang'],
  reviews_list: [
    { name: 'Budi S.', rating: 5, comment: 'Asep sangat profesional dan ramah, sangat recommended!', date: '15 Mar' },
    { name: 'Maya R.', rating: 5, comment: 'Harga transparan, tidak ada biaya tambahan tersembunyi.', date: '8 Mar' },
  ],
};

export default function OpenTripDetailScreen({ onNavigate }) {
  const [joined, setJoined] = useState(false);
  const spotsLeft = trip.slots - trip.filled;

  return (
    <PhoneFrame>
      <div className="flex-1 flex flex-col overflow-hidden" style={{ background: '#FAFAF5' }}>
        {/* Hero */}
        <div className="relative" style={{ height: 180, flexShrink: 0, background: trip.gradient }}>
          <button onClick={() => onNavigate('openTrip')}
            style={{ position: 'absolute', top: 12, left: 16, background: 'rgba(0,0,0,0.3)', border: 'none', borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <ChevronLeft size={20} color="#fff" />
          </button>
          <div className="absolute bottom-0 left-0 right-0 p-4" style={{ background: 'linear-gradient(0deg,rgba(0,0,0,0.65) 0%,transparent 100%)' }}>
            <p className="text-xl font-bold text-white">{trip.title}</p>
            <div className="flex items-center gap-2 mt-1">
              <Shield size={12} color="#4ade80" />
              <span className="text-xs font-semibold" style={{ color: '#4ade80' }}>Terverifikasi · Pembayaran Escrow</span>
            </div>
          </div>
        </div>

        <div className="screen-scroll px-4 pb-4">
          {/* Guide card */}
          <div className="card p-3 mb-3 flex items-center gap-3 mt-3">
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold"
              style={{ background: 'linear-gradient(135deg,#0D9488,#F59E0B)' }}>
              A
            </div>
            <div className="flex-1">
              <p className="font-bold" style={{ color: '#1C1917' }}>{trip.guide}</p>
              <p className="text-xs" style={{ color: '#78716C' }}>{trip.guideTier}</p>
              <div className="flex items-center gap-1 mt-0.5">
                <Star size={11} fill="#F59E0B" color="#F59E0B" />
                <span className="text-xs font-bold" style={{ color: '#1C1917' }}>{trip.guideRating}</span>
                <span className="text-xs" style={{ color: '#78716C' }}>· {trip.reviews} ulasan</span>
              </div>
            </div>
            <div className="px-2.5 py-1 rounded-full" style={{ background: '#0D948815' }}>
              <span className="text-xs font-bold" style={{ color: '#0D9488' }}>KTP ✓</span>
            </div>
          </div>

          {/* Info row */}
          <div className="flex gap-2 mb-3">
            {[
              { icon: '📅', label: trip.date },
              { icon: '📍', label: trip.meetPoint },
            ].map(({ icon, label }, i) => (
              <div key={i} className="flex-1 card p-2.5 flex items-center gap-2">
                <span style={{ fontSize: 16 }}>{icon}</span>
                <p className="text-xs font-semibold" style={{ color: '#1C1917' }}>{label}</p>
              </div>
            ))}
          </div>

          {/* Slots */}
          <div className="card p-3 mb-3">
            <div className="flex justify-between text-xs mb-1.5">
              <span style={{ color: '#78716C' }}>Sisa slot</span>
              <span style={{ color: spotsLeft <= 2 ? '#E85D30' : '#0D9488', fontWeight: 700 }}>{spotsLeft} dari {trip.slots}</span>
            </div>
            <div className="w-full h-2 rounded-full" style={{ background: '#f0eee9' }}>
              <div className="h-2 rounded-full" style={{ width: `${(trip.filled / trip.slots) * 100}%`, background: spotsLeft <= 2 ? '#E85D30' : '#0D9488' }} />
            </div>
          </div>

          {/* Includes */}
          <p className="font-bold mb-2" style={{ color: '#1C1917' }}>Sudah Termasuk</p>
          <div className="card p-3 mb-3">
            {trip.includes.map((inc, i) => (
              <p key={i} className="text-sm mb-1" style={{ color: '#78716C' }}>✓ {inc}</p>
            ))}
          </div>

          {/* Itinerary */}
          <p className="font-bold mb-2" style={{ color: '#1C1917' }}>Jadwal Trip</p>
          <div className="card p-3 mb-3">
            {trip.itinerary.map((item, i) => (
              <p key={i} className="text-sm mb-1" style={{ color: '#78716C' }}>• {item}</p>
            ))}
          </div>

          {/* Escrow note */}
          <div className="rounded-2xl p-3 mb-3 flex items-start gap-2"
            style={{ background: 'rgba(13,148,136,0.06)', border: '1px solid rgba(13,148,136,0.15)' }}>
            <Lock size={14} color="#0D9488" style={{ flexShrink: 0, marginTop: 2 }} />
            <p className="text-xs" style={{ color: '#78716C' }}>
              Pembayaranmu ditahan secara <strong style={{ color: '#0D9488' }}>escrow</strong> hingga trip selesai. Dana baru diteruskan ke pemandu setelah kamu konfirmasi keberangkatan.
            </p>
          </div>

          {/* Reviews */}
          <p className="font-bold mb-2" style={{ color: '#1C1917' }}>Ulasan</p>
          {trip.reviews_list.map((r, i) => (
            <div key={i} className="card p-3 mb-2">
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm" style={{ color: '#1C1917' }}>{r.name}</span>
                <div className="flex items-center gap-0.5">
                  {[...Array(r.rating)].map((_, j) => <Star key={j} size={10} fill="#F59E0B" color="#F59E0B" />)}
                  <span className="text-xs ml-1" style={{ color: '#78716C' }}>{r.date}</span>
                </div>
              </div>
              <p className="text-xs" style={{ color: '#78716C' }}>{r.comment}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="px-4 py-3" style={{ background: '#fff', borderTop: '1px solid #f5f5f4' }}>
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-xs" style={{ color: '#78716C' }}>Harga per orang</p>
              <p className="font-black tabular" style={{ color: '#0D9488', fontSize: 20 }}>
                Rp {trip.price.toLocaleString('id-ID')}
              </p>
            </div>
          </div>
          <button
            onClick={() => { setJoined(true); onNavigate('checkout'); }}
            className="w-full py-3.5 rounded-2xl text-base font-bold text-white"
            style={{ background: spotsLeft === 0 ? '#d6d3d1' : '#0D9488', border: 'none', cursor: spotsLeft === 0 ? 'default' : 'pointer' }}
            disabled={spotsLeft === 0}
          >
            {spotsLeft === 0 ? 'Penuh' : `Gabung Trip · Rp ${trip.price.toLocaleString('id-ID')}`}
          </button>
        </div>
      </div>
    </PhoneFrame>
  );
}
```

- [ ] **Step 3: Add `openTrip` + `openTripDetail` to App.jsx SCREENS**

- [ ] **Step 4: Add Open Trip widget to HomeScreen**

In `src/screens/traveler/HomeScreen.jsx`, add after the "Lanjutkan Perjalananmu" section and before "Trending di Jabar":

```jsx
{/* Open Trip section */}
<div className="flex items-center justify-between mb-3">
  <h3 className="font-bold" style={{ color: '#1C1917' }}>Open Trip Terdekat 🧑‍🤝‍🧑</h3>
  <button onClick={() => onNavigate('openTrip')}
    style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#0D9488', fontSize: 13, fontWeight: 600 }}>
    Lihat semua <ChevronRight size={14} />
  </button>
</div>
<div className="card p-3 mb-5 flex items-center gap-3" onClick={() => onNavigate('openTrip')} style={{ cursor: 'pointer' }}>
  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#0D9488,#0891b2)' }}>
    <span style={{ fontSize: 24 }}>🧑‍🤝‍🧑</span>
  </div>
  <div className="flex-1">
    <p className="text-sm font-bold" style={{ color: '#1C1917' }}>Kawah Putih + Ranca Upas</p>
    <p className="text-xs" style={{ color: '#78716C' }}>Asep Hidayat · ⭐ 4.9 · Sabtu 12 Apr</p>
  </div>
  <div>
    <p className="text-xs font-bold" style={{ color: '#0D9488' }}>3 slot</p>
    <p className="text-xs" style={{ color: '#78716C' }}>tersisa</p>
  </div>
</div>
```

Also add `Shield` to the import from lucide-react in HomeScreen.

---

## Task 5: Local Guide Dashboard

**Proposal reference:** "Fase 1: Local Guide sebagai agregator tiket — create package → beli tiket... pemandu lokal sebagai agregator tiket pada fase awal"

**Files:**
- Create: `src/screens/guide/GuideDashboardScreen.jsx`
- Create: `src/screens/guide/GuideCreateTripScreen.jsx`
- Modify: `src/App.jsx` (add `guideDashboard`, `guideCreateTrip` under new "Local Guide" nav group)

- [ ] **Step 1: Create GuideDashboardScreen.jsx**

```jsx
// src/screens/guide/GuideDashboardScreen.jsx
import { useState } from 'react';
import { Bell, Plus, ChevronRight, Users, Star, TrendingUp } from 'lucide-react';
import PhoneFrame from '../../components/PhoneFrame';

const activeTrips = [
  { id: 1, title: 'Kawah Putih + Ranca Upas', date: 'Sabtu, 12 Apr', slots: 8, filled: 5, status: 'open', earnings: 750000 },
  { id: 2, title: 'Tea Walk Ciwidey', date: 'Minggu, 13 Apr', slots: 6, filled: 6, status: 'full', earnings: 1050000 },
];

const stats = [
  { icon: '🧑‍🤝‍🧑', label: 'Trip selesai', value: '47', color: '#0D9488' },
  { icon: '⭐', label: 'Rating rata-rata', value: '4.9', color: '#F59E0B' },
  { icon: '💰', label: 'Komisi bulan ini', value: 'Rp 2,4jt', color: '#16A34A' },
];

export default function GuideDashboardScreen({ onNavigate }) {
  const [tab, setTab] = useState('trips');

  return (
    <PhoneFrame>
      <div className="flex-1 flex flex-col overflow-hidden" style={{ background: '#FAFAF5' }}>
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3" style={{ background: '#0D9488' }}>
          <div>
            <p className="text-xs" style={{ color: 'rgba(255,255,255,0.7)' }}>Selamat pagi,</p>
            <p className="font-bold text-white">Asep Hidayat 🧭</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Bell size={22} color="#fff" />
              <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full" style={{ background: '#F59E0B' }} />
            </div>
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
              style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}>A</div>
          </div>
        </div>

        {/* KYC verified strip */}
        <div className="px-4 py-2 flex items-center gap-2" style={{ background: '#16A34A15' }}>
          <span style={{ fontSize: 14 }}>✅</span>
          <p className="text-xs font-semibold" style={{ color: '#16A34A' }}>Identitas KTP terverifikasi · Akun aktif</p>
        </div>

        <div className="screen-scroll px-4 pb-4">
          {/* Stats */}
          <div className="flex gap-2.5 mt-4 mb-4">
            {stats.map(({ icon, label, value, color }) => (
              <div key={label} className="flex-1 card p-3 flex flex-col items-center">
                <span style={{ fontSize: 18 }}>{icon}</span>
                <p className="font-bold tabular mt-1" style={{ color, fontSize: 14 }}>{value}</p>
                <p style={{ fontSize: 9, color: '#78716C', textAlign: 'center' }}>{label}</p>
              </div>
            ))}
          </div>

          {/* Create trip CTA */}
          <button
            onClick={() => onNavigate('guideCreateTrip')}
            className="w-full py-3.5 rounded-2xl text-base font-bold text-white flex items-center justify-center gap-2 mb-4"
            style={{ background: '#0D9488', border: 'none', cursor: 'pointer' }}>
            <Plus size={18} /> Buat Trip Baru
          </button>

          {/* Active trips */}
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold" style={{ color: '#1C1917' }}>Trip Aktifmu</p>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#0D9488', fontSize: 12, fontWeight: 600 }}>
              Arsip →
            </button>
          </div>

          <div className="flex flex-col gap-3 mb-4">
            {activeTrips.map((trip) => (
              <div key={trip.id} className="card p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-bold text-sm" style={{ color: '#1C1917' }}>{trip.title}</p>
                    <p className="text-xs mt-0.5" style={{ color: '#78716C' }}>{trip.date}</p>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                    style={{ background: trip.status === 'full' ? '#E85D3015' : '#0D948815', color: trip.status === 'full' ? '#E85D30' : '#0D9488' }}>
                    {trip.status === 'full' ? 'Penuh' : 'Open'}
                  </span>
                </div>

                <div className="w-full h-1.5 rounded-full mb-2" style={{ background: '#f0eee9' }}>
                  <div className="h-1.5 rounded-full" style={{ width: `${(trip.filled / trip.slots) * 100}%`, background: trip.status === 'full' ? '#E85D30' : '#0D9488' }} />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Users size={12} color="#78716C" />
                    <span className="text-xs" style={{ color: '#78716C' }}>{trip.filled}/{trip.slots} peserta</span>
                  </div>
                  <span className="text-xs font-bold" style={{ color: '#16A34A' }}>+Rp {(trip.earnings).toLocaleString('id-ID')}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Tiket agregasi strip */}
          <div className="card p-4" style={{ borderLeft: '4px solid #F59E0B' }}>
            <p className="font-bold text-sm mb-1" style={{ color: '#1C1917' }}>Beli Tiket Destinasi</p>
            <p className="text-xs mb-3" style={{ color: '#78716C' }}>
              Sebagai agregator, kamu dapat membeli tiket bulk untuk pesertamu langsung dari platform
            </p>
            <button onClick={() => onNavigate('tickets')}
              className="flex items-center gap-1 text-sm font-bold"
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#0D9488' }}>
              Beli Tiket <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}
```

- [ ] **Step 2: Create GuideCreateTripScreen.jsx**

```jsx
// src/screens/guide/GuideCreateTripScreen.jsx
import { useState } from 'react';
import { ChevronLeft, Plus, X } from 'lucide-react';
import PhoneFrame from '../../components/PhoneFrame';

const destOptions = ['Kawah Putih', 'Ranca Upas', 'Situ Patenggang', 'Bukit Moko', 'Curug Cimahi', 'Ciwidey Tea Walk'];

export default function GuideCreateTripScreen({ onNavigate }) {
  const [step, setStep] = useState(1);
  const [tripName, setTripName] = useState('');
  const [date, setDate] = useState('');
  const [slots, setSlots] = useState(8);
  const [price, setPrice] = useState('');
  const [selectedDests, setSelectedDests] = useState([]);
  const [includes, setIncludes] = useState(['Tiket masuk', 'Guide lokal']);

  const toggleDest = (d) => {
    setSelectedDests((prev) => prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]);
  };

  const handleSubmit = () => {
    setStep(3); // success
  };

  if (step === 3) {
    return (
      <PhoneFrame>
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center" style={{ background: '#FAFAF5' }}>
          <div className="w-20 h-20 rounded-full flex items-center justify-center mb-4" style={{ background: '#0D948815' }}>
            <span style={{ fontSize: 40 }}>🧭</span>
          </div>
          <h2 className="text-xl font-bold mb-2" style={{ color: '#1C1917' }}>Trip Berhasil Dibuat!</h2>
          <p className="text-sm mb-2" style={{ color: '#78716C' }}>Trip-mu sudah live dan dapat ditemukan wisatawan</p>
          <p className="text-xs mb-6 px-2 py-1.5 rounded-xl" style={{ background: '#F59E0B15', color: '#F59E0B', fontWeight: 600 }}>
            Ingat: beli tiket destinasi di menu Tiket sebelum hari H
          </p>
          <button onClick={() => onNavigate('guideDashboard')}
            className="w-full py-4 rounded-2xl text-base font-bold text-white"
            style={{ background: '#0D9488', border: 'none', cursor: 'pointer' }}>
            Kembali ke Dashboard
          </button>
        </div>
      </PhoneFrame>
    );
  }

  return (
    <PhoneFrame>
      <div className="flex-1 flex flex-col overflow-hidden" style={{ background: '#FAFAF5' }}>
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={() => step > 1 ? setStep(step - 1) : onNavigate('guideDashboard')}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <ChevronLeft size={24} color="#78716C" />
          </button>
          <span className="font-bold" style={{ color: '#1C1917' }}>Buat Trip Baru</span>
          <span className="text-xs font-semibold" style={{ color: '#78716C' }}>{step}/2</span>
        </div>

        {/* Progress */}
        <div className="px-4 mb-4">
          <div className="w-full h-1.5 rounded-full" style={{ background: '#f0eee9' }}>
            <div className="h-1.5 rounded-full transition-all" style={{ width: `${(step / 2) * 100}%`, background: '#0D9488' }} />
          </div>
        </div>

        <div className="screen-scroll px-4 pb-4">
          {step === 1 && (
            <>
              <p className="font-bold mb-4" style={{ color: '#1C1917' }}>Detail Trip</p>

              <div className="mb-4">
                <p className="text-xs font-bold mb-1.5" style={{ color: '#78716C' }}>NAMA TRIP</p>
                <input
                  className="w-full px-4 py-3 rounded-2xl"
                  style={{ border: '1.5px solid #e7e5e4', outline: 'none', fontSize: 14, fontFamily: 'Plus Jakarta Sans', color: '#1C1917', background: '#fff' }}
                  placeholder="Contoh: Sunrise Kawah Putih Weekend"
                  value={tripName}
                  onChange={(e) => setTripName(e.target.value)}
                />
              </div>

              <div className="mb-4">
                <p className="text-xs font-bold mb-1.5" style={{ color: '#78716C' }}>TANGGAL TRIP</p>
                <input
                  type="date"
                  className="w-full px-4 py-3 rounded-2xl"
                  style={{ border: '1.5px solid #e7e5e4', outline: 'none', fontSize: 14, fontFamily: 'Plus Jakarta Sans', color: '#1C1917', background: '#fff' }}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>

              <div className="mb-4">
                <p className="text-xs font-bold mb-1.5" style={{ color: '#78716C' }}>JUMLAH SLOT</p>
                <div className="flex items-center gap-4">
                  <button onClick={() => setSlots(Math.max(2, slots - 1))}
                    className="w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold"
                    style={{ background: '#f0eee9', border: 'none', cursor: 'pointer', color: '#1C1917' }}>−</button>
                  <span className="font-black tabular text-xl" style={{ color: '#1C1917', minWidth: 40, textAlign: 'center' }}>{slots}</span>
                  <button onClick={() => setSlots(Math.min(30, slots + 1))}
                    className="w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold"
                    style={{ background: '#0D948815', border: 'none', cursor: 'pointer', color: '#0D9488' }}>+</button>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-xs font-bold mb-1.5" style={{ color: '#78716C' }}>HARGA PER ORANG (Rp)</p>
                <input
                  type="number"
                  className="w-full px-4 py-3 rounded-2xl"
                  style={{ border: '1.5px solid #e7e5e4', outline: 'none', fontSize: 14, fontFamily: 'Plus Jakarta Sans', color: '#1C1917', background: '#fff' }}
                  placeholder="Contoh: 150000"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>

              <button onClick={() => setStep(2)}
                className="w-full py-3.5 rounded-2xl text-base font-bold text-white"
                style={{ background: tripName && date && price ? '#0D9488' : '#d6d3d1', border: 'none', cursor: tripName && date && price ? 'pointer' : 'default' }}
                disabled={!tripName || !date || !price}>
                Lanjut
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <p className="font-bold mb-4" style={{ color: '#1C1917' }}>Destinasi & Fasilitas</p>

              <p className="text-xs font-bold mb-2" style={{ color: '#78716C' }}>PILIH DESTINASI</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {destOptions.map((d) => (
                  <button key={d} onClick={() => toggleDest(d)}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold"
                    style={{
                      background: selectedDests.includes(d) ? '#0D9488' : '#fff',
                      color: selectedDests.includes(d) ? '#fff' : '#78716C',
                      border: `1.5px solid ${selectedDests.includes(d) ? '#0D9488' : '#e7e5e4'}`,
                      cursor: 'pointer',
                    }}>
                    {d}
                  </button>
                ))}
              </div>

              <p className="text-xs font-bold mb-2" style={{ color: '#78716C' }}>FASILITAS TERMASUK</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {['Tiket masuk', 'Guide lokal', 'Transportasi', 'Makan siang', 'Snack', 'Asuransi', 'Dokumentasi'].map((f) => (
                  <button key={f} onClick={() => setIncludes((prev) => prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f])}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold"
                    style={{
                      background: includes.includes(f) ? '#16A34A' : '#fff',
                      color: includes.includes(f) ? '#fff' : '#78716C',
                      border: `1.5px solid ${includes.includes(f) ? '#16A34A' : '#e7e5e4'}`,
                      cursor: 'pointer',
                    }}>
                    {f}
                  </button>
                ))}
              </div>

              {/* Auto insurance note */}
              {includes.includes('Asuransi') && (
                <div className="rounded-2xl p-3 mb-4 flex items-start gap-2"
                  style={{ background: 'rgba(22,163,74,0.06)', border: '1px solid rgba(22,163,74,0.2)' }}>
                  <span style={{ fontSize: 16 }}>🛡️</span>
                  <p className="text-xs" style={{ color: '#78716C' }}>
                    Premi asuransi akan dihitung otomatis berdasarkan profil risiko trip dan ditambahkan ke biaya peserta.
                  </p>
                </div>
              )}

              <button onClick={handleSubmit}
                className="w-full py-3.5 rounded-2xl text-base font-bold text-white"
                style={{ background: selectedDests.length > 0 ? '#0D9488' : '#d6d3d1', border: 'none', cursor: selectedDests.length > 0 ? 'pointer' : 'default' }}
                disabled={selectedDests.length === 0}>
                Publikasikan Trip
              </button>
            </>
          )}
        </div>
      </div>
    </PhoneFrame>
  );
}
```

- [ ] **Step 3: Add `guideDashboard` + `guideCreateTrip` to App.jsx**

Add a new nav group in `App.jsx`:
```js
{
  label: 'Local Guide',
  screens: [
    { id: 'guideDashboard', label: 'Guide Dashboard' },
    { id: 'guideCreateTrip', label: 'Buat Trip' },
  ],
}
```

---

## Task 6: Merchant QR Scanner Screen

**Proposal reference:** "Setiap pemindaian QR di gerbang/merchant menghasilkan data spasio-temporal anonim yang dialirkan ke Centralized Tourism Analytics Dashboard"

**Files:**
- Create: `src/screens/merchant/MerchantScanScreen.jsx`
- Modify: `src/App.jsx` (add `merchantScan`)
- Modify: `src/screens/merchant/MerchantDashboardScreen.jsx` (add Scan CTA button)

- [ ] **Step 1: Create MerchantScanScreen.jsx**

```jsx
// src/screens/merchant/MerchantScanScreen.jsx
import { useState } from 'react';
import { ChevronLeft, CheckCircle, XCircle } from 'lucide-react';
import PhoneFrame from '../../components/PhoneFrame';

const mockResults = [
  { id: 'TRP-20260412', name: 'Rina Saptari', ticket: 'Kawah Putih', insured: true, valid: true },
  { id: 'TRP-20260409', name: 'Budi Santoso', ticket: 'Kawah Putih', insured: false, valid: false, reason: 'Tiket sudah digunakan' },
];
let scanCount = 0;

export default function MerchantScanScreen({ onNavigate }) {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  const simulateScan = () => {
    setScanning(true);
    setTimeout(() => {
      const r = mockResults[scanCount % mockResults.length];
      scanCount++;
      setResult(r);
      setHistory((prev) => [{ ...r, time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) }, ...prev]);
      setScanning(false);
    }, 1200);
  };

  return (
    <PhoneFrame>
      <div className="flex-1 flex flex-col overflow-hidden" style={{ background: '#1C1917' }}>
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={() => onNavigate('merchantDashboard')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <ChevronLeft size={24} color="#fff" />
          </button>
          <span className="font-bold text-white">Scan Passport Wisatawan</span>
          <div style={{ width: 24 }} />
        </div>

        {/* Scanner area */}
        <div className="relative flex-1 mx-4 mb-4 rounded-3xl overflow-hidden" style={{ maxHeight: 320, background: '#0a0a0a' }}>
          {/* Viewfinder */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative" style={{ width: 220, height: 220 }}>
              {/* Corner brackets */}
              {[
                { top: 0, left: 0, borderTop: '3px solid #0D9488', borderLeft: '3px solid #0D9488', borderRadius: '8px 0 0 0' },
                { top: 0, right: 0, borderTop: '3px solid #0D9488', borderRight: '3px solid #0D9488', borderRadius: '0 8px 0 0' },
                { bottom: 0, left: 0, borderBottom: '3px solid #0D9488', borderLeft: '3px solid #0D9488', borderRadius: '0 0 0 8px' },
                { bottom: 0, right: 0, borderBottom: '3px solid #0D9488', borderRight: '3px solid #0D9488', borderRadius: '0 0 8px 0' },
              ].map((style, i) => (
                <div key={i} className="absolute" style={{ width: 32, height: 32, ...style }} />
              ))}
              {/* Scan line animation */}
              {scanning && (
                <div className="absolute left-4 right-4 h-0.5 animate-pulse" style={{ background: '#0D9488', top: '50%', boxShadow: '0 0 8px #0D9488' }} />
              )}
              <div className="absolute inset-0 flex items-center justify-center">
                <span style={{ fontSize: 48, opacity: scanning ? 0.3 : 0.15 }}>📷</span>
              </div>
            </div>
          </div>

          <p className="absolute bottom-4 left-0 right-0 text-center text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>
            {scanning ? 'Memindai...' : 'Arahkan QR Smart Passport ke kamera'}
          </p>
        </div>

        {/* Result card */}
        {result && (
          <div className="mx-4 mb-4 rounded-2xl p-4" style={{
            background: result.valid ? 'rgba(22,163,74,0.1)' : 'rgba(232,93,48,0.1)',
            border: `1.5px solid ${result.valid ? '#16A34A' : '#E85D30'}`,
          }}>
            <div className="flex items-center gap-3 mb-2">
              {result.valid
                ? <CheckCircle size={24} color="#16A34A" />
                : <XCircle size={24} color="#E85D30" />}
              <div>
                <p className="font-bold" style={{ color: result.valid ? '#16A34A' : '#E85D30' }}>
                  {result.valid ? 'VALID — Izinkan Masuk' : 'DITOLAK'}
                </p>
                {!result.valid && <p className="text-xs" style={{ color: '#78716C' }}>{result.reason}</p>}
              </div>
            </div>
            {result.valid && (
              <>
                <div className="flex justify-between text-sm mb-1">
                  <span style={{ color: '#78716C' }}>Wisatawan</span>
                  <span className="font-semibold" style={{ color: '#1C1917' }}>{result.name}</span>
                </div>
                <div className="flex justify-between text-sm mb-1">
                  <span style={{ color: '#78716C' }}>Tiket</span>
                  <span className="font-semibold" style={{ color: '#1C1917' }}>{result.ticket}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span style={{ color: '#78716C' }}>Asuransi</span>
                  <span className="font-semibold" style={{ color: result.insured ? '#16A34A' : '#a8a29e' }}>
                    {result.insured ? '✓ Aktif' : 'Tidak ada'}
                  </span>
                </div>
              </>
            )}
          </div>
        )}

        {/* Scan button */}
        <div className="px-4 mb-3">
          <button
            onClick={simulateScan}
            disabled={scanning}
            className="w-full py-4 rounded-2xl text-base font-bold"
            style={{ background: scanning ? '#d6d3d1' : '#0D9488', color: '#fff', border: 'none', cursor: scanning ? 'default' : 'pointer' }}
          >
            {scanning ? 'Memindai...' : '📷 Simulasi Scan QR'}
          </button>
        </div>

        {/* History */}
        {history.length > 0 && (
          <div className="px-4 pb-4">
            <p className="text-xs font-bold mb-2" style={{ color: 'rgba(255,255,255,0.5)', letterSpacing: 1 }}>RIWAYAT SCAN HARI INI</p>
            <div className="flex flex-col gap-1.5">
              {history.slice(0, 4).map((h, i) => (
                <div key={i} className="flex items-center justify-between rounded-xl px-3 py-2"
                  style={{ background: 'rgba(255,255,255,0.06)' }}>
                  <div className="flex items-center gap-2">
                    <span style={{ color: h.valid ? '#4ade80' : '#f87171', fontSize: 12 }}>{h.valid ? '✓' : '✗'}</span>
                    <span className="text-xs" style={{ color: 'rgba(255,255,255,0.7)' }}>{h.name}</span>
                  </div>
                  <span className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{h.time}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </PhoneFrame>
  );
}
```

- [ ] **Step 2: Add `merchantScan` to App.jsx**

- [ ] **Step 3: Add Scan button to MerchantDashboardScreen quick actions**

In `src/screens/merchant/MerchantDashboardScreen.jsx`, add `'Scan Passport'` to the quick actions array and wire `onClick={() => onNavigate('merchantScan')}` on the Scan button.

---

## Task 7: Overtourism / Crowd Alert Widget

**Proposal reference:** "Meredam overtourism dengan merekomendasikan destinasi alternatif secara adaptif saat dashboard mendeteksi kepadatan tinggi"

**Files:**
- Create: `src/components/CrowdAlert.jsx`
- Modify: `src/screens/traveler/HomeScreen.jsx` (render alert banner)
- Modify: `src/screens/traveler/SwipeDeckScreen.jsx` (show crowd badge on card)

- [ ] **Step 1: Create CrowdAlert.jsx**

```jsx
// src/components/CrowdAlert.jsx
import { AlertTriangle, ChevronRight } from 'lucide-react';

export default function CrowdAlert({ destination, onNavigate }) {
  return (
    <div className="rounded-2xl p-3 mb-4 flex items-start gap-3"
      style={{ background: 'rgba(232,93,48,0.07)', border: '1.5px solid rgba(232,93,48,0.25)' }}>
      <AlertTriangle size={18} color="#E85D30" style={{ flexShrink: 0, marginTop: 1 }} />
      <div className="flex-1">
        <p className="text-sm font-bold" style={{ color: '#E85D30' }}>⚠️ {destination} Sedang Padat</p>
        <p className="text-xs mt-0.5" style={{ color: '#78716C' }}>
          Kapasitas 87% terisi hari ini. Kami rekomendasikan destinasi alternatif.
        </p>
        <button onClick={() => onNavigate && onNavigate('swipeDeck')}
          className="flex items-center gap-0.5 mt-1.5 text-xs font-bold"
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#E85D30' }}>
          Lihat alternatif <ChevronRight size={12} />
        </button>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Add CrowdAlert to HomeScreen**

In `src/screens/traveler/HomeScreen.jsx`, import `CrowdAlert` and render it below the challenge card:
```jsx
<CrowdAlert destination="Kawah Putih" onNavigate={onNavigate} />
```

- [ ] **Step 3: Add crowd badge to SwipeDeckScreen cards**

In `src/screens/traveler/SwipeDeckScreen.jsx`, add a crowd indicator to the card data (e.g., `crowd: 'high'` for one card) and render a badge in the card content area:
```jsx
{card.crowd === 'high' && (
  <span className="px-2.5 py-1 rounded-full text-xs font-semibold"
    style={{ background: '#E85D30', color: '#fff' }}>
    ⚠️ Padat hari ini
  </span>
)}
```

---

## Task 8: Notifications Screen

**Proposal reference:** Bell icon on Home (notification dot) and Admin panel — should lead to an actual screen

**Files:**
- Create: `src/screens/traveler/NotificationsScreen.jsx`
- Modify: `src/App.jsx` (add `notifications`)
- Modify: `src/screens/traveler/HomeScreen.jsx` (Bell onClick → onNavigate)

- [ ] **Step 1: Create NotificationsScreen.jsx**

```jsx
// src/screens/traveler/NotificationsScreen.jsx
import { ChevronLeft, Shield, Gift, MapPin, Star, AlertTriangle } from 'lucide-react';
import PhoneFrame from '../../components/PhoneFrame';

const notifications = [
  { id: 1, icon: MapPin, color: '#0D9488', bg: '#0D948815', title: 'Checkin berhasil!', body: 'Kamu check-in di Kawah Putih dan mendapat +50 🪙', time: '10 menit lalu', unread: true },
  { id: 2, icon: AlertTriangle, color: '#E85D30', bg: '#E85D3015', title: 'Kawah Putih sedang padat', body: 'Kapasitas 87%. Coba Situ Patenggang sebagai alternatif.', time: '1 jam lalu', unread: true },
  { id: 3, icon: Shield, color: '#16A34A', bg: '#16A34A15', title: 'Asuransi perjalananmu aktif', body: 'Perlindungan Rp 5.000.000 berlaku untuk trip hari ini', time: '2 jam lalu', unread: false },
  { id: 4, icon: Gift, color: '#F59E0B', bg: '#F59E0B15', title: 'Reward baru tersedia!', body: 'Free kopi di Warung Kopi Ciwidey — hanya 200 🪙', time: 'Kemarin', unread: false },
  { id: 5, icon: Star, color: '#3b82f6', bg: '#3b82f615', title: 'Naik tier!', body: 'Selamat, kamu naik ke tier Pemandu 🎉', time: '2 hari lalu', unread: false },
];

export default function NotificationsScreen({ onNavigate }) {
  return (
    <PhoneFrame>
      <div className="flex-1 flex flex-col overflow-hidden" style={{ background: '#FAFAF5' }}>
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={() => onNavigate('home')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <ChevronLeft size={24} color="#78716C" />
          </button>
          <span className="font-bold" style={{ color: '#1C1917' }}>Notifikasi</span>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600, color: '#0D9488' }}>
            Tandai semua
          </button>
        </div>

        <div className="screen-scroll px-4 pb-4">
          {notifications.map((n) => {
            const Icon = n.icon;
            return (
              <div key={n.id} className="flex gap-3 mb-3 p-3 rounded-2xl"
                style={{ background: n.unread ? '#fff' : 'transparent', border: n.unread ? '1px solid #f0eee9' : 'none', cursor: 'pointer' }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: n.bg }}>
                  <Icon size={18} color={n.color} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-bold line-clamp-1" style={{ color: '#1C1917' }}>{n.title}</p>
                    {n.unread && <div className="w-2 h-2 rounded-full flex-shrink-0 mt-1" style={{ background: '#0D9488' }} />}
                  </div>
                  <p className="text-xs mt-0.5" style={{ color: '#78716C' }}>{n.body}</p>
                  <p className="text-xs mt-1" style={{ color: '#a8a29e' }}>{n.time}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </PhoneFrame>
  );
}
```

- [ ] **Step 2: Add `notifications` to App.jsx + nav group**

- [ ] **Step 3: Wire Bell icon in HomeScreen to navigate**

In `src/screens/traveler/HomeScreen.jsx`, wrap the Bell icon in a button:
```jsx
<button onClick={() => onNavigate('notifications')}
  style={{ background: 'none', border: 'none', cursor: 'pointer', position: 'relative' }}>
  <Bell size={22} color="#78716C" />
  <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full" style={{ background: '#E85D30' }} />
</button>
```

---

## Task 9: Admin Dashboard Enhancements

**Proposal reference:** "Centralized Tourism Analytics Dashboard, termasuk GIS heatmap sebaran wisatawan untuk pemerintah daerah" + "langganan B2B tourism analytics"

**Files:**
- Modify: `src/screens/admin/AdminDashboardScreen.jsx`

- [ ] **Step 1: Add time-series chart (visitors over time)**

Add a new section below the KPI row in `AdminDashboardScreen.jsx`:
```jsx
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
```

- [ ] **Step 2: Add PAD Revenue row to KPI section**

In `AdminDashboardScreen.jsx`, add a 5th KPI row below the 4-grid:
```jsx
{/* PAD row */}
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
```

- [ ] **Step 3: Add CSV export button to filter bar**

In `AdminDashboardScreen.jsx`, add an export button in the filter bar:
```jsx
<button
  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold"
  style={{ background: '#fff', border: '1.5px solid #e7e5e4', cursor: 'pointer', color: '#78716C' }}>
  ⬇️ Export CSV
</button>
```

---

## Task 10: Wire All New Screens into App.jsx Navigation

**Files:**
- Modify: `src/App.jsx`

- [ ] **Step 1: Update SCREENS map**

Add all new screens to the `SCREENS` object and update the `navGroups` array so every screen appears in the tab nav at the top of the demo page:

```js
// New entries in SCREENS:
passport:       lazy(() => import('./screens/traveler/PassportScreen')),
checkout:       lazy(() => import('./screens/traveler/CheckoutScreen')),
insurance:      lazy(() => import('./screens/traveler/InsuranceScreen')),
openTrip:       lazy(() => import('./screens/traveler/OpenTripScreen')),
openTripDetail: lazy(() => import('./screens/traveler/OpenTripDetailScreen')),
notifications:  lazy(() => import('./screens/traveler/NotificationsScreen')),
guideDashboard: lazy(() => import('./screens/guide/GuideDashboardScreen')),
guideCreateTrip:lazy(() => import('./screens/guide/GuideCreateTripScreen')),
merchantScan:   lazy(() => import('./screens/merchant/MerchantScanScreen')),
```

- [ ] **Step 2: Update navGroups**

```js
{ label: 'Traveler — Onboarding',  screens: [{ id:'splash',...}, {id:'register',...}, {id:'profileSetup',...}, {id:'swipeTutorial',...}] },
{ label: 'Traveler — Core',        screens: [{id:'home',...}, {id:'swipeDeck',...}, {id:'itinerary',...}, {id:'insurance',...}, {id:'checkout',...}, {id:'liveItinerary',...}, {id:'passport',...}] },
{ label: 'Traveler — Explore',     screens: [{id:'tickets',...}, {id:'openTrip',...}, {id:'openTripDetail',...}, {id:'notifications',...}] },
{ label: 'Traveler — Rewards',     screens: [{id:'rewards',...}, {id:'redemption',...}, {id:'profile',...}] },
{ label: 'Local Guide',            screens: [{id:'guideDashboard',...}, {id:'guideCreateTrip',...}] },
{ label: 'Merchant',               screens: [{id:'merchantDashboard',...}, {id:'merchantScan',...}, {id:'merchantRegister',...}, {id:'merchantLocation',...}] },
{ label: 'Admin (Desktop)',        screens: [{id:'adminDashboard',...}, {id:'adminPoints',...}] },
```

---

## Quick Reference: Screen Count

| Before | After |
|--------|-------|
| 17 screens | 26 screens |
| 3 nav groups | 7 nav groups |
| No payment flow | Checkout → QRIS → Done → Passport |
| No insurance | Insurance risk profile + 4 plan tiers |
| No open trip | Open Trip list + detail + escrow note |
| No local guide | Guide dashboard + create trip |
| No QR scan | Merchant scan with valid/invalid result |
| No crowd alert | CrowdAlert component + overtourism badge |
| No notifications | Notification screen with 5 types |
