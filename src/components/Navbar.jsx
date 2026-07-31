import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaMoon, FaSun, FaArrowRight } from 'react-icons/fa';
import { useAppDispatch, useAppSelector } from '../hooks/useRedux';
import { toggleDarkMode } from '../redux/themeSlice';
import { setMobileMenuOpen } from '../redux/uiSlice';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const darkMode = useAppSelector((state) => state.theme.darkMode);
  const mobileMenuOpen = useAppSelector((state) => state.ui.mobileMenuOpen);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      if (currentScrollY > lastScrollY && currentScrollY > 200) {
        setVisible(false);
      } else {
        setVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    dispatch(setMobileMenuOpen(false));
  }, [location.pathname, dispatch]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Team', path: '/team' },
    { name: 'Blog', path: '/blog' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleConsultationClick = () => {
    navigate('/contact');
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          visible ? 'translate-y-0' : '-translate-y-full'
        } ${scrolled ? 'glass-nav py-4 shadow-2xl' : 'bg-transparent py-6'}`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 border border-[#D6B36A] flex items-center justify-center rounded-sm transition-transform duration-300 group-hover:rotate-45">
              <span className="font-serif text-lg font-bold text-[#D6B36A]">I</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl tracking-wider text-white font-semibold group-hover:text-[#D6B36A] transition-colors">
                INTRIO
              </span>
              <span className="text-[9px] uppercase tracking-[0.3em] text-[#A3A3A3]">
                Interior Studio
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative text-xs uppercase tracking-[0.2em] font-medium transition-colors py-1 ${
                    isActive ? 'text-[#D6B36A]' : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] gold-gradient-bg"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden lg:flex items-center space-x-6">
            <button
              onClick={() => dispatch(toggleDarkMode())}
              className="p-2 rounded-full border border-white/10 text-zinc-300 hover:text-[#D6B36A] hover:border-[#D6B36A]/50 transition-all"
              aria-label="Toggle Theme"
            >
              {darkMode ? <FaSun className="text-sm" /> : <FaMoon className="text-sm" />}
            </button>

            <button
              onClick={handleConsultationClick}
              className="relative inline-flex items-center justify-center px-6 py-2.5 overflow-hidden text-xs uppercase tracking-widest font-semibold text-black bg-[#D6B36A] hover:bg-[#EAD7B1] transition-all rounded-sm group"
            >
              <span className="relative z-10 flex items-center space-x-2">
                <span>Book Consultation</span>
                <FaArrowRight className="text-[10px] transform group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center space-x-4 lg:hidden">
            <button
              onClick={() => dispatch(toggleDarkMode())}
              className="p-2 text-zinc-300 hover:text-[#D6B36A]"
              aria-label="Toggle Theme"
            >
              {darkMode ? <FaSun className="text-base" /> : <FaMoon className="text-base" />}
            </button>

            <button
              onClick={() => dispatch(setMobileMenuOpen(!mobileMenuOpen))}
              className="p-2 text-[#D6B36A] text-xl focus:outline-none"
              aria-label="Open Menu"
            >
              {mobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.4, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 z-50 bg-[#0F0F0F] flex flex-col justify-between p-8 lg:hidden"
          >
            <div className="flex items-center justify-between pb-6 border-b border-zinc-800">
              <Link to="/" className="flex items-center space-x-3">
                <div className="w-8 h-8 border border-[#D6B36A] flex items-center justify-center rounded-sm">
                  <span className="font-serif text-sm font-bold text-[#D6B36A]">I</span>
                </div>
                <span className="font-serif text-lg tracking-wider text-white font-semibold">
                  INTRIO
                </span>
              </Link>
              <button
                onClick={() => dispatch(setMobileMenuOpen(false))}
                className="p-2 text-zinc-400 hover:text-white text-xl"
              >
                <FaTimes />
              </button>
            </div>

            <div className="flex flex-col space-y-6 my-auto py-8">
              {navLinks.map((link, idx) => {
                const isActive = location.pathname === link.path;
                return (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <Link
                      to={link.path}
                      className={`text-2xl font-serif tracking-wide block transition-colors ${
                        isActive ? 'text-[#D6B36A]' : 'text-zinc-300 hover:text-white'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div className="pt-6 border-t border-zinc-800 flex flex-col space-y-4">
              <button
                onClick={handleConsultationClick}
                className="w-full py-3.5 gold-gradient-bg text-black font-semibold uppercase tracking-widest text-xs rounded-sm text-center flex items-center justify-center space-x-2"
              >
                <span>Book Consultation</span>
                <FaArrowRight />
              </button>
              <div className="text-center text-[10px] uppercase tracking-widest text-zinc-500 pt-2">
                © 2026 Intrio Studio. All rights reserved.
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
