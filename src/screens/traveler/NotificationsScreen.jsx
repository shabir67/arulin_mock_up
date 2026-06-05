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
