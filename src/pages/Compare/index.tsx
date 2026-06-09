import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageHero from '@/components/organisms/PageHero';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { addToCompare, removeFromCompare, clearCompare } from '@/store/slices/compareSlice';
import { bikes } from '@/data/bikes';
import StarRating from '@/components/atoms/StarRating';
import { cn } from '@/utils/cn';
import { formatCurrency } from '@/utils/emiCalculator';

export default function ComparePage() {
  const dispatch = useAppDispatch();
  const compareIds = useAppSelector(s => s.compare.items);
  const comparebikes = compareIds.map(id => bikes.find(b => b.id === id)!).filter(Boolean);
  const remaining = 3 - compareIds.length;
  const suggestions = bikes.filter(b => !compareIds.includes(b.id)).slice(0, 3);

  const specRows = [
    { label: 'Price', key: (b: typeof bikes[0]) => formatCurrency(b.price) },
    { label: 'Range', key: (b: typeof bikes[0]) => `${b.specs.range} km` },
    { label: 'Top Speed', key: (b: typeof bikes[0]) => `${b.specs.topSpeed} km/h` },
    { label: 'Motor', key: (b: typeof bikes[0]) => b.specs.motor },
    { label: 'Battery', key: (b: typeof bikes[0]) => b.specs.battery },
    { label: 'Charge Time', key: (b: typeof bikes[0]) => `${b.specs.chargingTime} hrs` },
    { label: 'Weight', key: (b: typeof bikes[0]) => `${b.specs.weight} kg` },
    { label: 'Payload', key: (b: typeof bikes[0]) => `${b.specs.payload} kg` },
    { label: 'Brakes', key: (b: typeof bikes[0]) => b.specs.brakes },
    { label: 'Suspension', key: (b: typeof bikes[0]) => b.specs.suspension },
    { label: 'Display', key: (b: typeof bikes[0]) => b.specs.display },
    { label: 'Rating', key: (b: typeof bikes[0]) => `${b.rating}/5 (${b.reviewCount} reviews)` },
    { label: 'Category', key: (b: typeof bikes[0]) => b.category },
    { label: 'Modes', key: (b: typeof bikes[0]) => b.specs.modes.join(', ') },
  ];

  return (
    <>
      <PageHero eyebrow="Side-by-Side" title="Compare Bikes" description="Stack up to 3 bikes and find the perfect match for your ride.">
        {compareIds.length > 0 && (
          <motion.button
            onClick={() => dispatch(clearCompare())}
            whileHover={{ x: 2 }}
            className="mt-4 text-sm text-neutral-400 hover:text-white flex items-center gap-1.5 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M19 7l-.867 12.142A2 2 0 0 1 16.138 21H7.862a2 2 0 0 1-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v3M4 7h16" />
            </svg>
            Clear all
          </motion.button>
        )}
      </PageHero>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {compareIds.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">📊</div>
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">Nothing to compare yet</h2>
            <p className="text-neutral-400 mb-8">Browse our bikes and hit the compare button to start comparing.</p>
            <Link to="/bikes" className="btn-primary">Browse Bikes</Link>
          </div>
        ) : (
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <div className="min-w-[480px] px-4 sm:px-0">
              {/* Bike headers */}
              <div className={cn('grid gap-3 mb-6',
                compareIds.length === 1 ? 'grid-cols-2' : compareIds.length === 2 ? 'grid-cols-3' : 'grid-cols-4'
              )}>
                <div className="flex items-end pb-4">
                  <span className="text-sm font-semibold text-neutral-400 uppercase tracking-wider">Specs</span>
                </div>
                {comparebikes.map(bike => (
                  <motion.div key={bike.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                    className="card p-4 relative">
                    <button onClick={() => dispatch(removeFromCompare(bike.id))}
                      className="absolute top-3 right-3 w-6 h-6 rounded-full bg-neutral-100 dark:bg-neutral-700 flex items-center justify-center text-neutral-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 transition-all text-xs">
                      ✕
                    </button>
                    <img src={bike.images[0]} alt={bike.name} className="w-full h-32 object-cover rounded-xl mb-3" />
                    <h3 className="font-bold text-neutral-900 dark:text-white text-sm mb-1">{bike.name}</h3>
                    <StarRating rating={bike.rating} size="sm" showValue />
                    <div className="mt-3">
                      <Link to={`/bikes/${bike.slug}`}
                        className="block w-full text-center py-2 bg-primary text-white text-xs font-semibold rounded-full hover:bg-primary-dark transition-colors">
                        View Details
                      </Link>
                    </div>
                  </motion.div>
                ))}
                {/* Add slot */}
                {remaining > 0 && (
                  <Link to="/bikes" className="card p-4 flex flex-col items-center justify-center border-2 border-dashed border-neutral-200 dark:border-neutral-700 hover:border-primary text-neutral-400 hover:text-primary transition-all min-h-[200px] rounded-2xl">
                    <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="10" /><path d="M12 8v8M8 12h8" />
                    </svg>
                    <span className="text-xs font-medium text-center">Add bike<br />({remaining} slot{remaining > 1 ? 's' : ''} left)</span>
                  </Link>
                )}
              </div>

              {/* Spec rows */}
              <div className="space-y-1">
                {specRows.map((row, ri) => (
                  <div key={row.label}
                    className={cn('grid gap-3 py-3 px-2 rounded-xl',
                      compareIds.length === 1 ? 'grid-cols-2' : compareIds.length === 2 ? 'grid-cols-3' : 'grid-cols-4',
                      ri % 2 === 0 ? 'bg-neutral-50 dark:bg-neutral-800/50' : '')}>
                    <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wide flex items-center">{row.label}</div>
                    {comparebikes.map(bike => (
                      <div key={bike.id} className="text-sm text-neutral-900 dark:text-white font-medium">
                        {row.key(bike)}
                      </div>
                    ))}
                    {remaining > 0 && <div />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Suggestions */}
        {compareIds.length > 0 && suggestions.length > 0 && (
          <div className="mt-16">
            <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-6">Add to Comparison</h3>
            <div className="grid sm:grid-cols-3 gap-4">
              {suggestions.map(bike => (
                <button key={bike.id} onClick={() => dispatch(addToCompare(bike.id))}
                  disabled={compareIds.length >= 3}
                  className="card p-4 flex items-center gap-4 hover:border-primary transition-all text-left disabled:opacity-40 disabled:cursor-not-allowed group">
                  <img src={bike.images[0]} alt={bike.name} className="w-14 h-14 rounded-xl object-cover" />
                  <div className="flex-1">
                    <div className="font-semibold text-sm text-neutral-900 dark:text-white">{bike.name}</div>
                    <div className="text-xs text-neutral-400">{formatCurrency(bike.price)}</div>
                  </div>
                  <svg className="w-5 h-5 text-neutral-300 group-hover:text-primary transition-colors" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" /><path d="M12 8v8M8 12h8" />
                  </svg>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
