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
