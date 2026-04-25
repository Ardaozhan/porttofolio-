import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { path: '/', label: 'Home', num: '01' },
  { path: '/projects', label: 'Projects', num: '02' },
  { path: '/about', label: 'About', num: '03' },
  { path: '/contact', label: 'Contact', num: '04' },
];

export function SideNav() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path: string) =>
    path === '/'
      ? location.pathname === '/'
      : location.pathname.startsWith(path);

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className="hidden md:flex fixed left-0 top-0 h-full w-[220px] flex-col z-[900]"
        style={{
          borderRight: '1px solid rgba(26,26,26,0.08)',
          background: 'rgba(245,245,220,0.92)',
          backdropFilter: 'blur(12px)',
        }}
      >
        {/* Logo */}
        <div className="px-8 pt-10 pb-6">
          <Link to="/" className="block">
            <div
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-[#1A1A1A]"
            >
              <div className="text-[11px] tracking-[0.25em] text-[#1A1A1A]/50 mb-1 uppercase">
                Luminous
              </div>
              <div className="text-[13px] tracking-[0.15em] uppercase font-medium">
                Minimalism
              </div>
              <div className="text-[10px] tracking-[0.3em] text-[#1A1A1A]/40 uppercase mt-0.5">
                Studio
              </div>
            </div>
          </Link>
        </div>

        {/* Divider */}
        <div className="mx-8 mb-8" style={{ height: '1px', background: 'rgba(26,26,26,0.1)' }} />

        {/* Nav Links */}
        <nav className="flex-1 flex flex-col gap-1 px-6">
          {navLinks.map((link) => {
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                className="group flex items-center gap-3 py-2.5 px-2 relative"
              >
                <span
                  className="text-[10px] tracking-wider transition-all duration-300"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    color: active ? '#1A1A1A' : 'rgba(26,26,26,0.3)',
                  }}
                >
                  {link.num}
                </span>
                <span
                  className="text-[12px] tracking-[0.12em] uppercase transition-all duration-300"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    color: active ? '#1A1A1A' : 'rgba(26,26,26,0.45)',
                    fontWeight: active ? 500 : 400,
                    transform: active ? 'translateX(0px)' : 'translateX(-2px)',
                  }}
                >
                  {link.label}
                </span>
                {active && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute right-2 w-1 h-1 rounded-full bg-[#1A1A1A]"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-8 pb-10 pt-6">
          <div className="mb-4" style={{ height: '1px', background: 'rgba(26,26,26,0.08)' }} />
          <p
            className="text-[9px] tracking-[0.2em] uppercase text-[#1A1A1A]/30 leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Design with
            <br />
            Intention
            <br />
            <br />© 2024
          </p>
        </div>
      </aside>

      {/* Mobile Hamburger */}
      <button
        className="md:hidden fixed top-6 right-6 z-[9500] flex flex-col gap-[5px] p-2"
        onClick={() => setMobileOpen(true)}
        aria-label="Open menu"
      >
        <span className="block w-6 h-[1px] bg-[#1A1A1A]" />
        <span className="block w-4 h-[1px] bg-[#1A1A1A]" />
        <span className="block w-5 h-[1px] bg-[#1A1A1A]" />
      </button>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="md:hidden fixed inset-0 z-[9400] flex flex-col items-center justify-center"
            style={{ background: '#1A1A1A' }}
          >
            <button
              className="absolute top-6 right-6 text-[#F5F5DC] text-2xl leading-none p-2"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              ✕
            </button>

            <nav className="flex flex-col items-center gap-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ delay: i * 0.07 + 0.1, duration: 0.4 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className="block text-center"
                  >
                    <span
                      className="text-[10px] tracking-[0.3em] text-[#F5F5DC]/30 block mb-1"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {link.num}
                    </span>
                    <span
                      className="text-5xl text-[#F5F5DC] tracking-tight"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {link.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <p
              className="absolute bottom-8 text-[10px] tracking-[0.3em] text-[#F5F5DC]/20 uppercase"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Luminous Minimalism Studio © 2024
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
