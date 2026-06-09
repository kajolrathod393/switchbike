import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { toggleDarkMode, toggleMobileMenu, closeMobileMenu, setSearchQuery } from '@/store/slices/uiSlice';
import { useDebounce } from '@/hooks/useDebounce';
import { bikes } from '@/data/bikes';
import { cn } from '@/utils/cn';
import BikeIcon from '@/components/atoms/BikeIcon';

const navLinks = [
  { to: '/bikes', label: 'Bikes' },
  { to: '/compare', label: 'Compare' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/charging-stations', label: 'Charging' },
  { to: '/about', label: 'About' },
];

export default function Navbar() {
  const dispatch = useAppDispatch();
  const { darkMode, mobileMenuOpen } = useAppSelector(s => s.ui);
  const wishlistCount = useAppSelector(s => s.wishlist.items.length);
  const compareCount = useAppSelector(s => s.compare.items.length);

  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 200);
  const searchRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    dispatch(setSearchQuery(debouncedQuery));
  }, [debouncedQuery, dispatch]);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  const searchResults = debouncedQuery.length > 1
    ? bikes.filter(b =>
        b.name.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
        b.category.toLowerCase().includes(debouncedQuery.toLowerCase())
      ).slice(0, 4)
    : [];

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md shadow-md border-b border-neutral-100 dark:border-neutral-800'
          : 'bg-transparent'
      )}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" onClick={() => dispatch(closeMobileMenu())}
              className="flex items-center gap-2 group">
              <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center group-hover:shadow-glow transition-all p-1.5">
                <BikeIcon className="w-full h-full text-white" color="white" />
              </div>
              <span className={cn(
                'text-xl font-black tracking-tight transition-colors',
                scrolled ? 'text-neutral-900 dark:text-white' : 'text-white'
              )}>
                Switch<span className="text-primary">Bike</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map(link => (
                <NavLink key={link.to} to={link.to}
                  className={({ isActive }) => cn(
                    'relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 group',
                    isActive
                      ? 'text-primary bg-primary/10'
                      : scrolled
                        ? 'text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                  )}>
                  {link.label}
                  {/* Animated underline dot */}
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full opacity-0 group-[.active]:opacity-100"
                  />
                </NavLink>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1 sm:gap-2">
              {/* Search */}
              <div className="relative" ref={searchRef}>
                <button onClick={() => setSearchOpen(!searchOpen)}
                  className={cn('p-2 rounded-full transition-all', scrolled ? 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800' : 'text-white/80 hover:text-white hover:bg-white/10')}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                  </svg>
                </button>
                <AnimatePresence>
                  {searchOpen && (
                    <motion.div initial={{ opacity: 0, scale: 0.95, y: -8 }} animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -8 }} transition={{ duration: 0.15 }}
                      className="absolute right-0 top-12 w-[min(288px,calc(100vw-2rem))] bg-white dark:bg-neutral-800 rounded-2xl shadow-xl border border-neutral-100 dark:border-neutral-700 overflow-hidden z-50">
                      <div className="flex items-center gap-2 px-4 py-3 border-b border-neutral-100 dark:border-neutral-700">
                        <svg className="w-4 h-4 text-neutral-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                        </svg>
                        <input autoFocus value={query} onChange={e => setQuery(e.target.value)}
                          placeholder="Search bikes…"
                          className="flex-1 bg-transparent text-sm outline-none text-neutral-900 dark:text-white placeholder-neutral-400" />
                        {query && <button onClick={() => setQuery('')} className="text-neutral-400 hover:text-neutral-600">✕</button>}
                      </div>
                      {searchResults.length > 0 && (
                        <div className="py-2">
                          {searchResults.map(bike => (
                            <button key={bike.id} onClick={() => { navigate(`/bikes/${bike.slug}`); setSearchOpen(false); setQuery(''); }}
                              className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-neutral-50 dark:hover:bg-neutral-700 text-left transition-colors">
                              <img src={bike.images[0]} alt={bike.name} className="w-10 h-10 object-cover rounded-lg" />
                              <div>
                                <div className="text-sm font-medium text-neutral-900 dark:text-white">{bike.name}</div>
                                <div className="text-xs text-neutral-500 capitalize">{bike.category}</div>
                              </div>
                              <span className="ml-auto text-sm font-semibold text-primary">₹{(bike.price / 1000).toFixed(0)}K</span>
                            </button>
                          ))}
                        </div>
                      )}
                      {debouncedQuery.length > 1 && searchResults.length === 0 && (
                        <div className="px-4 py-6 text-center text-sm text-neutral-400">No bikes found</div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Dark mode */}
              <button onClick={() => dispatch(toggleDarkMode())}
                className={cn('p-2 rounded-full transition-all', scrolled ? 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800' : 'text-white/80 hover:text-white hover:bg-white/10')}>
                {darkMode ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                    <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                )}
              </button>

              {/* Wishlist */}
              <Link to="/bikes" className={cn('relative p-2 rounded-full transition-all', scrolled ? 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800' : 'text-white/80 hover:text-white hover:bg-white/10')}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Compare */}
              {compareCount > 0 && (
                <Link to="/compare" className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-primary text-white text-sm font-semibold rounded-full hover:bg-primary-dark transition-all">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M18 20V10M12 20V4M6 20v-6" />
                  </svg>
                  Compare ({compareCount})
                </Link>
              )}

              {/* CTA */}
              <Link to="/contact" className="hidden lg:flex btn-primary text-sm py-2 px-5">
                Book Test Ride
              </Link>

              {/* Mobile menu toggle */}
              <button onClick={() => dispatch(toggleMobileMenu())}
                className={cn('lg:hidden p-2 rounded-full transition-all', scrolled ? 'text-neutral-900 dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800' : 'text-white hover:bg-white/10')}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  {mobileMenuOpen
                    ? <path d="M6 18L18 6M6 6l12 12" />
                    : <path d="M3 12h18M3 6h18M3 18h18" />}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div initial={{ opacity: 0, x: '100%' }} animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-0 z-40 bg-neutral-900 dark:bg-neutral-950 lg:hidden flex flex-col pt-20">
            <nav className="flex-1 px-6 py-8 space-y-2">
              {navLinks.map((link, i) => (
                <motion.div key={link.to} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}>
                  <NavLink to={link.to} onClick={() => dispatch(closeMobileMenu())}
                    className={({ isActive }) => cn(
                      'block px-4 py-3 rounded-xl text-lg font-semibold transition-all',
                      isActive ? 'text-primary bg-primary/10' : 'text-white hover:bg-white/5'
                    )}>
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="pt-4">
                <Link to="/contact" onClick={() => dispatch(closeMobileMenu())}
                  className="block w-full text-center py-4 bg-primary text-white text-lg font-bold rounded-2xl hover:bg-primary-dark transition-colors">
                  Book Test Ride
                </Link>
              </motion.div>
            </nav>
            <div className="px-6 py-6 border-t border-neutral-800">
              <p className="text-neutral-500 text-sm">© 2026 SwitchBike. All rights reserved.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
