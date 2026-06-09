import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { bikes } from '@/data/bikes';
import { reviews } from '@/data/reviews';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { toggleWishlist } from '@/store/slices/wishlistSlice';
import { addToCompare } from '@/store/slices/compareSlice';
import { openBookingModal } from '@/store/slices/uiSlice';
import Badge from '@/components/atoms/Badge';
import StarRating from '@/components/atoms/StarRating';
import Button from '@/components/atoms/Button';
import { cn } from '@/utils/cn';
import { formatCurrency } from '@/utils/emiCalculator';
import Reveal from '@/components/atoms/Reveal';

const badgeVariantMap = { NEW: 'new', BESTSELLER: 'bestseller', LIMITED: 'limited' } as const;

export default function BikeDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const dispatch = useAppDispatch();
  const bike = bikes.find(b => b.slug === slug);
  const isWishlisted = useAppSelector(s => bike ? s.wishlist.items.includes(bike.id) : false);
  const [activeImage, setActiveImage] = useState(0);
  const [activeColor, setActiveColor] = useState(0);
  const [activeTab, setActiveTab] = useState<'specs' | 'features' | 'reviews'>('specs');

  if (!bike) return <Navigate to="/bikes" replace />;

  const bikeReviews = reviews.filter(r => r.bikeId === bike.id);

  const specGroups = [
    { label: 'Range', value: `${bike.specs.range} km`, icon: '⚡' },
    { label: 'Top Speed', value: `${bike.specs.topSpeed} km/h`, icon: '🏎' },
    { label: 'Motor', value: bike.specs.motor, icon: '⚙️' },
    { label: 'Battery', value: bike.specs.battery, icon: '🔋' },
    { label: 'Charge Time', value: `${bike.specs.chargingTime} hrs`, icon: '🔌' },
    { label: 'Weight', value: `${bike.specs.weight} kg`, icon: '⚖️' },
    { label: 'Payload', value: `${bike.specs.payload} kg`, icon: '📦' },
    { label: 'Brakes', value: bike.specs.brakes, icon: '🛑' },
    { label: 'Suspension', value: bike.specs.suspension, icon: '🔩' },
    { label: 'Display', value: bike.specs.display, icon: '📱' },
    { label: 'Modes', value: bike.specs.modes.join(', '), icon: '🎛️' },
    { label: 'Connectivity', value: bike.specs.connectivity.join(', '), icon: '📡' },
  ];

  return (
    <div className="pt-20">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center gap-2 text-sm text-neutral-400">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link to="/bikes" className="hover:text-primary transition-colors">Bikes</Link>
          <span>/</span>
          <span className="text-neutral-900 dark:text-white">{bike.name}</span>
        </nav>
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* ---- Gallery ---- */}
          <div className="space-y-4">
            <AnimatePresence mode="wait">
              <motion.div key={activeImage} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.25 }}
                className="relative rounded-3xl overflow-hidden bg-neutral-50 dark:bg-neutral-800 aspect-[4/3]">
                <img src={bike.images[activeImage]} alt={`${bike.name} view ${activeImage + 1}`}
                  className="w-full h-full object-cover"
                  onError={e => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80'; }}
                />
                {bike.badge && (
                  <div className="absolute top-4 left-4">
                    <Badge variant={badgeVariantMap[bike.badge]}>{bike.badge}</Badge>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
            <div className="flex gap-3">
              {bike.images.map((img, i) => (
                <button key={i} onClick={() => setActiveImage(i)}
                  className={cn('flex-1 rounded-xl overflow-hidden aspect-square border-2 transition-all',
                    activeImage === i ? 'border-primary' : 'border-transparent opacity-60 hover:opacity-100')}>
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* ---- Info ---- */}
          <Reveal direction="right" className="flex flex-col">
            <div className="flex items-start justify-between gap-4 mb-2">
              <div>
                <p className="text-neutral-400 text-sm capitalize font-medium mb-1">{bike.category}</p>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-neutral-900 dark:text-white">{bike.name}</h1>
              </div>
              <button onClick={() => dispatch(toggleWishlist(bike.id))}
                className="p-3 rounded-full border border-neutral-200 dark:border-neutral-700 hover:border-red-400 transition-all group flex-shrink-0">
                <svg className={cn('w-5 h-5 transition-colors', isWishlisted ? 'text-red-500' : 'text-neutral-400 group-hover:text-red-400')}
                  fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <StarRating rating={bike.rating} showValue />
              <span className="text-sm text-neutral-400">({bike.reviewCount} reviews)</span>
              {!bike.inStock && <span className="text-sm text-red-500 font-medium">Out of Stock</span>}
            </div>

            <p className="text-neutral-500 dark:text-neutral-400 mb-6 leading-relaxed">{bike.description}</p>

            {/* Quick specs */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { label: 'Range', value: `${bike.specs.range}km`, icon: '⚡' },
                { label: 'Speed', value: `${bike.specs.topSpeed}km/h`, icon: '🏎' },
                { label: 'Charge', value: `${bike.specs.chargingTime}h`, icon: '🔌' },
              ].map(s => (
                <div key={s.label} className="text-center p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800">
                  <div className="text-2xl mb-1">{s.icon}</div>
                  <div className="font-black text-neutral-900 dark:text-white text-lg">{s.value}</div>
                  <div className="text-xs text-neutral-400">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Color picker */}
            <div className="mb-6">
              <p className="text-sm font-semibold text-neutral-900 dark:text-white mb-3">
                Color: <span className="text-neutral-500 font-normal">{bike.colors[activeColor].name}</span>
              </p>
              <div className="flex gap-3">
                {bike.colors.map((c, i) => (
                  <button key={c.name} title={c.name} onClick={() => setActiveColor(i)}
                    className={cn('w-8 h-8 rounded-full border-2 transition-all hover:scale-110',
                      activeColor === i ? 'border-primary scale-110 shadow-glow' : 'border-neutral-200 dark:border-neutral-600')}
                    style={{ backgroundColor: c.hex }} />
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-neutral-900 dark:text-white">
                  {formatCurrency(bike.price)}
                </span>
                <span className="text-neutral-400 text-sm">onwards</span>
              </div>
              <p className="text-sm text-primary mt-1">
                Or ₹{Math.round(bike.price * 0.8 / 24 / 100) * 100}/mo with 0% EMI
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-6">
              <Button fullWidth onClick={() => dispatch(openBookingModal(bike.id))} disabled={!bike.inStock}>
                {bike.inStock ? 'Book Test Ride' : 'Notify Me'}
              </Button>
              <Button variant="outline" onClick={() => dispatch(addToCompare(bike.id))}>
                Compare
              </Button>
            </div>

            <Link to="/pricing" className="text-center text-sm text-primary hover:underline">
              Calculate EMI → View financing options
            </Link>
          </Reveal>
        </div>

        {/* ---- Tabs ---- */}
        <div className="mt-16">
          <div className="flex gap-1 bg-neutral-100 dark:bg-neutral-800 p-1 rounded-2xl w-fit mb-8">
            {(['specs', 'features', 'reviews'] as const).map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={cn('px-6 py-2.5 rounded-xl text-sm font-semibold capitalize transition-all',
                  activeTab === tab
                    ? 'bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white shadow-sm'
                    : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white')}>
                {tab} {tab === 'reviews' && `(${bikeReviews.length})`}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'specs' && (
              <motion.div key="specs" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {specGroups.map(spec => (
                    <div key={spec.label} className="card p-4 flex items-start gap-3">
                      <span className="text-xl flex-shrink-0">{spec.icon}</span>
                      <div>
                        <div className="text-xs text-neutral-400 font-medium uppercase tracking-wide">{spec.label}</div>
                        <div className="text-sm font-semibold text-neutral-900 dark:text-white mt-0.5">{spec.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'features' && (
              <motion.div key="features" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <div className="grid sm:grid-cols-2 gap-3">
                  {bike.features.map(f => (
                    <div key={f} className="flex items-center gap-3 p-4 card">
                      <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-3.5 h-3.5 text-primary" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                          <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                      <span className="text-sm text-neutral-700 dark:text-neutral-300 font-medium">{f}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'reviews' && (
              <motion.div key="reviews" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                {bikeReviews.length > 0 ? (
                  <div className="space-y-4">
                    {bikeReviews.map(review => (
                      <div key={review.id} className="card p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <img src={review.avatar} alt={review.author} className="w-10 h-10 rounded-full" />
                          <div className="flex-1">
                            <div className="font-semibold text-neutral-900 dark:text-white text-sm">{review.author}</div>
                            <div className="text-xs text-neutral-400">{review.city} · {review.date}</div>
                          </div>
                          <StarRating rating={review.rating} size="sm" />
                        </div>
                        <h4 className="font-semibold text-sm mb-2">"{review.title}"</h4>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">{review.body}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16 text-neutral-400">No reviews yet for this model.</div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
