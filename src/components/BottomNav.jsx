import { Home, Compass, MapPin, Gift, User } from 'lucide-react';

const tabs = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'explore', label: 'Explore', icon: Compass },
  { id: 'itinerary', label: 'Itinerary', icon: MapPin },
  { id: 'rewards', label: 'Rewards', icon: Gift },
  { id: 'profile', label: 'Profil', icon: User },
];

export default function BottomNav({ active, onNavigate }) {
  return (
    <div className="bottom-nav px-2">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onNavigate(tab.id)}
            className="flex-1 flex flex-col items-center justify-center gap-0.5 py-2"
            style={{ border: 'none', background: 'none', cursor: 'pointer' }}
          >
            <div className="relative">
              <Icon
                size={22}
                strokeWidth={isActive ? 2.5 : 1.75}
                color={isActive ? '#0D9488' : '#a8a29e'}
                fill={isActive ? '#0D9488' : 'none'}
              />
              {isActive && (
                <div
                  className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                  style={{ background: '#0D9488' }}
                />
              )}
            </div>
            <span
              style={{
                fontSize: 10,
                fontWeight: isActive ? 700 : 400,
                color: isActive ? '#0D9488' : '#a8a29e',
                fontFamily: 'Plus Jakarta Sans',
              }}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
