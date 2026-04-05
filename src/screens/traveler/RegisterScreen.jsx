import { useState } from 'react';
import { Eye, EyeOff, Camera, ChevronLeft } from 'lucide-react';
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

export default function RegisterScreen({ onNavigate }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Nama wajib diisi';
    if (!form.email.includes('@')) e.email = 'Email tidak valid';
    if (form.password.length < 6) e.password = 'Minimal 6 karakter';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const isValid = form.name && form.email.includes('@') && form.password.length >= 6;

  return (
    <PhoneFrame>
      <div className="flex-1 flex flex-col" style={{ background: '#FAFAF5' }}>
        {/* Header */}
        <div className="flex items-center px-4 pt-2 pb-3">
          <button onClick={() => onNavigate('splash')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8 }}>
            <ChevronLeft size={24} color="#78716C" />
          </button>
          <span className="font-bold text-base ml-2" style={{ color: '#1C1917' }}>Buat Akun</span>
        </div>

        <Stepper step={1} />

        <div className="screen-scroll px-5">
          <h2 className="text-2xl font-bold mb-1" style={{ color: '#1C1917', letterSpacing: '-0.3px' }}>Siapa namamu?</h2>
          <p className="text-sm mb-6" style={{ color: '#78716C' }}>Bergabung dan mulai petualanganmu di Jawa Barat</p>

          {/* Name */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-1.5" style={{ color: '#1C1917' }}>Nama Lengkap</label>
            <input
              className={`input-field ${errors.name ? 'error' : ''}`}
              placeholder="Masukkan nama lengkap"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            {errors.name && <p className="text-xs mt-1" style={{ color: '#E85D30' }}>{errors.name}</p>}
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-1.5" style={{ color: '#1C1917' }}>Email</label>
            <input
              className={`input-field ${errors.email ? 'error' : ''}`}
              type="email"
              placeholder="nama@email.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            {errors.email && <p className="text-xs mt-1" style={{ color: '#E85D30' }}>{errors.email}</p>}
          </div>

          {/* Password */}
          <div className="mb-5">
            <label className="block text-sm font-semibold mb-1.5" style={{ color: '#1C1917' }}>Password</label>
            <div className="relative">
              <input
                className={`input-field ${errors.password ? 'error' : ''}`}
                type={showPw ? 'text' : 'password'}
                placeholder="Minimal 6 karakter"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                style={{ paddingRight: 48 }}
              />
              <button
                onClick={() => setShowPw(!showPw)}
                style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer' }}
              >
                {showPw ? <EyeOff size={18} color="#78716C" /> : <Eye size={18} color="#78716C" />}
              </button>
            </div>
            {errors.password && <p className="text-xs mt-1" style={{ color: '#E85D30' }}>{errors.password}</p>}
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px" style={{ background: '#e7e5e4' }} />
            <span className="text-xs" style={{ color: '#78716C' }}>atau daftar dengan</span>
            <div className="flex-1 h-px" style={{ background: '#e7e5e4' }} />
          </div>

          {/* Social */}
          <div className="flex gap-3 mb-6">
            <button className="flex-1 py-3 rounded-2xl flex items-center justify-center gap-2 font-semibold text-sm" style={{
              border: '1.5px solid #e7e5e4', background: '#fff', cursor: 'pointer', color: '#1C1917'
            }}>
              <span style={{ fontSize: 18 }}>🇬</span> Google
            </button>
            <button className="flex-1 py-3 rounded-2xl flex items-center justify-center gap-2 font-semibold text-sm" style={{
              border: '1.5px solid #e7e5e4', background: '#fff', cursor: 'pointer', color: '#1C1917'
            }}>
              <span style={{ fontSize: 18 }}>🍎</span> Apple
            </button>
          </div>

          {/* KYC */}
          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2" style={{ color: '#1C1917' }}>Verifikasi Identitas</label>
            <div className="rounded-2xl flex flex-col items-center justify-center py-6 gap-2" style={{
              border: '2px dashed #cbd5e1', background: 'rgba(13,148,136,0.03)', cursor: 'pointer'
            }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'rgba(13,148,136,0.1)' }}>
                <Camera size={24} color="#0D9488" />
              </div>
              <p className="text-sm font-semibold" style={{ color: '#0D9488' }}>Scan KTP</p>
              <p className="text-xs" style={{ color: '#78716C' }}>Tap untuk memindai KTP kamu</p>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="px-5 pb-2 pt-3" style={{ borderTop: '1px solid #f5f5f4', background: '#FAFAF5' }}>
          <button
            onClick={() => { if (validate()) onNavigate('profileSetup'); }}
            className="w-full py-4 rounded-2xl text-base font-bold text-white"
            style={{
              background: isValid ? '#0D9488' : '#d6d3d1',
              border: 'none',
              cursor: isValid ? 'pointer' : 'not-allowed',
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
