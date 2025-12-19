import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { HomePage } from './pages/HomePage';
import { BookingPage } from './pages/BookingPage';
import { MembershipPage } from './pages/MembershipPage';
import { LocationPage } from './pages/LocationPage';
import { ProfilePage } from './pages/ProfilePage';
import { FeedbackPage } from './pages/FeedbackPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { AppRoute } from './types';

// Wrapper to conditionally render navigation
const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Check for onboarding
  useEffect(() => {
    const userStored = localStorage.getItem('iwash_user');
    if (!userStored && location.pathname !== AppRoute.ONBOARDING) {
      navigate(AppRoute.ONBOARDING);
    }
  }, [location.pathname, navigate]);

  const showNav = location.pathname !== AppRoute.ONBOARDING;

  return (
    <div className="font-sans antialiased text-slate-200">
      <main className="min-h-screen bg-[#0f172a]">
        {children}
      </main>
      {showNav && <Navigation />}
    </div>
  );
};

export default function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path={AppRoute.HOME} element={<HomePage />} />
          <Route path={AppRoute.ONBOARDING} element={<OnboardingPage />} />
          <Route path={AppRoute.BOOKING} element={<BookingPage />} />
          <Route path={AppRoute.MEMBERSHIP} element={<MembershipPage />} />
          <Route path={AppRoute.LOCATION} element={<LocationPage />} />
          <Route path={AppRoute.PROFILE} element={<ProfilePage />} />
          <Route path={AppRoute.FEEDBACK} element={<FeedbackPage />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}