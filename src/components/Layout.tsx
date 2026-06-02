import { Outlet, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './Header';
import Footer from './Footer';
import EmergencyBanner from './EmergencyBanner';
import FloatingEmergencyBtn from './FloatingEmergencyBtn';
import PageTransition from './PageTransition';
import LoadingScreen from './LoadingScreen';
import ScrollAmbulance from './ScrollAmbulance';

export default function Layout() {
  const { pathname } = useLocation();
  const [transitioning, setTransitioning] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  const handleNavigate = (e: CustomEvent) => {
    setTransitioning(true);
    setTimeout(() => {
      setTransitioning(false);
    }, 1500);
  };

  useEffect(() => {
    window.addEventListener('page-navigate' as any, handleNavigate as any);
    return () =>
      window.removeEventListener('page-navigate' as any, handleNavigate as any);
  }, []);

  if (loading) {
    return <LoadingScreen onComplete={() => setLoading(false)} />;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <EmergencyBanner />
      <Header />
      <main className="flex-1 relative">
        {transitioning && <PageTransition />}
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <ScrollAmbulance />
      <FloatingEmergencyBtn />
    </div>
  );
}
