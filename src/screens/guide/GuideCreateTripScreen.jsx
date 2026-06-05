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
