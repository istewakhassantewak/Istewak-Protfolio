import { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { navLinks } from '../../data/site';
import { useSectionNavigation } from '../../hooks/useSectionNavigation';

function NavItem({ link, isActive, onSectionClick, className }) {
  if (link.path) {
    return (
      <Link to={link.path} className={className}>
        {link.label}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onSectionClick(link.section)}
      className={className}
      aria-current={isActive ? 'page' : undefined}
    >
      {link.label}
    </button>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();
  const { goToSection } = useSectionNavigation();

  // Track scroll position to highlight active section
  const updateActiveSection = useCallback(() => {
    const sectionIds = navLinks
      .filter((l) => l.section && l.section !== 'home')
      .map((l) => l.section);

    const scrollY = window.scrollY;

    // If near top, mark home as active
    if (scrollY < 100) {
      setActiveSection('home');
      return;
    }

    let current = 'home';
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        const top = el.getBoundingClientRect().top + scrollY - 120;
        if (scrollY >= top) {
          current = id;
        }
      }
    }
    setActiveSection(current);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      updateActiveSection();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    updateActiveSection();
    return () => window.removeEventListener('scroll', onScroll);
  }, [updateActiveSection]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  const handleSectionClick = (section) => {
    setMenuOpen(false);
    setActiveSection(section);
    goToSection(section);
  };

  const isLinkActive = (link) => {
    if (link.path) return location.pathname === link.path;
    if (location.pathname !== '/') return false;
    return activeSection === link.section;
  };

  const linkClass = (link) => {
    const active = isLinkActive(link);
    const base =
      'relative px-4 py-2 text-sm rounded-lg transition-all cursor-pointer font-medium whitespace-nowrap';
    return active
      ? `${base} text-primary`
      : `${base} text-text/75 hover:text-text hover:bg-text/5`;
  };

  const mobileLinkClass = (link) => {
    const active = isLinkActive(link);
    const base =
      'flex items-center gap-3 w-full min-h-[44px] text-left py-3 px-2 text-base font-medium border-b border-text/10 transition-colors cursor-pointer';
    return active
      ? `${base} text-primary`
      : `${base} text-text hover:text-primary`;
  };

  const drawerBg = 'bg-[#0b0d0c]/95 backdrop-blur-xl border-l border-white/10';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#060908]/75 backdrop-blur-2xl border-b border-white/12 shadow-lg shadow-black/50 py-3' : 'bg-transparent py-5'
        }`}
    >
      <nav
        className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 group shrink-0"
          onClick={() => handleSectionClick('home')}
        >
          <img
            src="/istee.png"
            alt="Istewak Hassan Tewak"
            width={40}
            height={40}
            decoding="async"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
            className="w-10 h-10 rounded-full border-2 border-primary/50 group-hover:border-primary transition-colors object-cover"
          />
          <span className="font-bold text-sm md:text-base whitespace-nowrap">
            Istewak<span className="text-primary">.</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <div key={link.label} className="relative">
              <NavItem
                link={link}
                isActive={isLinkActive(link)}
                onSectionClick={handleSectionClick}
                className={linkClass(link)}
              />
              {/* Active indicator underline */}
              {isLinkActive(link) && (
                <motion.span
                  layoutId="nav-active-pill"
                  className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-primary"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl glass hover:bg-text/10 transition-colors cursor-pointer"
          >
            {menuOpen ? <HiX size={22} /> : <HiMenu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="fixed inset-0 bg-black/60 backdrop-blur-sm lg:hidden z-40 cursor-default"
            />

            {/* Drawer panel — solid background so text is always readable */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`fixed top-0 right-0 h-dvh w-[min(18rem,85vw)] z-50 lg:hidden flex flex-col overflow-y-auto safe-drawer ${drawerBg}`}
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                <span className="font-bold text-base">
                  Istewak<span className="text-primary">.</span>
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-text/10 transition-colors cursor-pointer"
                  aria-label="Close menu"
                >
                  <HiX size={20} />
                </button>
              </div>

              {/* Nav links */}
              <nav className="flex flex-col px-4 py-4 gap-1">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04 }}
                  >
                    {link.path ? (
                      <Link
                        to={link.path}
                        className={mobileLinkClass(link)}
                        onClick={() => setMenuOpen(false)}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${isLinkActive(link) ? 'bg-primary' : 'bg-transparent'
                            }`}
                        />
                        {link.label}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleSectionClick(link.section)}
                        className={mobileLinkClass(link)}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${isLinkActive(link) ? 'bg-primary' : 'bg-transparent'
                            }`}
                        />
                        {link.label}
                      </button>
                    )}
                  </motion.div>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
