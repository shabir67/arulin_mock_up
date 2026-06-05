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
import PassportScreen from './screens/traveler/PassportScreen';
import CheckoutScreen from './screens/traveler/CheckoutScreen';
import InsuranceScreen from './screens/traveler/InsuranceScreen';
import OpenTripScreen from './screens/traveler/OpenTripScreen';
import OpenTripDetailScreen from './screens/traveler/OpenTripDetailScreen';
import NotificationsScreen from './screens/traveler/NotificationsScreen';

// Guide screens
import GuideDashboardScreen from './screens/guide/GuideDashboardScreen';
import GuideCreateTripScreen from './screens/guide/GuideCreateTripScreen';

// Merchant screens
import MerchantRegisterScreen from './screens/merchant/MerchantRegisterScreen';
import MerchantLocationScreen from './screens/merchant/MerchantLocationScreen';
import MerchantDashboardScreen from './screens/merchant/MerchantDashboardScreen';
import MerchantScanScreen from './screens/merchant/MerchantScanScreen';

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
  insurance: InsuranceScreen,
  checkout: CheckoutScreen,
  liveItinerary: LiveItineraryScreen,
  passport: PassportScreen,
  tickets: TicketScreen,
  openTrip: OpenTripScreen,
  openTripDetail: OpenTripDetailScreen,
  notifications: NotificationsScreen,
  rewards: RewardsScreen,
  redemption: RedemptionScreen,
  profile: ProfileScreen,
  guideDashboard: GuideDashboardScreen,
  guideCreateTrip: GuideCreateTripScreen,
  merchantDashboard: MerchantDashboardScreen,
  merchantScan: MerchantScanScreen,
  merchantRegister: MerchantRegisterScreen,
  merchantLocation: MerchantLocationScreen,
  adminDashboard: AdminDashboardScreen,
  adminPoints: AdminPointsScreen,
};

const isDesktopScreen = (id) => id === 'adminDashboard' || id === 'adminPoints';

const navGroups = [
  {
    label: 'Traveler — Onboarding',
    screens: [
      { id: 'splash', label: 'Splash' },
      { id: 'register', label: 'Register' },
      { id: 'profileSetup', label: 'Profile Setup' },
      { id: 'swipeTutorial', label: 'Swipe Tutorial' },
    ],
  },
  {
    label: 'Traveler — Core',
    screens: [
      { id: 'home', label: 'Home' },
      { id: 'swipeDeck', label: 'Swipe Deck ⚡' },
      { id: 'itinerary', label: 'Itinerary' },
      { id: 'insurance', label: 'Insurance 🛡️' },
      { id: 'checkout', label: 'Checkout 💳' },
      { id: 'liveItinerary', label: 'Live Trip' },
      { id: 'passport', label: 'Passport 🧭' },
    ],
  },
  {
    label: 'Traveler — Explore',
    screens: [
      { id: 'tickets', label: 'Tickets' },
      { id: 'openTrip', label: 'Open Trip 🧑‍🤝‍🧑' },
      { id: 'openTripDetail', label: 'Trip Detail' },
      { id: 'notifications', label: 'Notifikasi 🔔' },
    ],
  },
  {
    label: 'Traveler — Rewards',
    screens: [
      { id: 'rewards', label: 'Rewards' },
      { id: 'redemption', label: 'Redeem' },
      { id: 'profile', label: 'Profile' },
    ],
  },
  {
    label: 'Local Guide',
    screens: [
      { id: 'guideDashboard', label: 'Guide Dashboard' },
      { id: 'guideCreateTrip', label: 'Buat Trip' },
    ],
  },
  {
    label: 'Merchant',
    screens: [
      { id: 'merchantDashboard', label: 'Dashboard' },
      { id: 'merchantScan', label: 'Scan QR 📷' },
      { id: 'merchantRegister', label: 'Register' },
      { id: 'merchantLocation', label: 'Location Setup' },
    ],
  },
  {
    label: 'Admin (Desktop)',
    screens: [
      { id: 'adminDashboard', label: 'Admin Dashboard 🖥️' },
      { id: 'adminPoints', label: 'Point Config 🖥️' },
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
