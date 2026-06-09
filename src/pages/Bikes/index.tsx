import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { bikes } from '@/data/bikes';
import BikeCard from '@/components/molecules/BikeCard';
import { BikeCardSkeleton } from '@/components/atoms/Skeleton';
import { useDebounce } from '@/hooks/useDebounce';
import { cn } from '@/utils/cn';
import PageHero from '@/components/organisms/PageHero';

type Category = 'all' | 'commuter' | 'mountain' | 'performance' | 'cargo';
type SortKey = 'default' | 'price-asc' | 'price-desc' | 'rating' | 'range';

const categoryIcons: Record<Category, JSX.Element> = {
  all: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
      <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
    </svg>
  ),
  commuter: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/>
      <path d="M8 17h7M15 17l-3-9-2 5H6l4-5"/>
      <path d="M12 8l2-5h4l1 4"/>
    </svg>
  ),
  performance: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
    </svg>
  ),
  mountain: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M3 20l6-12 4 7 3-4 5 9H3z"/>
    </svg>
  ),
  cargo: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <rect x="1" y="3" width="15" height="13" rx="1"/>
      <path d="M16 8h4l3 5v3h-7V8z"/>
      <circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
    </svg>
  ),
};

const categories: { key: Category; label: string }[] = [
  { key: 'all',         label: 'All Bikes'   },
  { key: 'commuter',    label: 'Commuter'    },
  { key: 'performance', label: 'Performance' },
  { key: 'mountain',    label: 'Mountain'    },
  { key: 'cargo',       label: 'Cargo'       },
];

export default function BikesPage() {
  const [category, setCategory]     = useState<Category>('all');
  const [sort, setSort]             = useState<SortKey>('default');
  const [query, setQuery]           = useState('');
  const [priceMax, setPriceMax]     = useState(200000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [loading]                   = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const debouncedQuery = useDebounce(query, 250);

  const filtered = useMemo(() => {
    let result = bikes.filter(b => {
      if (category !== 'all' && b.category !== category) return false;
      if (inStockOnly && !b.inStock) return false;
      if (b.price > priceMax) return false;
      if (debouncedQuery && !b.name.toLowerCase().includes(debouncedQuery.toLowerCase())) return false;
      return true;
    });
    switch (sort) {
      case 'price-asc':  return [...result].sort((a, b) => a.price - b.price);
      case 'price-desc': return [...result].sort((a, b) => b.price - a.price);
      case 'rating':     return [...result].sort((a, b) => b.rating - a.rating);
      case 'range':      return [...result].sort((a, b) => b.specs.range - a.specs.range);
      default:           return result;
    }
  }, [category, sort, debouncedQuery, priceMax, inStockOnly]);

  const activeFilters = (category !== 'all' ? 1 : 0) + (inStockOnly ? 1 : 0) + (priceMax < 200000 ? 1 : 0);

  const resetAll = () => { setCategory('all'); setQuery(''); setPriceMax(200000); setInStockOnly(false); };

  const FilterPanel = () => (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <p className="text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-3">Search</p>
        <div className="relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
          </svg>
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search bikes…"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:border-primary transition-colors" />
        </div>
      </div>

      {/* Category */}
      <div>
        <p className="text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-3">Category</p>
        <div className="space-y-1">
          {categories.map(c => {
            const count = c.key === 'all' ? bikes.length : bikes.filter(b => b.category === c.key).length;
            const isActive = category === c.key;
            return (
              <button key={c.key} onClick={() => setCategory(c.key)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 text-left',
                  isActive
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-700'
                )}>
                <span className={cn('flex-shrink-0', isActive ? 'text-white' : 'text-neutral-400')}>
                  {categoryIcons[c.key]}
                </span>
                <span className="flex-1">{c.label}</span>
                <span className={cn(
                  'text-xs px-1.5 py-0.5 rounded-full font-medium',
                  isActive ? 'bg-white/20 text-white' : 'bg-neutral-100 dark:bg-neutral-700 text-neutral-400'
                )}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest">Max Price</p>
          <span className="text-sm font-bold text-primary">₹{(priceMax / 1000).toFixed(0)}K</span>
        </div>
        <input type="range" min={40000} max={200000} step={5000} value={priceMax}
          onChange={e => setPriceMax(Number(e.target.value))}
          className="w-full accent-primary" />
        <div className="flex justify-between text-xs text-neutral-400 mt-1">
          <span>₹40K</span><span>₹200K</span>
        </div>
      </div>

      {/* Sort */}
      <div>
        <p className="text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-3">Sort By</p>
        <div className="space-y-1">
          {([
            { value: 'default',    label: 'Default' },
            { value: 'price-asc',  label: 'Price: Low → High' },
            { value: 'price-desc', label: 'Price: High → Low' },
            { value: 'rating',     label: 'Highest Rated' },
            { value: 'range',      label: 'Best Range' },
          ] as { value: SortKey; label: string }[]).map(s => (
            <button key={s.value} onClick={() => setSort(s.value)}
              className={cn(
                'w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-all text-left',
                sort === s.value
                  ? 'text-primary font-semibold bg-primary/5'
                  : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-700'
              )}>
              {sort === s.value && (
                <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              )}
              <span className={sort === s.value ? '' : 'ml-5'}>{s.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* In Stock */}
      <div>
        <label className="flex items-center justify-between cursor-pointer select-none group">
          <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">In Stock Only</span>
          <div className={cn(
            'w-11 h-6 rounded-full transition-all duration-300 relative',
            inStockOnly ? 'bg-primary' : 'bg-neutral-200 dark:bg-neutral-600'
          )}>
            <div className={cn(
              'absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all duration-300',
              inStockOnly ? 'left-5' : 'left-0.5'
            )} />
            <input type="checkbox" checked={inStockOnly} onChange={e => setInStockOnly(e.target.checked)} className="sr-only" />
          </div>
        </label>
      </div>

      {/* Reset */}
      {activeFilters > 0 && (
        <motion.button
          initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
          onClick={resetAll}
          className="w-full py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-600 text-sm text-neutral-500 dark:text-neutral-400 hover:border-red-400 hover:text-red-500 transition-all"
        >
          Clear all filters ({activeFilters})
        </motion.button>
      )}
    </div>
  );

  return (
    <>
      <PageHero
        eyebrow="Our Fleet"
        title="All Bikes"
        description="From silent city commuters to trail-conquering machines — find the perfect electric ride."
      />

      <section className="py-8 bg-white dark:bg-neutral-900 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Mobile top bar */}
          <div className="flex items-center gap-3 mb-6 lg:hidden">
            <button
              onClick={() => setSidebarOpen(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-700 text-sm font-medium text-neutral-700 dark:text-neutral-300 bg-white dark:bg-neutral-800 hover:border-primary transition-all"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <line x1="21" y1="6" x2="3" y2="6" /><line x1="15" y1="12" x2="3" y2="12" /><line x1="17" y1="18" x2="3" y2="18" />
              </svg>
              Filters
              {activeFilters > 0 && (
                <span className="w-5 h-5 bg-primary text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {activeFilters}
                </span>
              )}
            </button>
            <div className="relative flex-1">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search bikes…"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:border-primary transition-colors" />
            </div>
            <span className="text-sm text-neutral-400 shrink-0">{filtered.length} bikes</span>
          </div>

          {/* Mobile Filter Drawer */}
          <AnimatePresence>
            {sidebarOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  onClick={() => setSidebarOpen(false)}
                  className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                />
                <motion.div
                  initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
                  transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                  className="fixed top-0 left-0 bottom-0 w-72 bg-white dark:bg-neutral-900 z-50 lg:hidden overflow-y-auto"
                >
                  <div className="flex items-center justify-between p-5 border-b border-neutral-100 dark:border-neutral-800">
                    <h3 className="font-bold text-neutral-900 dark:text-white">Filters</h3>
                    <button onClick={() => setSidebarOpen(false)}
                      className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-500 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <div className="p-5">
                    <FilterPanel />
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Desktop layout: sidebar + grid */}
          <div className="flex gap-8">
            {/* Sidebar — desktop only */}
            <aside className="hidden lg:block w-60 shrink-0">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="sticky top-24 card p-5"
              >
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-bold text-neutral-900 dark:text-white text-sm">Filters</h3>
                  {activeFilters > 0 && (
                    <span className="text-xs text-primary font-semibold">
                      {activeFilters} active
                    </span>
                  )}
                </div>
                <FilterPanel />
              </motion.div>
            </aside>

            {/* Main content */}
            <div className="flex-1 min-w-0">
              {/* Desktop top bar */}
              <div className="hidden lg:flex items-center justify-between mb-6">
                <p className="text-sm text-neutral-500 dark:text-neutral-400">
                  Showing <span className="font-bold text-neutral-900 dark:text-white">{filtered.length}</span> bikes
                  {category !== 'all' && <span className="text-primary"> in {category}</span>}
                </p>
                {activeFilters > 0 && (
                  <motion.button
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    onClick={resetAll}
                    className="text-xs text-neutral-400 hover:text-red-500 transition-colors flex items-center gap-1"
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    Clear filters
                  </motion.button>
                )}
              </div>

              {loading ? (
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => <BikeCardSkeleton key={i} />)}
                </div>
              ) : filtered.length > 0 ? (
                <motion.div
                  layout
                  className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6"
                >
                  <AnimatePresence mode="popLayout">
                    {filtered.map((bike, i) => (
                      <motion.div
                        key={bike.id}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <BikeCard bike={bike} index={i} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  className="text-center py-24"
                >
                  <div className="w-16 h-16 bg-neutral-100 dark:bg-neutral-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-neutral-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">No bikes found</h3>
                  <p className="text-neutral-400 mb-6">Try adjusting your filters or search query.</p>
                  <button onClick={resetAll} className="btn-primary">Reset Filters</button>
                </motion.div>
              )}
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
