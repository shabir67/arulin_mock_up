import { useState } from 'react';

// Traveler screens
import SplashScreen from './screens/traveler/SplashScreen';
import RegisterScreen from './screens/traveler/RegisterScreen';
import ProfileSetupScreen from './screens/traveler/ProfileSetupScreen';
import SwipeTutorialScreen from './screens/traveler/SwipeTutorialScreen';
import SwipeDeckScreen from './screens/traveler/SwipeDeckScreen';
import HomeScreen from './screens/traveler/HomeScreen';
import ItineraryScreen from './screens/traveler/ItineraryScreen';
import LiveItineraryScreen from './screens/traveler/LiveItineraryScreen';
import TicketScreen from './screens/traveler/TicketScreen';
import RewardsScreen from './screens/traveler/RewardsScreen';
import RedemptionScreen from './screens/traveler/RedemptionScreen';
import ProfileScreen from './screens/traveler/ProfileScreen';

// Merchant screens
import MerchantRegisterScreen from './screens/merchant/MerchantRegisterScreen';
import MerchantLocationScreen from './screens/merchant/MerchantLocationScreen';
import MerchantDashboardScreen from './screens/merchant/MerchantDashboardScreen';

// Admin screens
import AdminDashboardScreen from './screens/admin/AdminDashboardScreen';
import AdminPointsScreen from './screens/admin/AdminPointsScreen';

const SCREENS = {
  splash: SplashScreen,
  register: RegisterScreen,
  profileSetup: ProfileSetupScreen,
  swipeTutorial: SwipeTutorialScreen,
  swipeDeck: SwipeDeckScreen,
  home: HomeScreen,
  itinerary: ItineraryScreen,
  liveItinerary: LiveItineraryScreen,
  tickets: TicketScreen,
  rewards: RewardsScreen,
  redemption: RedemptionScreen,
  profile: ProfileScreen,
  merchantRegister: MerchantRegisterScreen,
  merchantLocation: MerchantLocationScreen,
  merchantDashboard: MerchantDashboardScreen,
  adminDashboard: AdminDashboardScreen,
  adminPoints: AdminPointsScreen,
};

const isDesktopScreen = (id) => id === 'adminDashboard' || id === 'adminPoints';

const navGroups = [
  {
    label: 'Traveler',
    screens: [
      { id: 'splash', label: '1. Splash' },
      { id: 'register', label: '2. Register' },
      { id: 'profileSetup', label: '3. Profile Setup' },
      { id: 'swipeTutorial', label: '4. Swipe Tutorial' },
      { id: 'swipeDeck', label: '5. Swipe Deck ⚡' },
      { id: 'home', label: '6. Home' },
      { id: 'itinerary', label: '7. Itinerary' },
      { id: 'liveItinerary', label: '8. Live Trip' },
      { id: 'tickets', label: '9. Tickets' },
      { id: 'rewards', label: '10. Rewards' },
      { id: 'redemption', label: '11. Redeem' },
      { id: 'profile', label: '12. Profile' },
    ],
  },
  {
    label: 'Merchant',
    screens: [
      { id: 'merchantRegister', label: '13. Merchant Reg.' },
      { id: 'merchantLocation', label: '14. Location Setup' },
      { id: 'merchantDashboard', label: '15. Dashboard' },
    ],
  },
  {
    label: 'Admin',
    screens: [
      { id: 'adminDashboard', label: '16. Admin Dashboard 🖥️' },
      { id: 'adminPoints', label: '17. Point Config 🖥️' },
    ],
  },
];

export default function App() {
  const [current, setCurrent] = useState('splash');

  const Screen = SCREENS[current] || SplashScreen;
  const isDesktop = isDesktopScreen(current);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24, paddingTop: 24, paddingBottom: 40 }}>
      {/* Title */}
      <div className="text-center">
        <h1 style={{ color: '#fff', fontSize: 28, fontWeight: 800, letterSpacing: '-0.5px', margin: 0 }}>
          🧭 Arulin
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, marginTop: 4 }}>
          Gamified Tourism Super-App — West Java
        </p>
      </div>

      {/* Screen nav tabs */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', maxWidth: 900 }}>
        {navGroups.map((group) => (
          <div key={group.label} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, textAlign: 'center' }}>
              {group.label}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
              {group.screens.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => setCurrent(id)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: 20,
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: 'pointer',
                    border: 'none',
                    transition: 'all 0.15s',
                    background: current === id ? '#0D9488' : 'rgba(255,255,255,0.08)',
                    color: current === id ? '#fff' : 'rgba(255,255,255,0.6)',
                    boxShadow: current === id ? '0 4px 16px rgba(13,148,136,0.4)' : 'none',
                    fontFamily: 'Plus Jakarta Sans',
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Screen display */}
      <div
        className="animate-slide-left"
        key={current}
        style={{ width: '100%', display: 'flex', justifyContent: 'center' }}
      >
        <Screen onNavigate={setCurrent} />
      </div>

      {/* Footer */}
      <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: 11 }}>
        {isDesktop ? '🖥️ Desktop view (1280px)' : '📱 Mobile frame (390×844)'}
      </p>
    </div>
  );
}
