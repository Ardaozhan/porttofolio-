import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { CustomCursor } from './CustomCursor';
import { GrainOverlay } from './GrainOverlay';
import { SideNav } from './SideNav';

export function Layout() {
  const location = useLocation();

  useEffect(() => {
    document.body.style.cursor = 'none';
    return () => {
      document.body.style.cursor = '';
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <div style={{ background: '#F5F5DC', minHeight: '100vh' }}>
      <CustomCursor />
      <GrainOverlay />
      <SideNav />

      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="md:ml-[220px] min-h-screen"
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
    </div>
  );
}
