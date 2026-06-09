import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { toggleWishlist } from '@/store/slices/wishlistSlice';
import { addToCompare, removeFromCompare } from '@/store/slices/compareSlice';
import { openBookingModal } from '@/store/slices/uiSlice';
import Badge from '@/components/atoms/Badge';
import StarRating from '@/components/atoms/StarRating';
import type { Bike } from '@/types';
import { cn } from '@/utils/cn';

interface BikeCardProps {
  bike: Bike;
  index?: number;
}

const badgeVariantMap = { NEW: 'new', BESTSELLER: 'bestseller', LIMITED: 'limited' } as const;

export default function BikeCard({ bike, index = 0 }: BikeCardProps) {
  const dispatch = useAppDispatch();
  const isWishlisted = useAppSelector(s => s.wishlist.items.includes(bike.id));
  const isCompared = useAppSelector(s => s.compare.items.includes(bike.id));
  const compareCount = useAppSelector(s => s.compare.items.length);
  const cardRef = useRef<HTMLDivElement>(null);

  // 3D tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), { stiffness: 400, damping: 40 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), { stiffness: 400, damping: 40 });
  const glareX = useTransform(mouseX, [-0.5, 0.5], ['-20%', '120%']);
  const glareY = useTransform(mouseY, [-0.5, 0.5], ['-20%', '120%']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.09, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group card overflow-hidden transition-shadow duration-300 hover:shadow-glow-lg cursor-pointer"
    >
      {/* Glare overlay */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-10 rounded-2xl overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.08) 0%, transparent 60%)`,
        }}
      />

      {/* Image */}
      <div className="relative overflow-hidden bg-neutral-50 dark:bg-neutral-700/30 h-52">
        <img src={bike.images[0]} alt={bike.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
          onError={e => { (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80`; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {bike.badge && (
          <div className="absolute top-3 left-3">
            <Badge variant={badgeVariantMap[bike.badge]}>{bike.badge}</Badge>
          </div>
        )}

        {!bike.inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-white/90 text-neutral-900 font-semibold px-4 py-1.5 rounded-full text-sm">Out of Stock</span>
          </div>
        )}

        {/* Wishlist */}
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={() => dispatch(toggleWishlist(bike.id))}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 dark:bg-neutral-800/90 flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-all hover:scale-110">
          <svg className={cn('w-4 h-4', isWishlisted ? 'text-red-500' : 'text-neutral-400')}
            fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </motion.button>

        {/* Quick spec chips */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileHover={{ opacity: 1, y: 0 }}
          className="absolute bottom-3 left-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 duration-300">
          <span className="bg-black/70 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">⚡ {bike.specs.range}km</span>
          <span className="bg-black/70 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">🏎 {bike.specs.topSpeed}km/h</span>
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-5" style={{ transform: 'translateZ(20px)' }}>
        <div className="flex items-start justify-between mb-2">
          <div>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 capitalize font-medium mb-0.5">{bike.category}</p>
            <h3 className="font-bold text-neutral-900 dark:text-white text-base leading-tight">{bike.name}</h3>
          </div>
          <div className="flex gap-1 mt-1">
            {bike.colors.slice(0, 3).map(c => (
              <motion.div key={c.name} title={c.name} whileHover={{ scale: 1.3 }}
                className="w-3.5 h-3.5 rounded-full border border-white dark:border-neutral-700 shadow-sm"
                style={{ backgroundColor: c.hex }} />
            ))}
            {bike.colors.length > 3 && <span className="text-xs text-neutral-400 self-center">+{bike.colors.length - 3}</span>}
          </div>
        </div>

        <div className="flex items-center gap-2 mb-3">
          <StarRating rating={bike.rating} size="sm" />
          <span className="text-xs text-neutral-500">({bike.reviewCount})</span>
        </div>

        <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2 mb-4">{bike.tagline}</p>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-xl font-black text-neutral-900 dark:text-white">₹{(bike.price / 1000).toFixed(0)}K</span>
            <span className="text-xs text-neutral-400 ml-1">onwards</span>
          </div>
          <div className="flex gap-2">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => isCompared ? dispatch(removeFromCompare(bike.id)) : dispatch(addToCompare(bike.id))}
              disabled={!isCompared && compareCount >= 3}
              title={isCompared ? 'Remove from compare' : 'Add to compare'}
              className={cn(
                'p-2 rounded-full border transition-all text-sm',
                isCompared ? 'border-primary bg-primary/10 text-primary' : 'border-neutral-200 dark:border-neutral-600 text-neutral-400 hover:border-primary hover:text-primary',
                !isCompared && compareCount >= 3 && 'opacity-40 cursor-not-allowed'
              )}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M18 20V10M12 20V4M6 20v-6" />
              </svg>
            </motion.button>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to={`/bikes/${bike.slug}`}
                className="px-4 py-2 bg-primary hover:bg-primary-dark text-white text-sm font-semibold rounded-full transition-all hover:shadow-glow">
                View
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
