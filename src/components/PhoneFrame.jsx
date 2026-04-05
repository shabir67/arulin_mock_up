import { Signal, Wifi, Battery } from 'lucide-react';

export default function PhoneFrame({ children, darkStatus = false }) {
  const textColor = darkStatus ? '#fff' : '#1C1917';

  return (
    <div className="phone-frame">
      <div className="phone-screen">
        {/* Status bar */}
        <div className="status-bar" style={{ color: textColor }}>
          <span className="text-sm font-semibold" style={{ fontSize: 15 }}>9:41</span>
          <div className="dynamic-island" />
          <div className="flex items-center gap-1.5">
            <Signal size={14} strokeWidth={2} />
            <Wifi size={14} strokeWidth={2} />
            <Battery size={14} strokeWidth={2} />
          </div>
        </div>

        {/* Screen content */}
        {children}

        {/* Home indicator */}
        <div className="home-indicator">
          <div className="home-indicator-bar" />
        </div>
      </div>
    </div>
  );
}
