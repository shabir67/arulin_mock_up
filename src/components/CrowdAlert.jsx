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
