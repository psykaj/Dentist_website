'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Sun,
  Moon,
  Phone,
  Stethoscope,
} from 'lucide-react';
import { clinicData, navigationLinks } from '@/data/clinic';

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);

  // ----- Scroll listener -----
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ----- Dark mode -----
  useEffect(() => {
    const stored = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = stored === 'dark' || (!stored && prefersDark);
    setDarkMode(isDark);
    document.documentElement.classList.toggle('dark', isDark);
  }, []);

  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      localStorage.setItem('theme', next ? 'dark' : 'light');
      return next;
    });
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // ──────────────────────── Animations ────────────────────────
  const mobileMenuVariants = {
    hidden: { x: '100%', opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { type: 'spring', damping: 28, stiffness: 300 },
    },
    exit: {
      x: '100%',
      opacity: 0,
      transition: { duration: 0.25, ease: 'easeIn' },
    },
  };

  const linkItemVariants = {
    hidden: { x: 40, opacity: 0 },
    visible: (i) => ({
      x: 0,
      opacity: 1,
      transition: { delay: 0.05 * i, duration: 0.3, ease: 'easeOut' },
    }),
  };

  // ──────────────────────── Helpers ────────────────────────
  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* ═══════════ Emergency Banner ═══════════ */}
      <AnimatePresence>
        {!bannerDismissed && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative z-50 overflow-hidden bg-gradient-to-r from-red-600 via-red-500 to-amber-500"
          >
            <div className="mx-auto flex max-w-7xl items-center justify-center px-4 py-2 text-sm font-medium text-white">
              <Phone className="mr-2 h-4 w-4 animate-pulse" />
              <span>
                Emergency? Call{' '}
                <a
                  href={`tel:${clinicData.contact.phone.replace(/\s/g, '')}`}
                  className="underline decoration-white/50 underline-offset-2 transition-colors hover:decoration-white"
                >
                  {clinicData.contact.phoneDisplay}
                </a>
              </span>

              <button
                onClick={() => setBannerDismissed(true)}
                className="absolute right-3 rounded-full p-1 transition-colors hover:bg-white/20"
                aria-label="Dismiss banner"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══════════ Navbar ═══════════ */}
      <motion.nav
        initial={false}
        animate={{
          boxShadow: scrolled
            ? '0 4px 30px rgba(0, 0, 0, 0.08)'
            : '0 0 0 rgba(0, 0, 0, 0)',
        }}
        className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
          scrolled
            ? 'border-slate-200/60 bg-white/85 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-900/85'
            : 'border-transparent bg-white/80 backdrop-blur-xl dark:bg-slate-900/80'
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
            scrolled ? 'py-3' : 'py-4'
          }`}
        >
          {/* ── Logo ── */}
          <Link href="/" className="group flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-cyan-700 shadow-lg shadow-cyan-600/25 transition-transform duration-300 group-hover:scale-105">
              <Stethoscope className="h-5 w-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold leading-tight text-slate-900 dark:text-white">
                Krishna
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                Dental Clinic
              </span>
            </div>
          </Link>

          {/* ── Desktop Links ── */}
          <div className="hidden items-center gap-1 lg:flex">
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? 'text-cyan-600 dark:text-cyan-400'
                    : 'text-slate-700 hover:text-cyan-600 dark:text-slate-300 dark:hover:text-cyan-400'
                }`}
              >
                {link.name}

                {/* Active indicator dot */}
                {isActive(link.href) && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute bottom-0 left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500 to-cyan-400"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* ── Right Actions ── */}
          <div className="flex items-center gap-2">
            {/* Dark mode toggle */}
            <button
              onClick={toggleDarkMode}
              className="rounded-xl p-2.5 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              aria-label="Toggle dark mode"
            >
              <AnimatePresence mode="wait">
                {darkMode ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -90, scale: 0 }}
                    animate={{ rotate: 0, scale: 1 }}
                    exit={{ rotate: 90, scale: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun className="h-5 w-5" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 90, scale: 0 }}
                    animate={{ rotate: 0, scale: 1 }}
                    exit={{ rotate: -90, scale: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon className="h-5 w-5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* CTA — Book Appointment */}
            <Link
              href="/contact"
              className="hidden rounded-full bg-gradient-to-r from-cyan-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-600/25 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-cyan-600/35 sm:inline-flex"
            >
              Book Appointment
            </Link>

            {/* Hamburger — Mobile */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-xl p-2.5 text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, scale: 0 }}
                    animate={{ rotate: 0, scale: 1 }}
                    exit={{ rotate: 90, scale: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <X className="h-6 w-6" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, scale: 0 }}
                    animate={{ rotate: 0, scale: 1 }}
                    exit={{ rotate: -90, scale: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Menu className="h-6 w-6" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* ═══════════ Mobile Menu Overlay ═══════════ */}
        <AnimatePresence>
          {isOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 top-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
                onClick={() => setIsOpen(false)}
              />

              {/* Slide-in panel */}
              <motion.div
                variants={mobileMenuVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="fixed inset-y-0 right-0 z-50 w-80 max-w-[85vw] overflow-y-auto bg-white shadow-2xl dark:bg-slate-900 lg:hidden"
              >
                {/* Close button */}
                <div className="flex items-center justify-between border-b border-slate-200 p-5 dark:border-slate-700/60">
                  <span className="text-lg font-bold text-slate-900 dark:text-white">
                    Menu
                  </span>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="rounded-xl p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
                    aria-label="Close menu"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Nav links */}
                <nav className="px-5 py-6">
                  <ul className="space-y-1">
                    {navigationLinks.map((link, i) => (
                      <motion.li
                        key={link.href}
                        custom={i}
                        variants={linkItemVariants}
                        initial="hidden"
                        animate="visible"
                      >
                        <Link
                          href={link.href}
                          onClick={() => setIsOpen(false)}
                          className={`flex items-center rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                            isActive(link.href)
                              ? 'bg-cyan-50 text-cyan-600 dark:bg-cyan-900/20 dark:text-cyan-400'
                              : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
                          }`}
                        >
                          {isActive(link.href) && (
                            <span className="mr-3 h-2 w-2 rounded-full bg-cyan-500" />
                          )}
                          {link.name}
                        </Link>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Mobile CTA */}
                  <motion.div
                    custom={navigationLinks.length}
                    variants={linkItemVariants}
                    initial="hidden"
                    animate="visible"
                    className="mt-6"
                  >
                    <Link
                      href="/contact"
                      onClick={() => setIsOpen(false)}
                      className="block w-full rounded-full bg-gradient-to-r from-cyan-600 to-cyan-500 px-5 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-cyan-600/25 transition-all hover:shadow-xl"
                    >
                      Book Appointment
                    </Link>
                  </motion.div>

                  {/* Emergency in mobile */}
                  <motion.a
                    custom={navigationLinks.length + 1}
                    variants={linkItemVariants}
                    initial="hidden"
                    animate="visible"
                    href={`tel:${clinicData.contact.phone.replace(/\s/g, '')}`}
                    className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-semibold text-red-600 transition-colors hover:bg-red-100 dark:border-red-800/40 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/30"
                  >
                    <Phone className="h-4 w-4" />
                    Emergency: {clinicData.contact.phoneDisplay}
                  </motion.a>
                </nav>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
